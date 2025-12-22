// Node modules
import { PartialType } from '@nestjs/mapped-types';

// Custom components
import { CreatePostDto } from './create_post.dto';

export class UpdatePostDto extends PartialType(CreatePostDto) {}
