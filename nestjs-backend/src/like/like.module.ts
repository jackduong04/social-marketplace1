// Node modules
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// Custom components
import { LikeService } from './like.service';
import { LikeController } from './like.controller';
import { LikePost, LikePostSchema } from './schemas/like.schema';
import { Post, PostSchema } from '../post/schemas/post.schema';
import { Services } from '../utils/constants';

@Module({
    imports: [
        MongooseModule.forFeature([
            {
                name: LikePost.name,
                schema: LikePostSchema,
            },
            {
                name: Post.name,
                schema: PostSchema,
            },
        ]),
    ],
    controllers: [LikeController],
    providers: [
        {
            provide: Services.LIKE,
            useClass: LikeService,
        },
    ],
})
export class LikeModule {}
