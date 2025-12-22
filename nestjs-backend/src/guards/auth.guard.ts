// Node modules
import {
    Injectable,
    CanActivate,
    ExecutionContext,
    UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { Observable } from 'rxjs';
import { Types } from 'mongoose';

// Custom components
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

// Extend Express Request to include userId
export interface RequestWithUserId extends Request {
    userId?: Types.ObjectId;
}

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(
        private jwtService: JwtService,
        private config: ConfigService,
        private reflector: Reflector,
    ) {}

    canActivate(
        context: ExecutionContext,
    ): boolean | Promise<boolean> | Observable<boolean> {
        const isPublic = this.reflector.get<boolean>(
            IS_PUBLIC_KEY,
            context.getHandler(),
        );
        if (isPublic) return true;

        const request: RequestWithUserId = context
            .switchToHttp()
            .getRequest<Request>();
        const authHeader = request.headers['authorization'];

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new UnauthorizedException('Missing Authorization header');
        }

        const token = authHeader.split(' ')[1];

        try {
            const payload = this.jwtService.verify(token, {
                secret: this.config.get('jwt.secretAccess'),
            });
            request.userId = payload.userId;

            return true;
        } catch (error) {
            throw new UnauthorizedException('Invalid token');
        }
    }
}
