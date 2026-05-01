import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AudioFile } from './audio-file.schema';
import { CreateAudioFileInput } from './dto/audio.dto';

@Injectable()
export class AudioService {
  constructor(
    @InjectModel(AudioFile.name) private audioModel: Model<AudioFile>,
  ) {}

  async create(createAudioInput: CreateAudioFileInput): Promise<AudioFile> {
    const audio = new this.audioModel(createAudioInput);
    return audio.save();
  }

  async findAll(): Promise<AudioFile[]> {
    return this.audioModel.find().exec();
  }

  async findOne(id: string): Promise<AudioFile | null> {
    return this.audioModel.findById(id).exec();
  }

  async findByProject(projectId: string): Promise<AudioFile[]> {
    return this.audioModel.find({ projectId }).exec();
  }

  async updateDuration(id: string, duration: number): Promise<AudioFile> {
    return this.audioModel.findByIdAndUpdate(id, { duration }, { new: true }).exec();
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.audioModel.findByIdAndDelete(id).exec();
    return !!result;
  }
}