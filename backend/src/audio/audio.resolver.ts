import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AudioService } from './audio.service';
import { AudioFile, AudioFileResponse } from './audio-file.schema';

const ALLOWED_MIME_TYPES = ['audio/mpeg', 'audio/wav', 'audio/mp4', 'audio/x-m4a', 'audio/aac'];
const MAX_SIZE_BYTES = 50 * 1024 * 1024; // 50MB

@Resolver(() => AudioFile)
export class AudioResolver {
  constructor(private readonly audioService: AudioService) {}

  @Query(() => [AudioFileResponse])
  async audioFiles(): Promise<AudioFileResponse[]> {
    const files = await this.audioService.findAll();
    return files.map(this.mapToResponse);
  }

  @Query(() => AudioFileResponse, { nullable: true })
  async audioFile(@Args('id', { type: () => ID }) id: string): Promise<AudioFileResponse | null> {
    const file = await this.audioService.findOne(id);
    return file ? this.mapToResponse(file) : null;
  }

  @Query(() => [AudioFileResponse])
  async audioFilesByProject(@Args('projectId', { type: () => ID }) projectId: string): Promise<AudioFileResponse[]> {
    const files = await this.audioService.findByProject(projectId);
    return files.map(this.mapToResponse);
  }

  @Mutation(() => AudioFileResponse)
  async uploadAudio(
    @UploadedFile() file: Express.Multer.File,
    @Args('projectId', { nullable: true }) projectId?: string,
  ): Promise<AudioFileResponse> {
    if (!file) {
      throw new Error('No file uploaded');
    }

    // Validate file type
    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      throw new Error(`Invalid file type. Allowed: ${ALLOWED_MIME_TYPES.join(', ')}`);
    }

    // Validate file size
    if (file.size > MAX_SIZE_BYTES) {
      throw new Error('File size exceeds 50MB limit');
    }

    const audio = await this.audioService.create({
      filename: file.filename,
      originalName: file.originalname,
      mimetype: file.mimetype,
      size: file.size,
      url: file.path, // In production, this would be a Cloudinary URL
      projectId,
    });

    return this.mapToResponse(audio);
  }

  @Mutation(() => AudioFileResponse, { nullable: true })
  async updateAudioDuration(
    @Args('id', { type: () => ID }) id: string,
    @Args('duration') duration: number,
  ): Promise<AudioFileResponse | null> {
    const audio = await this.audioService.updateDuration(id, duration);
    return audio ? this.mapToResponse(audio) : null;
  }

  @Mutation(() => Boolean)
  async deleteAudioFile(@Args('id', { type: () => ID }) id: string): Promise<boolean> {
    return this.audioService.delete(id);
  }

  private mapToResponse(audio: any): AudioFileResponse {
    return {
      id: audio._id?.toString() || audio.id,
      filename: audio.filename,
      originalName: audio.originalName,
      mimetype: audio.mimetype,
      size: audio.size,
      url: audio.url,
      duration: audio.duration,
      projectId: audio.projectId,
      createdAt: audio.createdAt,
      updatedAt: audio.updatedAt,
    };
  }
}