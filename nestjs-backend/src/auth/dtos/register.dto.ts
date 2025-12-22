// Node modules
import {
    IsEmail,
    IsNotEmpty,
    IsString,
    MaxLength,
    MinLength,
} from 'class-validator';

export class RegisterDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(20)
    username: string;

    @IsEmail()
    @IsNotEmpty()
    @MaxLength(80)
    email: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(8)
    password: string;
}
