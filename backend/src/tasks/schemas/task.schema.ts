import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { User } from '../../users/schemas/user.schema';

export type TaskDocument = Task & Document;

export enum TaskStatus {
    OPEN = 'OPEN',
    IN_PROGRESS = 'IN_PROGRESS',
    DONE = 'DONE',
}

export enum TaskPriority {
    LOW = 'LOW',
    MEDIUM = 'MEDIUM',
    HIGH = 'HIGH',
}

@Schema({ timestamps: true })
export class Task {
    @Prop({ required: true })
    title: string;

    @Prop()
    description: string;

    @Prop({ enum: TaskStatus, default: TaskStatus.OPEN })
    status: TaskStatus;

    @Prop({ enum: TaskPriority, default: TaskPriority.MEDIUM })
    priority: TaskPriority;

    @Prop()
    deadline: Date;

    @Prop({ type: Types.ObjectId, ref: 'User', required: true })
    user: User | Types.ObjectId;
}

export const TaskSchema = SchemaFactory.createForClass(Task);
