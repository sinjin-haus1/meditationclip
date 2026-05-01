import { ObjectType, Field, ID, InputType } from '@nestjs/graphql';

@InputType()
export class CreateAudioFileInput {
  @Field()
  filename: string;

  @Field()
  originalName: string;

  @Field()
  mimetype: string;

  @Field()
  size: number;

  @Field()
  url: string;

  @Field({ nullable: true })
  duration?: number;

  @Field({ nullable: true })
  projectId?: string;
}

@ObjectType()
export class AudioFileResponse {
  @Field(() => ID)
  id: string;

  @Field()
  filename: string;

  @Field()
  originalName: string;

  @Field()
  mimetype: string;

  @Field()
  size: number;

  @Field()
  url: string;

  @Field({ nullable: true })
  duration?: number;

  @Field({ nullable: true })
  projectId?: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}