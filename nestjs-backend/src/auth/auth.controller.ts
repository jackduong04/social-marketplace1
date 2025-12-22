// Node modules
import {
    Controller,
    Post,
    Body,
    Res,
    Req,
    UnauthorizedException,
    Inject,
} from '@nestjs/common';

// Custom components
import { RegisterDto } from './dtos/register.dto';
import { LoginDto } from './dtos/login.dto';
import { Public } from '../decorators/public.decorator';
import { Routes, Services } from '../utils/constants';

// Types
import type { Request, Response } from 'express';
import type { IAuthService } from './auth';

@Controller(Routes.AUTH)
export class AuthController {
    constructor(
        @Inject(Services.AUTH) private readonly authService: IAuthService,
    ) {}

    // POST signup
    @Public()
    @Post('register')
    async register(@Body() registerData: RegisterDto) {
        return this.authService.register(registerData);
    }

    // POST login
    @Public()
    @Post('login')
    async login(
        @Body() loginData: LoginDto,
        @Res({ passthrough: true }) res: Response,
    ) {
        const { accessToken, refreshToken } =
            await this.authService.login(loginData);

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'strict',
            maxAge: 60 * 24 * 60 * 60 * 1000, // 60 days
        });

        return { accessToken };
    }

    // POST refresh access token
    @Public()
    @Post('refresh-token')
    async refreshToken(@Req() req: Request) {
        const refreshToken = req.cookies.refreshToken;
        if (!refreshToken) {
            throw new UnauthorizedException('Invalid refresh token');
        }

        const newAccessToken =
            await this.authService.refreshToken(refreshToken);

        return { accessToken: newAccessToken };
    }

    // POST logout
    @Post('logout')
    async logout(
        @Req() req: Request,
        @Res({ passthrough: true }) res: Response,
    ) {
        const refreshToken = req.cookies.refreshToken;
        if (!refreshToken) {
            throw new UnauthorizedException('Invalid refresh token');
        }

        await this.authService.logout(refreshToken);

        res.clearCookie('refreshToken', {
            httpOnly: true,
            secure: true,
            sameSite: 'strict',
        });
    }
}
