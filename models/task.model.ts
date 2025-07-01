import { model, Schema } from 'mongoose';

// Task Schema
const taskSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    priority: { type: String, enum: ['low', 'medium', 'high'], required: true },
    dueDate: { type: Date },
    isCompleted: { type: Boolean, default: false },
    assignTo: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const Task = model('Task', taskSchema);
