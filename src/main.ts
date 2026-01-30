import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);

    app.setGlobalPrefix("api")

    const config = new DocumentBuilder()
    .setTitle("Todo Api")
    .setDescription('Todo app with auth')
    .setVersion("1.0")
    .addBearerAuth()
    .build();

    const document = SwaggerModule.createDocument(app, config) ;

    SwaggerModule.setup('api-docs', app, document)

    const PORT: string | number = process.env.PORT ?? 5600
    await app.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`));
    

  } catch (error) {
    console.log(`Server failed to start : ${error.message}`) ;
    process.exit(1)
  }
}
bootstrap();


