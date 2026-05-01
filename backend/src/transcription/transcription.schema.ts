import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID, Float } from '@nestjs/graphql';

@ObjectType()
@Schema({ timestamps: true })
export class TranscriptionWord {
  @Field()
  word: string;

  @Field(() => Float)
  start: number;

  @Field(() => Float)
  end: number;

  @Field(() => Float)
  confidence: number;
}

@ObjectType()
@Schema({ timestamps: true })
export class Transcription extends Document {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  text: string;

  @Field(() => [TranscriptionWord])
  @Prop({ type: [Object] })
  words: TranscriptionWord[];

  @Field({ nullable: true })
  @Prop()
  audioFileId?: string;

  @Field({ nullable: true })
  @Prop()
  projectId?: string;

  @Field()
  @Prop({ default: 'pending' })
  status: string;

  @Field({ nullable: true })
  @Prop()
  language?: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export const TranscriptionSchema = SchemaFactory.createForClass(Transcription);