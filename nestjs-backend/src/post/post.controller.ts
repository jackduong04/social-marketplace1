// Node modules
import {
    Body,
    Controller,
    Get,
    Inject,
    Post,
    Req,
    UploadedFiles,
    UseInterceptors,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';

// Custom components

import { CreatePostDto } from './dtos/create_post.dto';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { Routes, Services } from '../utils/constants';

// Types
import type { IPostService } from './post';
import type { RequestWithUserId } from '../guards/auth.guard';

@Controller(Routes.POST)
export class PostController {
    constructor(
        @Inject(Services.POST) private readonly postService: IPostService,
        private readonly cloudinaryService: CloudinaryService,
    ) {}

    // POST create post
    @Post('create')
    @UseInterceptors(FilesInterceptor('banner'))
    async createPost(
        @UploadedFiles() files: Express.Multer.File[],
        @Req() req: RequestWithUserId,
        @Body() postData: CreatePostDto,
    ) {
        const uploadBanner = await Promise.all(
            files.map((file) =>
                this.cloudinaryService.uploadImage(file.buffer),
            ),
        );
        const banners = uploadBanner.map((img) => ({
            publicId: img?.public_id,
            url: img?.secure_url,
            width: img?.width,
            height: img?.height,
        }));

        return this.postService.createPost(req.userId!, postData, banners);
    }

    // GET all posts
    @Get('all')
    async getAllPost(@Req() req: RequestWithUserId) {
        return this.postService.getAllPosts(req.userId!);
    }
}
