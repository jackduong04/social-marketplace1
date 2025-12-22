// Node modules
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    app.use(cookieParser());

    app.useGlobalPipes(
        new ValidationPipe({
            transform: true,
            whitelist: true,
            forbidNonWhitelisted: true,
        }),
    );

    app.enableCors({
        origin: 'http://localhost:5173',
        credentials: true,
    });

    const { PORT } = process.env;
    try {
        await app.listen(PORT!, () => console.log(`Running on port ${PORT}`));
    } catch (error) {
        console.log(error);
    }
}
bootstrap();
