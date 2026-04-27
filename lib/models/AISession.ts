import mongoose, { Document, Schema } from 'mongoose';

export interface IAISession extends Document {
  taskId: string;
  userId: string;
  goal: string;
  messages: Array<{
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
  }>;
  generatedSteps: Array<{
    id: string;
    title: string;
    status: 'pending' | 'in_progress' | 'completed';
  }>;
  isGenerating: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const AISessionSchema = new Schema<IAISession>(
  {
    taskId: { type: String, required: true, index: true },
    userId: { type: String, required: true, index: true },
    goal: { type: String, required: true },
    messages: [
      {
        role: { type: String, enum: ['user', 'assistant'], required: true },
        content: { type: String, required: true },
        timestamp: { type: Date, default: Date.now },
      },
    ],
    generatedSteps: [
      {
        id: { type: String, required: true },
        title: { type: String, required: true },
        status: {
          type: String,
          enum: ['pending', 'in_progress', 'completed'],
          default: 'pending',
        },
      },
    ],
    isGenerating: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const AISession = mongoose.models.AISession || mongoose.model<IAISession>('AISession', AISessionSchema);
