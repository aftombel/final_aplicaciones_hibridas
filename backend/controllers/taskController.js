const mongoose = require('mongoose');
const taskService = require('../services/taskService');
const projectService = require('../services/projectService');

const validStatuses = ['Pendiente', 'En curso', 'Cerrado'];

exports.getTasks = async (req, res) => {
    try {
        const { projectId, status } = req.query;
        if (projectId && !mongoose.Types.ObjectId.isValid(projectId)) {
            return res.status(400).json({ msg: 'ID de proyecto invalido' });
        }

        const tasks = await taskService.getAllTasks({ projectId, status });
        return res.status(200).json({
            msg: 'Listado de tareas',
            data: tasks
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};

exports.getTasksByProjectId = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ msg: 'ID de proyecto invalido' });
        }

        const tasks = await taskService.getTasksByProjectId(id);
        return res.status(200).json({
            msg: 'Tareas del proyecto',
            data: tasks
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};

exports.getTaskById = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ msg: 'ID de tarea invalido' });
        }

        const task = await taskService.getTaskById(id);
        if (!task) {
            return res.status(404).json({ msg: 'Tarea no encontrada' });
        }

        return res.status(200).json({
            msg: 'Detalle de tarea',
            data: task
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};

exports.create = async (req, res) => {
    try {
        const { title, description, taskStatus, startDate, endDate, projectId } = req.body;

        if (!title || !title.trim() || !description || !description.trim() || !projectId) {
            return res.status(400).json({
                msg: 'Titulo, descripcion y proyecto son obligatorios'
            });
        }

        if (!mongoose.Types.ObjectId.isValid(projectId)) {
            return res.status(400).json({ msg: 'ID de proyecto invalido' });
        }

        // Verifico que exista el proyecto al que pertenece la tarea
        const project = await projectService.getProjectById(projectId);
        if (!project) {
            return res.status(404).json({ msg: 'El proyecto indicado no existe' });
        }

        if (taskStatus && !validStatuses.includes(taskStatus)) {
            return res.status(400).json({
                msg: 'Estado invalido. Valores permitidos: Pendiente, En curso, Cerrado'
            });
        }

        if (startDate && endDate && new Date(endDate) < new Date(startDate)) {
            return res.status(400).json({
                msg: 'La fecha de fin no puede ser anterior a la fecha de inicio'
            });
        }

        const task = await taskService.createTask({
            title: title.trim(),
            description: description.trim(),
            taskStatus: taskStatus || 'Pendiente',
            startDate: startDate || Date.now(),
            endDate: endDate || null,
            projectId,
            createdBy: req.userId
        });

        return res.status(201).json({
            msg: 'Tarea creada',
            data: task
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};

exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, taskStatus, startDate, endDate } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ msg: 'ID de tarea invalido' });
        }

        const fields = {};
        if (title !== undefined) {
            if (!title.trim()) {
                return res.status(400).json({ msg: 'El titulo no puede estar vacio' });
            }
            fields.title = title.trim();
        }

        if (description !== undefined) {
            if (!description.trim()) {
                return res.status(400).json({ msg: 'La descripcion no puede estar vacia' });
            }
            fields.description = description.trim();
        }

        if (taskStatus !== undefined) {
            if (!validStatuses.includes(taskStatus)) {
                return res.status(400).json({
                    msg: 'Estado invalido. Valores permitidos: Pendiente, En curso, Cerrado'
                });
            }
            fields.taskStatus = taskStatus;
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

        const actualizada = await taskService.updateTask(id, fields);
        if (!actualizada) {
            return res.status(404).json({ msg: 'Tarea no encontrada' });
        }

        return res.status(200).json({
            msg: 'Tarea actualizada',
            data: actualizada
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
            return res.status(400).json({ msg: 'ID de tarea invalido' });
        }

        const eliminada = await taskService.deleteTask(id);
        if (!eliminada) {
            return res.status(404).json({ msg: 'Tarea no encontrada' });
        }

        return res.status(200).json({
            msg: 'Tarea eliminada'
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};
