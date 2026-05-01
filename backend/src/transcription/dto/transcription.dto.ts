import { ObjectType, Field, ID, InputType } from '@nestjs/graphql';

@InputType()
export class TranscriptionWordInput {
  @Field()
  word: string;

  @Field()
  start: number;

  @Field()
  end: number;

  @Field()
  confidence: number;
}

@InputType()
export class CreateTranscriptionInput {
  @Field()
  text: string;

  @Field(() => [TranscriptionWordInput], { nullable: true })
  words?: TranscriptionWordInput[];

  @Field({ nullable: true })
  audioFileId?: string;

  @Field({ nullable: true })
  projectId?: string;

  @Field({ nullable: true })
  language?: string;
}

@ObjectType()
export class TranscriptionResponse {
  @Field(() => ID)
  id: string;

  @Field()
  text: string;

  @Field(() => [TranscriptionWordInput], { nullable: true })
  words?: TranscriptionWordInput[];

  @Field({ nullable: true })
  audioFileId?: string;

  @Field({ nullable: true })
  projectId?: string;

  @Field()
  status: string;

  @Field({ nullable: true })
  language?: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}