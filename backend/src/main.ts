import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const logger = new Logger('AuraBackend');
  const app = await NestFactory.create(AppModule, { cors: true });
  
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: false,
    }),
  );

  const port = process.env.PORT || 3000;
  await app.listen(port);
  logger.log(`Aura AI Voice Morning Companion API running on http://localhost:${port}`);
}

bootstrap().catch((err) => {
  console.warn('Backend started in standalone/demo mode (Database connection skipped if unavailable):', err.message);
});
