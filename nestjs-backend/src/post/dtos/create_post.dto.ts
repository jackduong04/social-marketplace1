// Node modules
import { Transform } from 'class-transformer';
import {
    ArrayMaxSize,
    IsArray,
    IsEnum,
    IsNotEmpty,
    IsOptional,
    IsString,
    MaxLength,
} from 'class-validator';

// Custom components
import { sanitizeContent } from '../../utils/purify-content';

function normalizeTags(value: any): string[] {
    if (Array.isArray(value)) return value;
    if (typeof value === 'string') return [value];
    return [];
}

export class CreatePostDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(200)
    title: string;

    @IsOptional()
    @IsString()
    @Transform(({ value }) => sanitizeContent(value))
    @MaxLength(1000)
    description?: string;

    @IsOptional()
    price?: number;

    @IsOptional()
    @IsString()
    category?: string;

    @IsOptional()
    @IsString()
    unit?: string;

    @IsOptional()
    @IsString()
    location?: string;

    @IsOptional()
    @Transform(({ value }) => normalizeTags(value))
    @IsArray()
    @ArrayMaxSize(5)
    @IsString({ each: true })
    @MaxLength(20, { each: true })
    tags?: string[];

    @IsOptional()
    @IsEnum(['draft', 'published'])
    status?: string;
}
