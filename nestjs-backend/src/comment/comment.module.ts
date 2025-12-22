// Node modules
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// Custom components
import { CommentService } from './comment.service';
import { CommentController } from './comment.controller';
import { CommentPost, CommentSchema } from './schemas/comment.schema';
import { Post, PostSchema } from '../post/schemas/post.schema';
import { Services } from '../utils/constants';

@Module({
    imports: [
        MongooseModule.forFeature([
            {
                name: CommentPost.name,
                schema: CommentSchema,
            },
            {
                name: Post.name,
                schema: PostSchema,
            },
        ]),
    ],
    controllers: [CommentController],
    providers: [
        {
            provide: Services.COMMENT,
            useClass: CommentService,
        },
    ],
})
export class CommentModule {}
