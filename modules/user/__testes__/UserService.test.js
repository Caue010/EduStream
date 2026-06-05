import { describe, It, expect, beforeEach } from 'vitest';
import * as userService from '../user.service.js';
import bcrypt from 'bcrypt';

vi.mock('bcrypt', () => ({
    default: {
        genSalt: vi.fn().mockResolvedValue('salt_falso'),
        hash: vi.fn().mockResolvedValue('senha_hash_falsa')
    }
}));

describe('UserService', () => {
    let mockUserModel;

    beforeEach(() => {
        mockUserModel = {
            findOne: vi.fn(),
            findByPk: vi.fn(),
            findAll: vi.fn(),
            create: vi.fn(),
            update: vi.fn(),
            destroy: vi.fn(),
        };
    });

describe('Cadastro usuario', () => {
    
    it('Retorna erro se as senhas não coincidirem', async () => {
        const data = {
            username: 'joao',
            email: 'joao@example.com',
            password: 'senha123',
            confirmPassword: 'senha124',
            fullName: 'João Silva'
        };

        await expect (userService.register(data, mockUserModel))
        .rejects
        .toThrow('As senhas não coincidem');
    });

    it('Retorna erro se a senha tiver menos de 8 caracteres', async () => {
        const data = {
            username: 'joao',
            email: 'joao@example.com',
            password: '123',
            confirmPassword: '123',
        };

        await expect (userService.register(data, mockUserModel))
        .rejects
        .toThrow('A senha deve conter pelo menos 8 caracteres.');
    });

    it('Retorna erro se o email ou usuário já estiverem cadastrados', async () => {
        const data = {
            username: 'joao',
            email: 'joao@example.com',
            password: 'senha123',
            confirmPassword: 'senha123',
            fullName: 'João Silva'
        };

        mockUserModel.findOne.mockResolvedValueOnce({ id: 1 });

        await expect (userService.register(data, mockUserModel))
        .rejects
        .toThrow('Email ou usuário cadastrado');
    });

    it('Cadastra usuário com sucesso', async () => {
        const data = {
            username: 'maria',
            email: 'maria@exemplo.com',
            password: 'senha123',
            confirmPassword: 'senha123',
            fullName: 'Maria Silva'
        };

        mockUserModel.findOne.mockResolvedValueOnce(null);
        mockUserModel.create.mockResolvedValueOnce({ id: 1, username: 'maria' });

        const result = await userService.register(data, mockUserModel);

        expect(result).toHaveProperty('message', 'Usuário cadastrado com sucesso');
        expect(mockUserModel.create).toHaveBeenCalledTimes(1); 
    });

    it('não deve salvar a senha em texto', async () => {
        const data = {
            username: 'carlos',
            email: 'carlos@exemplo.com',
            password: 'senha123',
            confirmPassword: 'senha123',
            fullName: 'Carlos Silva'
        };

        mockUserModel.findOne.mockResolvedValueOnce(null);
        mockUserModel.create.mockResolvedValueOnce({ id: 2});

        await userService.register(data, mockUserModel);

        const chamadaCreate = mockUserModel.create.mock.calls[0][0];
        expect(chamadaCreate.password).toBe('senha_hash_falsa');
    });
});

describe('PegarUserId', () => {
    it('deve retornar um usuário existente', async () => {
        const userFalso = { 
            id: 1,
            username: 'joao',
            email: 'joao@exemplo.com'
        };
        mockUserModel.findByPk.mockResolvedValueOnce(userFalso);

        const result = await userService.PegarUserId(1, mockUserModel);

        expect(result).toEqual(userFalso);
        expect(mockUserModel.findByPk).toHaveBeenCalledWith(1);
    });

    it('deve retornar erro se o usuário não existir', async () => {
        mockUserModel.findByPk.mockResolvedValueOnce(null);

        await expect(userService.PegarUserId(999, mockUserModel))
        .rejects
        .toThrow('Usuário não encontrado');
    });

    it('deve retornar erro se o ID do usuário não for fornecido', async () => {
        await expect(userService.PegarUserId(null, mockUserModel))
        .rejects
        .toThrow('ID do usuário é obrigatório');
    });
});

describe('deletarUser', () => {
    it('deve deletar um usuário existente', async () => {
        mockUserModel.findByPk.mockResolvedValueOnce({ id: 1 });
        mockUserModel.destroy.mockResolvedValueOnce(1);

        const result = await userService.deletarUser(1, mockUserModel);

        expect(result).toHaveProperty('message', 'Usuário deletado com sucesso');
        expect(mockUserModel.destroy).toHaveBeenCalledTimes(1);
        });

        it('deve retornar erro se o usuário não existir', async () => {
            mockUserModel.findByPk.mockResolvedValueOnce(null);

            await expect(userService.deletarUser(999, mockUserModel))

            .rejects
            .toThrow('Usuário não encontrado');
        });
    });
});
