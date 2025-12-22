// Node modules
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// Custom components
import { PostService } from './post.service';
import { PostController } from './post.controller';
import { Post, PostSchema } from './schemas/post.schema';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { LikePost, LikePostSchema } from '../like/schemas/like.schema';
import { Services } from '../utils/constants';

@Module({
    imports: [
        MongooseModule.forFeature([
            {
                name: Post.name,
                schema: PostSchema,
            },
            {
                name: LikePost.name,
                schema: LikePostSchema,
            },
        ]),
    ],
    controllers: [PostController],
    providers: [
        CloudinaryService,
        {
            provide: Services.POST,
            useClass: PostService,
        },
    ],
})
export class PostModule {}
