import { Op } from 'sequelize';
import bcrypt from 'bcrypt';


export const register = async (data, UserModel) => {
    const { username, email, password, confirmPassword, fullName = null } = data;

    if (password !== confirmPassword) {
        throw new Error('As senhas não coincidem.');
    }

    if (password.length < 8) {
        throw new Error('A senha deve conter pelo menos 8 caracteres.');
    }

    const existingUser = await UserModel.findOne({
        where: (
            [Op.or] [{ username }, { email }] 
        )
    });

    if (existingUser) {
        throw new Error('Email ou usuário cadastrado');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await UserModel.create({
        username,
        email,
        password: hashedPassword,
        fullName
    });

    return { message: 'Usuário cadastrado com sucesso' };
};

export const PegarUserId = async (userId, UserModel) => {
    if (!userId) throw new Error('ID do usuário é obrigatório.');

    const user = await UserModel.findByPk(userId);
    if (!user) throw new Error('Usuário não encontrado.');

    return user;
};

export const listaUsuarios = async (UserModel) => {
    return UserModel.findAll();
};

export const atualizarUsuario = async (userId, data, UserModel) => {
    if (!userId) throw new Error('ID do usuário é obrigatório.');

    const user = await UserModel.findByPk(userId);
    if (!user) throw new Error('Usuário não encontrado.');

    const { fullName, bio, profilePicture } = data;
    await UserModel.update({ fullName, bio, profilePicture }, { where: { id } });

    return { message: 'Usuário atualizado com sucesso' };
};

export const deletarUser = async (userId, UserModel) => {
    if (!userId) throw new Error('ID do usuário é obrigatório.');

    const user = await UserModel.findByPk(userId);
    if (!user) throw new Error('Usuário não encontrado.');

    await UserModel.destroy({ where: { id: userId } });
    return { message: 'Usuário deletado com sucesso' };
};