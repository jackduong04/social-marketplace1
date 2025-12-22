// Node modules
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

// Custom components
import { sanitizeContent } from '../../utils/purify-content';

export class CommentDto {
    @IsString()
    @IsNotEmpty()
    @Transform(({ value }) => sanitizeContent(value))
    @MaxLength(500)
    content: string;
}
