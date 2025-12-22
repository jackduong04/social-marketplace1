// Node modules
import {
    BadRequestException,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

// Custom components
import { User } from '../user/schemas/user.schema';
import { RefreshToken } from './schemas/refresh-token.schema';
import { AuthErrors } from '../errors/app.errors';
import { IAuthService } from './auth';

// Types
import type { LoginDetail, RegisterDetail } from 'src/utils/types';

@Injectable()
export class AuthService implements IAuthService {
    constructor(
        @InjectModel(User.name) private userModel: Model<User>,
        @InjectModel(RefreshToken.name)
        private refreshTokenModel: Model<RefreshToken>,
        private config: ConfigService,
        private jwtService: JwtService,
    ) {}

    async register(registerData: RegisterDetail): Promise<void> {
        const { username, email, password } = registerData;
        // Check if username is in use
        const usernameInUse = await this.userModel.findOne({ username });
        if (usernameInUse) {
            throw new BadRequestException('Username already in use');
        }

        // Check if email is in use
        const emailInUse = await this.userModel.findOne({ email });
        if (emailInUse) {
            throw new BadRequestException('Email already in use');
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user document and save in MongoDB
        await this.userModel.create({
            username,
            email,
            password: hashedPassword,
        });
    }

    async login(
        loginData: LoginDetail,
    ): Promise<{ accessToken: string; refreshToken: string }> {
        const { username, password } = loginData;
        // Find if user exists by username
        const user = await this.userModel
            .findOne({ username })
            .select('username password')
            .lean()
            .exec();

        if (!user) {
            throw AuthErrors.InvalidCredentials();
        }

        // Compare entered password with existing password
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch) {
            throw AuthErrors.InvalidCredentials();
        }

        // Generate JWT tokens
        const accessToken = this.generateAccessToken({
            userId: user._id.toString(),
        });
        const refreshToken = this.generateRefreshToken({
            userId: user._id.toString(),
        });

        await this.refreshTokenModel.create({
            token: refreshToken,
            userId: user._id,
        });

        return { accessToken, refreshToken };
    }

    async refreshToken(refreshToken: string): Promise<string> {
        try {
            const tokenExists = await this.refreshTokenModel.exists({
                token: refreshToken,
            });

            if (!tokenExists) {
                throw new UnauthorizedException('Invalid refresh token');
            }

            const { userId } = this.verifyRefreshToken(refreshToken) as {
                userId: string | Types.ObjectId;
            };
            const newAccessToken = this.generateAccessToken({ userId });

            return newAccessToken;
        } catch (error) {
            throw new UnauthorizedException('Invalid refresh token');
        }
    }

    async logout(refreshToken: string): Promise<void> {
        await this.refreshTokenModel.deleteOne({ token: refreshToken });
    }

    generateAccessToken({ userId }): string {
        return this.jwtService.sign(
            { userId },
            {
                secret: this.config.get('jwt.secretAccess'),
                expiresIn: '12h',
            },
        );
    }

    generateRefreshToken({ userId }): string {
        return this.jwtService.sign(
            { userId },
            {
                secret: this.config.get('jwt.secretRefresh'),
                expiresIn: '60d',
            },
        );
    }

    verifyAccessToken(token: string) {
        return this.jwtService.verify(token, {
            secret: this.config.get('jwt.secretAccess'),
        });
    }

    verifyRefreshToken(token: string) {
        return this.jwtService.verify(token, {
            secret: this.config.get('jwt.secretRefresh'),
        });
    }
}
