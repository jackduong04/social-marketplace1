// Node modules
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// Custom components
import { UserController } from './user.controller';
import { User, UserSchema } from './schemas/user.schema';
import { Services } from '../utils/constants';
import { UserService } from './user.service';

@Module({
    imports: [
        MongooseModule.forFeature([
            {
                name: User.name,
                schema: UserSchema,
            },
        ]),
    ],
    controllers: [UserController],
    providers: [
        {
            provide: Services.USER,
            useClass: UserService,
        },
    ],
})
export class UserModule {}
