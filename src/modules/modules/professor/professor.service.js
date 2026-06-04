export const CriarProfessor = async (data, ProfessorModel) => {
    const { professorName, age, classid = null } = data;

    if (!professorName || age === undefined || age === null) {
        throw new Error('Nome e idade obrigatórios.');
    }

    if (typeof age !== 'number' || age  <= 18 ) {
        throw new Error('Professor deve ser maior de 18 anos.');
    }

    const existing = await ProfessorModel.findOne({ where: { professorName } });
    if (existing) {
        throw new Error('Professor já existe.');
    }

    const professor = await ProfessorModel.create({ professorName, age, classid });

    return { message: 'Professor cadastrado com sucesso', professor };
};

export const PegarProfId = async (id, ProfessorModel) => {
    if (!id) throw new Error('ID do professor é obrigatório.');

    const professor = await ProfessorModel.findByPk(id);
    if (!professor) throw new Error('Professor não encontrado.');

    return professor;
};

export const ListaProfessores = async (ProfessorModel) => {
    return ProfessorModel.findAll();
};

export const AtualizarProfessor = async (id, data, ProfessorModel) => {
    if (!id) throw new Error('ID do professor é obrigatório.');

    const professor = await ProfessorModel.findByPk(id);
    if (!professor) throw new Error('Professor não encontrado.');

    const { professorName, age } = data;

    if (age !== undefined && (typeof age !== 'number' || age <= 18)) {
        throw new Error('Professor deve ser maior de 18 anos.');
    }

    await ProfessorModel.update({ professorName, age }, { where: { professorId: id } });
    return { message: 'Professor atualizado com sucesso' };
};

export const DeletarProfessor = async (id, ProfessorModel) => {
    if (!id) throw new Error('ID do professor é obrigatório.');

    const professor = await ProfessorModel.findByPk(id);
    if (!professor) throw new Error('Professor não encontrado.');

    await ProfessorModel.destroy({ where: { professorId: id } });
    return { message: 'Professor deletado com sucesso' };
};