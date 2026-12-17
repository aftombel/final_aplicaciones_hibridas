const mongoose = require('mongoose');
const teamService = require('../services/teamService');

exports.getTeams = async (req, res) => {
    try {
        const teams = await teamService.getAllTeams();
        return res.status(200).json({
            msg: 'Listado de equipos',
            data: teams
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};

exports.getTeamById = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ msg: 'ID de equipo invalido' });
        }

        const team = await teamService.getTeamById(id);
        if (!team) {
            return res.status(404).json({ msg: 'Equipo no encontrado' });
        }

        return res.status(200).json({
            msg: 'Detalle del equipo',
            data: team
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};

exports.create = async (req, res) => {
    try {
        const { teamName, description, teamMembers } = req.body;

        if (!teamName || !teamName.trim()) {
            return res.status(400).json({
                msg: 'El nombre del equipo es obligatorio'
            });
        }

        // Valido que los IDs de miembros sean validos si se enviaron
        const membersList = Array.isArray(teamMembers) ? teamMembers : [];
        for (const memberId of membersList) {
            if (!mongoose.Types.ObjectId.isValid(memberId)) {
                return res.status(400).json({
                    msg: 'Uno de los miembros seleccionados tiene un ID invalido'
                });
            }
        }

        const team = await teamService.createTeam({
            teamName: teamName.trim(),
            description: description ? description.trim() : '',
            teamMembers: membersList,
            createdBy: req.userId
        });

        return res.status(201).json({
            msg: 'Equipo creado',
            data: team
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};

exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const { teamName, description, teamMembers } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ msg: 'ID de equipo invalido' });
        }

        const fields = {};
        if (teamName !== undefined) {
            if (!teamName.trim()) {
                return res.status(400).json({ msg: 'El nombre del equipo no puede estar vacio' });
            }
            fields.teamName = teamName.trim();
        }

        if (description !== undefined) {
            fields.description = description.trim();
        }

        if (teamMembers !== undefined) {
            if (!Array.isArray(teamMembers)) {
                return res.status(400).json({ msg: 'teamMembers debe ser un listado de usuarios' });
            }
            for (const memberId of teamMembers) {
                if (!mongoose.Types.ObjectId.isValid(memberId)) {
                    return res.status(400).json({ msg: 'ID de miembro invalido' });
                }
            }
            fields.teamMembers = teamMembers;
        }

        const actualizado = await teamService.updateTeam(id, fields);
        if (!actualizado) {
            return res.status(404).json({ msg: 'Equipo no encontrado' });
        }

        return res.status(200).json({
            msg: 'Equipo actualizado',
            data: actualizado
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};

exports.delete = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ msg: 'ID de equipo invalido' });
        }

        const eliminado = await teamService.deleteTeam(id);
        if (!eliminado) {
            return res.status(404).json({ msg: 'Equipo no encontrado' });
        }

        return res.status(200).json({
            msg: 'Equipo eliminado'
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};
