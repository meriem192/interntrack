import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(helmet());
  app.enableCors();
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // supprime les champs inconnus
      forbidNonWhitelisted: true, // refuse les champs inconnus
      transform: true, // convertit les types (ex. query params)
    }),
  );

  const swaggerConfig = new DocumentBuilder()
    .setTitle('InternTrack API')
    .setDescription('Plateforme de recrutement de stagiaires : étudiants, entreprises, administration.')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  SwaggerModule.setup('api', app, SwaggerModule.createDocument(app, swaggerConfig));

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`API : http://localhost:${port}  |  Swagger : http://localhost:${port}/api`);
}

void bootstrap();
