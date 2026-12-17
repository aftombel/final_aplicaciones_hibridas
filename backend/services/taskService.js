const taskModel = require('../models/taskModel');

async function getAllTasks(filters = {}) {
    const query = {};
    if (filters.projectId) {
        query.projectId = filters.projectId;
    }
    if (filters.status) {
        query.taskStatus = filters.status;
    }

    return await taskModel
        .find(query)
        .populate('projectId', 'name projectStatus')
        .populate('createdBy', 'name email')
        .sort({ created: -1 });
}

async function getTasksByProjectId(projectId) {
    return await taskModel
        .find({ projectId })
        .populate('createdBy', 'name email')
        .sort({ created: -1 });
}

async function getTaskById(id) {
    return await taskModel
        .findById(id)
        .populate('projectId', 'name projectStatus')
        .populate('createdBy', 'name email');
}

async function createTask(data) {
    const task = new taskModel(data);
    await task.save();
    return await getTaskById(task._id);
}

async function updateTask(id, fields) {
    return await taskModel
        .findByIdAndUpdate(id, { $set: fields }, { new: true, runValidators: true })
        .populate('projectId', 'name projectStatus')
        .populate('createdBy', 'name email');
}

async function deleteTask(id) {
    return await taskModel.findByIdAndDelete(id);
}

module.exports = {
    getAllTasks,
    getTasksByProjectId,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};
