import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { ProjectService } from './project.service';
import { Project, ProjectResponse } from './project.schema';
import { CreateProjectInput, UpdateProjectInput } from './dto/project.dto';

@Resolver(() => Project)
export class ProjectResolver {
  constructor(private readonly projectService: ProjectService) {}

  @Query(() => [ProjectResponse])
  async projects(): Promise<ProjectResponse[]> {
    const projects = await this.projectService.findAll();
    return projects.map(this.mapToResponse);
  }

  @Query(() => ProjectResponse, { nullable: true })
  async project(@Args('id', { type: () => ID }) id: string): Promise<ProjectResponse | null> {
    const project = await this.projectService.findOne(id);
    return project ? this.mapToResponse(project) : null;
  }

  @Mutation(() => ProjectResponse)
  async createProject(@Args('input') input: CreateProjectInput): Promise<ProjectResponse> {
    const project = await this.projectService.create(input);
    return this.mapToResponse(project);
  }

  @Mutation(() => ProjectResponse, { nullable: true })
  async updateProject(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: UpdateProjectInput,
  ): Promise<ProjectResponse | null> {
    const project = await this.projectService.update(id, input);
    return project ? this.mapToResponse(project) : null;
  }

  @Mutation(() => Boolean)
  async deleteProject(@Args('id', { type: () => ID }) id: string): Promise<boolean> {
    return this.projectService.delete(id);
  }

  private mapToResponse(project: any): ProjectResponse {
    return {
      id: project._id?.toString() || project.id,
      name: project.name,
      status: project.status,
      style: project.style,
      aspectRatio: project.aspectRatio,
      outputUrl: project.outputUrl,
      thumbnailUrl: project.thumbnailUrl,
      createdAt: project.createdAt,
      updatedAt: project.updatedAt,
    };
  }
}