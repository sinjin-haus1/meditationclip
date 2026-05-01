import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as yaml from 'js-yaml';
import * as fs from 'fs';
import * as path from 'path';

async function bootstrap() {
  const configPath = path.join(__dirname, 'config.yaml');
  const config = yaml.load(fs.readFileSync(configPath, 'utf8'));

  const app = await NestFactory.create(AppModule);
  
  const port = process.env.PORT || config.app?.port || 3000;
  await app.listen(port);
  console.log(`MeditationClip API running on port ${port}`);
}

bootstrap();