import { ObjectType, Field, ID, InputType } from '@nestjs/graphql';
import { IsEnum } from 'class-validator';
import { AspectRatio, VisualStyle } from './project.schema';

@InputType()
export class CreateProjectInput {
  @Field()
  name: string;

  @Field(() => AspectRatio)
  @IsEnum(AspectRatio)
  aspectRatio: AspectRatio;

  @Field(() => VisualStyle)
  @IsEnum(VisualStyle)
  style: VisualStyle;
}

@InputType()
export class UpdateProjectInput {
  @Field({ nullable: true })
  name?: string;

  @Field(() => AspectRatio, { nullable: true })
  @IsEnum(AspectRatio)
  aspectRatio?: AspectRatio;

  @Field(() => VisualStyle, { nullable: true })
  @IsEnum(VisualStyle)
  style?: VisualStyle;
}

@ObjectType()
export class ProjectResponse {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field()
  status: string;

  @Field()
  style: string;

  @Field()
  aspectRatio: string;

  @Field({ nullable: true })
  outputUrl?: string;

  @Field({ nullable: true })
  thumbnailUrl?: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}