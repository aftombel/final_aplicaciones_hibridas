const teamModel = require('../models/teamModel');
const projectModel = require('../models/projectModel');

async function getAllTeams() {
    return await teamModel
        .find({})
        .populate('teamMembers', 'name email role')
        .populate('createdBy', 'name email')
        .sort({ created: -1 });
}

async function getTeamById(id) {
    return await teamModel
        .findById(id)
        .populate('teamMembers', 'name email role')
        .populate('createdBy', 'name email');
}

async function createTeam(data) {
    const team = new teamModel(data);
    await team.save();
    return await getTeamById(team._id);
}

async function updateTeam(id, fields) {
    return await teamModel
        .findByIdAndUpdate(id, { $set: fields }, { new: true, runValidators: true })
        .populate('teamMembers', 'name email role')
        .populate('createdBy', 'name email');
}

async function deleteTeam(id) {
    const deleted = await teamModel.findByIdAndDelete(id);
    if (deleted) {
        // Desvinculo el equipo de los proyectos que lo tenian asignado
        await projectModel.updateMany({ teamId: id }, { $set: { teamId: null } });
    }
    return deleted;
}

module.exports = {
    getAllTeams,
    getTeamById,
    createTeam,
    updateTeam,
    deleteTeam
};
