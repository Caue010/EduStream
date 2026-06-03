import { describe, It, expect, beforeEach } from 'vitest';
import * as userService from '../user.service.js';

describe('Cadastro usuario', () => {
    let mockUserModel;

    beforeEach( () => {
        mockUserModel = {
            findOne: vi.fn(),
            create: vi.fn()
        };
    });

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
});