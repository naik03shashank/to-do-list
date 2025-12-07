import { IsOptional, IsEnum, IsString } from 'class-validator';
import { TaskStatus, TaskPriority } from '../schemas/task.schema';

export class GetTasksFilterDto {
    @IsOptional()
    @IsEnum(TaskStatus)
    status?: TaskStatus;

    @IsOptional()
    @IsEnum(TaskPriority)
    priority?: TaskPriority;

    @IsOptional()
    @IsString()
    search?: string;

    @IsOptional()
    @IsString()
    sortBy?: string; // 'deadline', 'createdAt', 'priority'

    @IsOptional()
    @IsString()
    sortOrder?: 'asc' | 'desc';
}
