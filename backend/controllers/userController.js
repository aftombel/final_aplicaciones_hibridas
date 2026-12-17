const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const userService = require('../services/userService');

const salt = 10;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Listado de todos los usuarios
exports.users = async (req, res) => {
    try {
        const usuarios = await userService.getAllUsers();
        return res.status(200).json({
            msg: 'Listado de usuarios',
            data: usuarios
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};

// Detalle de un usuario por ID
exports.userById = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ msg: 'ID de usuario invalido' });
        }

        const usuario = await userService.getUserById(id);
        if (!usuario) {
            return res.status(404).json({ msg: 'Usuario no encontrado' });
        }

        return res.status(200).json({
            msg: 'Detalle de usuario',
            data: usuario
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};

// Autenticacion (Login)
exports.authentication = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                msg: 'Debes ingresar email y contraseña'
            });
        }

        const usuario = await userService.getUserByEmail(email);
        if (!usuario) {
            return res.status(401).json({
                msg: 'Email o contraseña incorrectos'
            });
        }

        const validPass = await bcrypt.compare(password, usuario.password);
        if (!validPass) {
            return res.status(401).json({
                msg: 'Email o contraseña incorrectos'
            });
        }

        // Genero el token con el ID del usuario
        const token = jwt.sign(
            { userId: usuario._id, email: usuario.email },
            process.env.JWT_SECRET,
            { expiresIn: '4h' }
        );

        return res.status(200).json({
            msg: 'Autenticacion correcta',
            token,
            user: {
                _id: usuario._id,
                name: usuario.name,
                email: usuario.email,
                role: usuario.role
            }
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};

// Registro de nuevo usuario
exports.create = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        if (!name || !name.trim() || !email || !password || !role || !role.trim()) {
            return res.status(400).json({
                msg: 'Debes completar los campos Nombre, Email, Contraseña y Rol'
            });
        }

        if (!emailRegex.test(email.trim())) {
            return res.status(400).json({
                msg: 'El formato del email no es valido'
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                msg: 'La contraseña debe tener al menos 6 caracteres'
            });
        }

        // Verifico si el email ya existe en la BD
        const existe = await userService.getUserByEmail(email);
        if (existe) {
            return res.status(400).json({
                msg: 'Ya existe un usuario registrado con ese email'
            });
        }

        // Creo el hash de la contraseña
        const passHash = await bcrypt.hash(password, salt);

        const userNew = await userService.createUser({
            name: name.trim(),
            email: email.toLowerCase().trim(),
            password: passHash,
            role: role.trim()
        });

        return res.status(201).json({
            msg: 'Usuario registrado correctamente',
            data: {
                _id: userNew._id,
                name: userNew.name,
                email: userNew.email,
                role: userNew.role
            }
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};

// Actualizar usuario
exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, role, password } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ msg: 'ID de usuario invalido' });
        }

        // Solo el dueño de la cuenta puede modificarla
        if (req.userId !== id) {
            return res.status(403).json({ msg: 'No tenes permiso para modificar otra cuenta' });
        }

        const fields = {};
        if (name && name.trim()) {
            fields.name = name.trim();
        }
        if (role && role.trim()) {
            fields.role = role.trim();
        }
        if (password) {
            if (password.length < 6) {
                return res.status(400).json({
                    msg: 'La contraseña debe tener al menos 6 caracteres'
                });
            }
            fields.password = await bcrypt.hash(password, salt);
        }

        if (Object.keys(fields).length === 0) {
            return res.status(400).json({
                msg: 'No se enviaron datos para actualizar'
            });
        }

        const actualizado = await userService.updateUser(id, fields);
        if (!actualizado) {
            return res.status(404).json({ msg: 'Usuario no encontrado' });
        }

        return res.status(200).json({
            msg: 'Usuario actualizado',
            data: actualizado
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};

// Eliminar usuario
exports.delete = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ msg: 'ID de usuario invalido' });
        }

        // Solo el dueño de la cuenta puede eliminarla
        if (req.userId !== id) {
            return res.status(403).json({ msg: 'No tenes permiso para eliminar otra cuenta' });
        }

        const eliminado = await userService.deleteUser(id);
        if (!eliminado) {
            return res.status(404).json({ msg: 'Usuario no encontrado' });
        }

        return res.status(200).json({
            msg: 'Usuario eliminado'
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};
