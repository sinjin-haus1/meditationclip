import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Project, ProjectStatus } from './project.schema';
import { CreateProjectInput, UpdateProjectInput } from './dto/project.dto';

@Injectable()
export class ProjectService {
  constructor(
    @InjectModel(Project.name) private projectModel: Model<Project>,
  ) {}

  async create(createProjectInput: CreateProjectInput): Promise<Project> {
    const project = new this.projectModel(createProjectInput);
    return project.save();
  }

  async findAll(): Promise<Project[]> {
    return this.projectModel.find().exec();
  }

  async findOne(id: string): Promise<Project> {
    return this.projectModel.findById(id).exec();
  }

  async update(id: string, updateProjectInput: UpdateProjectInput): Promise<Project> {
    return this.projectModel.findByIdAndUpdate(id, updateProjectInput, { new: true }).exec();
  }

  async updateStatus(id: string, status: ProjectStatus, outputUrl?: string): Promise<Project> {
    const update: any = { status };
    if (outputUrl) update.outputUrl = outputUrl;
    return this.projectModel.findByIdAndUpdate(id, update, { new: true }).exec();
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.projectModel.findByIdAndDelete(id).exec();
    return !!result;
  }
}