// Node modules
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@Schema({ timestamps: true })
export class CommentPost {
    @Prop({ required: true, type: Types.ObjectId })
    postId: Types.ObjectId;

    @Prop({ required: true, type: Types.ObjectId, ref: 'User' })
    userId: Types.ObjectId;

    @Prop({ required: true, maxlength: 500 })
    content: string;
}

export const CommentSchema = SchemaFactory.createForClass(CommentPost);
