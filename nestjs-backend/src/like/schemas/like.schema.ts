// Node modules
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@Schema({ timestamps: true })
export class LikePost {
    @Prop({ required: true, type: Types.ObjectId })
    postId: Types.ObjectId;

    @Prop({ required: true, type: Types.ObjectId, ref: 'User' })
    userId: Types.ObjectId;
}

export const LikePostSchema = SchemaFactory.createForClass(LikePost);
