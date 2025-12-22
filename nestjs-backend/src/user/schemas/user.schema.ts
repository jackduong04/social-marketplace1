// Node modules
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class User {
    @Prop({ required: true, unique: true, maxlength: 20 })
    username: string;

    @Prop({ required: true, unique: true, maxlength: 80 })
    email: string;

    @Prop({ required: true })
    password: string;

    @Prop({ maxlength: 80, default: '' })
    fullName: string;

    @Prop({ maxlength: 400, default: '' })
    aboutUser: string;

    @Prop({ default: '' }) phoneNo: string;

    @Prop({ default: '' }) websiteUrl: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
