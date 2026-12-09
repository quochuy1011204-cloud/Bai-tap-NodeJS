
const Task = require('../models/Task');

// GET: Lấy danh sách và lọc công việc
exports.getTasks = async (req, res) => {
  try {
    const filter = {};

    if (req.query.status) {
      filter.status = req.query.status;
    }

    if (req.query.priority) {
      filter.priority = req.query.priority;
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: tasks.length,
      data: tasks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi lấy danh sách công việc',
      error: error.message
    });
  }
};

// GET: Xem chi tiết công việc
exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc'
      });
    }

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'ID công việc không hợp lệ'
    });
  }
};

// POST: Thêm công việc
exports.createTask = async (req, res) => {
  try {
    const { title, description, deadline, priority, status } = req.body;

    if (!title || !deadline) {
      return res.status(400).json({
        success: false,
        message: 'Tiêu đề và thời hạn là bắt buộc'
      });
    }

    const task = await Task.create({
      title,
      description,
      deadline,
      priority,
      status
    });

    res.status(201).json({
      success: true,
      message: 'Thêm công việc thành công',
      data: task
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Dữ liệu không hợp lệ',
      error: error.message
    });
  }
};

// PUT: Cập nhật công việc
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Cập nhật công việc thành công',
      data: task
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'ID hoặc dữ liệu cập nhật không hợp lệ',
      error: error.message
    });
  }
};

// DELETE: Xóa công việc
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Xóa công việc thành công',
      data: task
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'ID công việc không hợp lệ'
    });
  }
};
