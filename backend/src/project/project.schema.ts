import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';

export enum AspectRatio {
  PORTRAIT = '9:16',
  SQUARE = '1:1',
  LANDSCAPE = '16:9',
}

export enum VisualStyle {
  ZEN = 'ZEN',
  OCEAN = 'OCEAN',
  FOREST = 'FOREST',
  ABSTRACT = 'ABSTRACT',
}

export enum ProjectStatus {
  DRAFT = 'DRAFT',
  PROCESSING = 'PROCESSING',
  READY = 'READY',
  FAILED = 'FAILED',
}

registerEnumType(AspectRatio, { name: 'AspectRatio' });
registerEnumType(VisualStyle, { name: 'VisualStyle' });
registerEnumType(ProjectStatus, { name: 'ProjectStatus' });

@ObjectType()
@Schema({ timestamps: true })
export class Project extends Document {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  name: string;

  @Field(() => ProjectStatus)
  @Prop({ type: String, enum: ProjectStatus, default: ProjectStatus.DRAFT })
  status: ProjectStatus;

  @Field(() => VisualStyle)
  @Prop({ type: String, enum: VisualStyle, default: VisualStyle.ZEN })
  style: VisualStyle;

  @Field(() => AspectRatio)
  @Prop({ type: String, enum: AspectRatio, default: AspectRatio.PORTRAIT })
  aspectRatio: AspectRatio;

  @Field({ nullable: true })
  @Prop()
  outputUrl?: string;

  @Field({ nullable: true })
  @Prop()
  thumbnailUrl?: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export const ProjectSchema = SchemaFactory.createForClass(Project);