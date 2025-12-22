// Node modules
import { Types } from 'mongoose';

// Custom components
import { User } from './schemas/user.schema';

// Types
import type { UpdateUserDetail } from 'src/utils/types';

export interface IUserService {
    getCurrentUser(userId: Types.ObjectId): Promise<User | null>;
    updateCurrentUser(
        userId: Types.ObjectId,
        updateData: UpdateUserDetail,
    ): Promise<User | null>;
}
