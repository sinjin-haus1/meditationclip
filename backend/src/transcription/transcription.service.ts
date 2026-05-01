import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Transcription } from './transcription.schema';
import { CreateTranscriptionInput } from './dto/transcription.dto';

@Injectable()
export class TranscriptionService {
  constructor(
    @InjectModel(Transcription.name) private transcriptionModel: Model<Transcription>,
  ) {}

  async create(createTranscriptionInput: CreateTranscriptionInput): Promise<Transcription> {
    const transcription = new this.transcriptionModel({
      ...createTranscriptionInput,
      status: 'completed',
    });
    return transcription.save();
  }

  async findAll(): Promise<Transcription[]> {
    return this.transcriptionModel.find().exec();
  }

  async findOne(id: string): Promise<Transcription | null> {
    return this.transcriptionModel.findById(id).exec();
  }

  async findByAudioFile(audioFileId: string): Promise<Transcription[]> {
    return this.transcriptionModel.find({ audioFileId }).exec();
  }

  async findByProject(projectId: string): Promise<Transcription[]> {
    return this.transcriptionModel.find({ projectId }).exec();
  }

  async updateStatus(id: string, status: string): Promise<Transcription> {
    return this.transcriptionModel.findByIdAndUpdate(id, { status }, { new: true }).exec();
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.transcriptionModel.findByIdAndDelete(id).exec();
    return !!result;
  }
}