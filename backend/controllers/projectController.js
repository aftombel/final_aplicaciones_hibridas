const mongoose = require('mongoose');
const projectService = require('../services/projectService');
const teamService = require('../services/teamService');

const validStatuses = ['Pendiente', 'En curso', 'Cerrado'];

exports.getProjects = async (req, res) => {
    try {
        const { status, teamId } = req.query;
        const projects = await projectService.getAllProjects({ status, teamId });

        return res.status(200).json({
            msg: 'Listado de proyectos',
            data: projects
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};

exports.getProjectById = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ msg: 'ID de proyecto invalido' });
        }

        const project = await projectService.getProjectById(id);
        if (!project) {
            return res.status(404).json({ msg: 'Proyecto no encontrado' });
        }

        return res.status(200).json({
            msg: 'Detalle del proyecto',
            data: project
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};

exports.create = async (req, res) => {
    try {
        const { name, description, projectStatus, startDate, endDate, teamId } = req.body;

        if (!name || !name.trim() || !description || !description.trim()) {
            return res.status(400).json({
                msg: 'El nombre y la descripcion del proyecto son obligatorios'
            });
        }

        if (projectStatus && !validStatuses.includes(projectStatus)) {
            return res.status(400).json({
                msg: 'Estado invalido. Valores permitidos: Pendiente, En curso, Cerrado'
            });
        }

        if (startDate && endDate && new Date(endDate) < new Date(startDate)) {
            return res.status(400).json({
                msg: 'La fecha de fin no puede ser anterior a la fecha de inicio'
            });
        }

        let validTeamId = null;
        if (teamId) {
            if (!mongoose.Types.ObjectId.isValid(teamId)) {
                return res.status(400).json({ msg: 'ID de equipo invalido' });
            }
            const existeEquipo = await teamService.getTeamById(teamId);
            if (!existeEquipo) {
                return res.status(404).json({ msg: 'El equipo seleccionado no existe' });
            }
            validTeamId = teamId;
        }

        const project = await projectService.createProject({
            name: name.trim(),
            description: description.trim(),
            projectStatus: projectStatus || 'Pendiente',
            startDate: startDate || Date.now(),
            endDate: endDate || null,
            teamId: validTeamId,
            createdBy: req.userId
        });

        return res.status(201).json({
            msg: 'Proyecto creado',
            data: project
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};

exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, projectStatus, startDate, endDate, teamId } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ msg: 'ID de proyecto invalido' });
        }

        const fields = {};
        if (name !== undefined) {
            if (!name.trim()) {
                return res.status(400).json({ msg: 'El nombre del proyecto no puede estar vacio' });
            }
            fields.name = name.trim();
        }

        if (description !== undefined) {
            if (!description.trim()) {
                return res.status(400).json({ msg: 'La descripcion no puede estar vacia' });
            }
            fields.description = description.trim();
        }

        if (projectStatus !== undefined) {
            if (!validStatuses.includes(projectStatus)) {
                return res.status(400).json({
                    msg: 'Estado invalido. Valores permitidos: Pendiente, En curso, Cerrado'
                });
            }
            fields.projectStatus = projectStatus;
        }

        if (startDate !== undefined) {
            fields.startDate = startDate || Date.now();
        }

        if (endDate !== undefined) {
            fields.endDate = endDate || null;
        }

        if (fields.startDate && fields.endDate && new Date(fields.endDate) < new Date(fields.startDate)) {
            return res.status(400).json({
                msg: 'La fecha de fin no puede ser anterior a la fecha de inicio'
            });
        }

        if (teamId !== undefined) {
            if (teamId === '' || teamId === null) {
                fields.teamId = null;
            } else {
                if (!mongoose.Types.ObjectId.isValid(teamId)) {
                    return res.status(400).json({ msg: 'ID de equipo invalido' });
                }
                fields.teamId = teamId;
            }
        }

        const actualizado = await projectService.updateProject(id, fields);
        if (!actualizado) {
            return res.status(404).json({ msg: 'Proyecto no encontrado' });
        }

        return res.status(200).json({
            msg: 'Proyecto actualizado',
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
            return res.status(400).json({ msg: 'ID de proyecto invalido' });
        }

        const eliminado = await projectService.deleteProject(id);
        if (!eliminado) {
            return res.status(404).json({ msg: 'Proyecto no encontrado' });
        }

        return res.status(200).json({
            msg: 'Proyecto y sus tareas eliminados'
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};
