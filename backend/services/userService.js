const userModel = require('../models/userModel');

// Traer todos los usuarios sin exponer la password
async function getAllUsers() {
    return await userModel.find({}).select('-password').sort({ created: -1 });
}

async function getUserById(id) {
    return await userModel.findById(id).select('-password');
}

// Buscar usuario por email (incluye password para validar en el login)
async function getUserByEmail(email) {
    return await userModel.findOne({ email: email.toLowerCase().trim() });
}

async function createUser(data) {
    const userNew = new userModel(data);
    return await userNew.save();
}

async function updateUser(id, fields) {
    return await userModel.findByIdAndUpdate(
        id,
        { $set: fields },
        { new: true, runValidators: true }
    ).select('-password');
}

async function deleteUser(id) {
    return await userModel.findByIdAndDelete(id);
}

module.exports = {
    getAllUsers,
    getUserById,
    getUserByEmail,
    createUser,
    updateUser,
    deleteUser
};
