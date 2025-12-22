// Node modules
import {
    Body,
    Controller,
    Get,
    Inject,
    Param,
    Post,
    Req,
} from '@nestjs/common';

// Custom components
import { PostIdDto } from '../global_dtos/post-id.dto';
import { CommentDto } from './dtos/comment.dto';
import { Routes, Services } from '../utils/constants';

// Types
import type { ICommentService } from './comment';
import type { RequestWithUserId } from '../guards/auth.guard';

@Controller(Routes.COMMENT)
export class CommentController {
    constructor(
        @Inject(Services.COMMENT)
        private readonly commentService: ICommentService,
    ) {}

    // POST comment on post
    @Post(':postId')
    async commentPost(
        @Req() req: RequestWithUserId,
        @Param() params: PostIdDto,
        @Body() content: CommentDto,
    ) {
        return this.commentService.commentPost(
            req.userId!,
            params.postId,
            content.content,
        );
    }

    // GET comment on post
    @Get(':postId')
    async getPostComment(@Param() params: PostIdDto) {
        return this.commentService.getPostComment(params.postId);
    }
}
