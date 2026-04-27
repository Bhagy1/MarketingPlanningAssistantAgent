import mongoose, { Document, Schema } from 'mongoose';

export interface ITask extends Document {
  userId: string;
  goal: string;
  steps: Array<{
    id: string;
    title: string;
    status: 'pending' | 'in_progress' | 'completed';
    createdAt: Date;
  }>;
  status: 'active' | 'completed';
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}

const TaskSchema = new Schema<ITask>(
  {
    userId: { type: String, required: true, index: true },
    goal: { type: String, required: true },
    steps: [
      {
        id: { type: String, required: true },
        title: { type: String, required: true },
        status: {
          type: String,
          enum: ['pending', 'in_progress', 'completed'],
          default: 'pending',
        },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    status: {
      type: String,
      enum: ['active', 'completed'],
      default: 'active',
    },
    completedAt: Date,
  },
  { timestamps: true }
);

export const Task = mongoose.models.Task || mongoose.model<ITask>('Task', TaskSchema);
