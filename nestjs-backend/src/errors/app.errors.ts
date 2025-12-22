// Node modules
import { BadRequestException } from '@nestjs/common';

export class AuthErrors {
    static InvalidCredentials = () =>
        new BadRequestException('Wrong credentials');
}
