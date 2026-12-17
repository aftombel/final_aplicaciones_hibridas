const projectModel = require('../models/projectModel');
const taskModel = require('../models/taskModel');

async function getAllProjects(filters = {}) {
    const query = {};
    if (filters.status) {
        query.projectStatus = filters.status;
    }
    if (filters.teamId) {
        query.teamId = filters.teamId;
    }

    return await projectModel
        .find(query)
        .populate('teamId', 'teamName teamMembers')
        .populate('createdBy', 'name email')
        .sort({ created: -1 });
}

async function getProjectById(id) {
    return await projectModel
        .findById(id)
        .populate({
            path: 'teamId',
            select: 'teamName description teamMembers',
            populate: { path: 'teamMembers', select: 'name email role' }
        })
        .populate('createdBy', 'name email');
}

async function createProject(data) {
    const project = new projectModel(data);
    await project.save();
    return await getProjectById(project._id);
}

async function updateProject(id, fields) {
    return await projectModel
        .findByIdAndUpdate(id, { $set: fields }, { new: true, runValidators: true })
        .populate('teamId', 'teamName teamMembers')
        .populate('createdBy', 'name email');
}

async function deleteProject(id) {
    const deleted = await projectModel.findByIdAndDelete(id);
    if (deleted) {
        // Elimino tambien las tareas asociadas al proyecto
        await taskModel.deleteMany({ projectId: id });
    }
    return deleted;
}

module.exports = {
    getAllProjects,
    getProjectById,
    createProject,
    updateProject,
    deleteProject
};
