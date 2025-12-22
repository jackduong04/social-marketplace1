// Node modules
import { Body, Controller, Get, Inject, Patch, Req } from '@nestjs/common';

// Types
import type { RequestWithUserId } from '../guards/auth.guard';
import type { IUserService } from './user';

// Custom components
import { UpdateUserDto } from './dtos/update-user.dto';
import { Routes, Services } from '../utils/constants';

@Controller(Routes.USER)
export class UserController {
    constructor(
        @Inject(Services.USER) private readonly userService: IUserService,
    ) {}

    // GET me (current user)
    @Get('me')
    async getCurrentUser(@Req() req: RequestWithUserId) {
        return this.userService.getCurrentUser(req.userId!);
    }

    // PATCH me (update current user)
    @Patch('me')
    async updateUser(
        @Req() req: RequestWithUserId,
        @Body() updateData: UpdateUserDto,
    ) {
        return this.userService.updateCurrentUser(req.userId!, updateData);
    }
}
