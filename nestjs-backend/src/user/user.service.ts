// Node modules
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

// Custom components
import { User } from './schemas/user.schema';
import { IUserService } from './user';

// Types
import type { UpdateUserDetail } from 'src/utils/types';

@Injectable()
export class UserService implements IUserService {
    constructor(@InjectModel(User.name) private userModel: Model<User>) {}

    async getCurrentUser(userId: Types.ObjectId): Promise<User | null> {
        return await this.userModel.findById(userId).select('-password');
    }

    async updateCurrentUser(
        userId: Types.ObjectId,
        updateData: UpdateUserDetail,
    ): Promise<User | null> {
        return await this.userModel.findByIdAndUpdate(userId, updateData, {
            new: true,
        });
    }
}
