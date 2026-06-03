import { Op } from 'sequelize';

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