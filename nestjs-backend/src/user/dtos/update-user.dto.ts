// Node modules
import { IsEmail, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateUserDto {
    @IsOptional()
    @IsString()
    @MaxLength(20)
    username?: string;

    @IsOptional()
    @IsEmail()
    @MaxLength(80)
    email?: string;
}
