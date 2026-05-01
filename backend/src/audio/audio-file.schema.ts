import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
@Schema({ timestamps: true })
export class AudioFile extends Document {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  filename: string;

  @Field()
  @Prop({ required: true })
  originalName: string;

  @Field()
  @Prop({ required: true })
  mimetype: string;

  @Field()
  @Prop({ required: true })
  size: number;

  @Field()
  @Prop({ required: true })
  url: string;

  @Field({ nullable: true })
  @Prop()
  duration?: number;

  @Field({ nullable: true })
  @Prop()
  projectId?: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export const AudioFileSchema = SchemaFactory.createForClass(AudioFile);