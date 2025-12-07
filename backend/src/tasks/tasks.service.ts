import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task, TaskDocument, TaskStatus } from './schemas/task.schema';
import { GetTasksFilterDto } from './dto/get-tasks-filter.dto';

@Injectable()
export class TasksService {
    constructor(@InjectModel(Task.name) private taskModel: Model<TaskDocument>) { }

    async create(createTaskDto: any, user: any): Promise<Task> {
        const createdTask = new this.taskModel({
            ...createTaskDto,
            user: user.sub, // user.sub is the userId from JWT
        });
        return createdTask.save();
    }

    async findAll(user: any, filterDto: GetTasksFilterDto): Promise<Task[]> {
        const { status, priority, search, sortBy, sortOrder } = filterDto;
        const query: any = { user: user.sub };

        if (status) {
            query.status = status;
        }

        if (priority) {
            query.priority = priority;
        }

        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
            ];
        }

        const sortOptions: any = {};
        if (sortBy) {
            sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
        } else {
            sortOptions.createdAt = -1; // Default sort by newest
        }

        return this.taskModel.find(query).sort(sortOptions).exec();
    }

    async findOne(id: string, user: any): Promise<Task | null> {
        return this.taskModel.findOne({ _id: id, user: user.sub }).exec();
    }

    async update(id: string, updateTaskDto: any, user: any): Promise<Task | null> {
        return this.taskModel.findOneAndUpdate(
            { _id: id, user: user.sub },
            updateTaskDto,
            { new: true }
        ).exec();
    }

    async remove(id: string, user: any): Promise<Task | null> {
        return this.taskModel.findOneAndDelete({ _id: id, user: user.sub }).exec();
    }
}
