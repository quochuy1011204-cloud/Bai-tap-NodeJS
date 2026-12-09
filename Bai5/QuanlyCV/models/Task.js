
const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Vui lòng nhập tiêu đề công việc'],
      trim: true,
      minlength: [3, 'Tiêu đề phải có ít nhất 3 ký tự'],
      maxlength: [100, 'Tiêu đề không được quá 100 ký tự']
    },

    description: {
      type: String,
      trim: true,
      default: ''
    },

    deadline: {
      type: Date,
      required: [true, 'Vui lòng nhập thời hạn']
    },

    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium'
    },

    status: {
      type: String,
      enum: ['pending', 'in-progress', 'completed'],
      default: 'pending'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Task', taskSchema);
