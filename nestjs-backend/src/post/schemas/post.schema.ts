import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@Schema({ timestamps: true })
export class Post {
    @Prop({ required: true, maxlength: 200 }) title: string;

    @Prop({ maxlength: 1000 }) description: string;

    @Prop() price: number;

    @Prop() category: string;

    @Prop() unit: string;

    @Prop() location: string;

    @Prop([
        {
            publicId: { type: String, required: true },
            url: { type: String, required: true },
            width: { type: Number, required: true },
            height: { type: Number, required: true },
        },
    ])
    banner: {
        publicId: string;
        url: string;
        width: number;
        height: number;
    }[];

    @Prop({
        type: [String],
        validate: [
            {
                validator: (val: string[]) => val.length <= 5,
                message: 'Maximum of 5 tags allowed',
            },
            {
                validator: (val: string[]) =>
                    val.every((tag) => tag.length < 20),
                message: 'Each tag must be less than 20 characters',
            },
        ],
    })
    tags: string[];

    @Prop({ type: Types.ObjectId, ref: 'User', required: true })
    author: Types.ObjectId;

    @Prop({ default: 0 })
    likesCount: number;

    @Prop({ default: 0 })
    commentsCount: number;

    @Prop({
        enum: ['draft', 'published'],
        default: 'published',
    })
    status: string;
}

export const PostSchema = SchemaFactory.createForClass(Post);
