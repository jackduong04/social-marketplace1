// Node modules
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { v2 as cloudinary, UploadApiResponse } from 'cloudinary';

@Injectable()
export class CloudinaryService {
    constructor(private config: ConfigService) {
        cloudinary.config({
            cloud_name: this.config.get('cloudinary.cloudName'),
            api_key: this.config.get('cloudinary.apiKey'),
            api_secret: this.config.get('cloudinary.apiSecret'),
            secure: true,
        });
    }

    async uploadImage(
        buffer: Buffer,
        publicId?: string,
    ): Promise<UploadApiResponse | undefined> {
        return new Promise((resolve, reject) => {
            cloudinary.uploader
                .upload_stream(
                    {
                        allowed_formats: ['png', 'jpg'],
                        resource_type: 'image',
                        folder: 'post_banners',
                        public_id: publicId,
                        transformation: { quality: 'auto' },
                    },
                    (error, result) => {
                        if (error) return reject(error);
                        resolve(result);
                    },
                )
                .end(buffer);
        });
    }
}
