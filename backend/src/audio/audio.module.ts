import { Module, Global } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MulterModule } from '@nestjs/platform-express';
import { AudioFile, AudioFileSchema } from './audio-file.schema';
import { AudioService } from './audio.service';
import { AudioResolver } from './audio.resolver';

@Global()
@Module({
  imports: [
    MongooseModule.forFeature([{ name: AudioFile.name, schema: AudioFileSchema }]),
    MulterModule.register({
      dest: './uploads',
      limits: {
        fileSize: 50 * 1024 * 1024, // 50MB
      },
      fileFilter: (req, file, cb) => {
        const allowed = ['audio/mpeg', 'audio/wav', 'audio/mp4', 'audio/x-m4a', 'audio/aac'];
        if (allowed.includes(file.mimetype)) {
          cb(null, true);
        } else {
          cb(new Error('Invalid file type. Only audio files are allowed.'), false);
        }
      },
    }),
  ],
  providers: [AudioService, AudioResolver],
  exports: [AudioService],
})
export class AudioModule {}