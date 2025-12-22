// Node modules
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@Schema({ versionKey: false, timestamps: true })
export class RefreshToken {
    @Prop({ required: true })
    token: string;

    @Prop({ required: true, type: Types.ObjectId })
    userId: Types.ObjectId;
}

export const RefreshTokenSchema = SchemaFactory.createForClass(RefreshToken);
