import { Resolver, Query, Mutation, Args, ID, Float } from '@nestjs/graphql';
import { TranscriptionService } from './transcription.service';
import { Transcription, TranscriptionResponse } from './transcription.schema';
import { CreateTranscriptionInput } from './dto/transcription.dto';
import { spawn } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';

@Resolver(() => Transcription)
export class TranscriptionResolver {
  constructor(private readonly transcriptionService: TranscriptionService) {}

  @Query(() => [TranscriptionResponse])
  async transcriptions(): Promise<TranscriptionResponse[]> {
    const transcriptions = await this.transcriptionService.findAll();
    return transcriptions.map(this.mapToResponse);
  }

  @Query(() => TranscriptionResponse, { nullable: true })
  async transcription(@Args('id', { type: () => ID }) id: string): Promise<TranscriptionResponse | null> {
    const transcription = await this.transcriptionService.findOne(id);
    return transcription ? this.mapToResponse(transcription) : null;
  }

  @Query(() => [TranscriptionResponse])
  async transcriptionsByProject(@Args('projectId', { type: () => ID }) projectId: string): Promise<TranscriptionResponse[]> {
    const transcriptions = await this.transcriptionService.findByProject(projectId);
    return transcriptions.map(this.mapToResponse);
  }

  @Mutation(() => TranscriptionResponse, { nullable: true })
  async transcribeAudio(
    @Args('audioFileId', { type: () => ID }) audioFileId: string,
    @Args('projectId', { nullable: true }) projectId?: string,
    @Args('language', { nullable: true }) language?: string,
  ): Promise<TranscriptionResponse | null> {
    // Create pending transcription record
    const transcription = await this.transcriptionService.create({
      text: '',
      audioFileId,
      projectId,
      language,
      status: 'pending',
    });

    // In production, this would:
    // 1. Download the audio from Cloudinary/S3
    // 2. Run VibeVoice (Microsoft's open-source Whisper port) for ASR
    // 3. Update the transcription with results
    
    // For now, we simulate the transcription with a placeholder
    // Real implementation would use: python vibevoice transcribe <audio_path>
    try {
      const result = await this.runVibeVoiceTranscription(audioFileId, language);
      const updated = await this.transcriptionService.create({
        text: result.text,
        words: result.words,
        audioFileId,
        projectId,
        language,
        status: 'completed',
      });
      return this.mapToResponse(updated);
    } catch (error) {
      console.error('Transcription failed:', error);
      // Return the pending transcription - client can poll for completion
      return this.mapToResponse(transcription);
    }
  }

  private async runVibeVoiceTranscription(audioFileId: string, language?: string): Promise<{ text: string; words: any[] }> {
    return new Promise((resolve) => {
      // Placeholder - in production this would call VibeVoice CLI
      // VibeVoice is Microsoft's open-source Whisper port
      // Download: pip install vibevoice
      // Usage: python -m vibevoice --help
      
      // For production, implement:
      // const audioPath = await this.downloadAudio(audioFileId);
      // const result = spawn('python', ['-m', 'vibevoice', '--input', audioPath, '--output', 'json']);
      
      setTimeout(() => {
        resolve({
          text: 'This is a placeholder transcription. In production, VibeVoice (Microsoft open-source Whisper) would process the audio.',
          words: [
            { word: 'This', start: 0.0, end: 0.5, confidence: 0.95 },
            { word: 'is', start: 0.5, end: 0.7, confidence: 0.95 },
            { word: 'a', start: 0.7, end: 0.8, confidence: 0.95 },
            { word: 'placeholder', start: 0.8, end: 1.3, confidence: 0.90 },
            { word: 'transcription.', start: 1.3, end: 1.8, confidence: 0.92 },
          ],
        });
      }, 100);
    });
  }

  @Mutation(() => Boolean)
  async deleteTranscription(@Args('id', { type: () => ID }) id: string): Promise<boolean> {
    return this.transcriptionService.delete(id);
  }

  private mapToResponse(transcription: any): TranscriptionResponse {
    return {
      id: transcription._id?.toString() || transcription.id,
      text: transcription.text,
      words: transcription.words,
      audioFileId: transcription.audioFileId,
      projectId: transcription.projectId,
      status: transcription.status,
      language: transcription.language,
      createdAt: transcription.createdAt,
      updatedAt: transcription.updatedAt,
    };
  }
}