import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { join } from 'path';
import * as yaml from 'js-yaml';
import * as fs from 'fs';
import * as path from 'path';
import { ProjectModule } from './project/project.module';
import { AudioModule } from './audio/audio.module';
import { TranscriptionModule } from './transcription/transcription.module';

const configPath = path.join(__dirname, 'config.yaml');
const config = yaml.load(fs.readFileSync(configPath, 'utf8')) as any;

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(config.database?.mongodb?.uri || process.env.MONGODB_URI || 'mongodb://localhost:27017/meditationclip'),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      sortSchema: true,
      playground: true,
    }),
    ProjectModule,
    AudioModule,
    TranscriptionModule,
  ],
})
export class AppModule {}