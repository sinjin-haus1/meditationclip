import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Transcription, TranscriptionSchema } from './transcription.schema';
import { TranscriptionService } from './transcription.service';
import { TranscriptionResolver } from './transcription.resolver';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Transcription.name, schema: TranscriptionSchema }]),
  ],
  providers: [TranscriptionService, TranscriptionResolver],
  exports: [TranscriptionService],
})
export class TranscriptionModule {}