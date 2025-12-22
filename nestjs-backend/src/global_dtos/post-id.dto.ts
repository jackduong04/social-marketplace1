// Node modules
import { IsNotEmpty, IsString } from 'class-validator';

export class PostIdDto {
    @IsString()
    @IsNotEmpty()
    postId: string;
}
