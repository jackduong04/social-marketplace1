// Node modules
import { Controller, Inject, Param, Post, Req } from '@nestjs/common';

// Custom components

import { PostIdDto } from '../global_dtos/post-id.dto';
import { Routes, Services } from '../utils/constants';

// Types
import type { ILikeService } from './like';
import type { RequestWithUserId } from '../guards/auth.guard';

@Controller(Routes.LIKE)
export class LikeController {
    constructor(
        @Inject(Services.LIKE) private readonly likeService: ILikeService,
    ) {}

    // POST like post
    @Post('post/:postId')
    async likePost(@Req() req: RequestWithUserId, @Param() params: PostIdDto) {
        return this.likeService.likePost(req.userId!, params.postId!);
    }
}
