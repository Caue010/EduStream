import { describe, it, expect, vi, beforeEach } from 'vitest';
import * as professorService from '../professor.service.js'; 

describe('ProfessorService', () => {  
                                      
    let mockProfessorModel;

    beforeEach(() => {
        mockProfessorModel = {
            findOne:  vi.fn(),
            findByPk: vi.fn(),
            findAll:  vi.fn(),
            create:   vi.fn(),
            update:   vi.fn(),
            destroy:  vi.fn(),
        };
    });

    
    describe('CriarProfessor', () => {

        it('deve cadastrar um professor com dados válidos', async () => {
            mockProfessorModel.findOne.mockResolvedValueOnce(null);
            mockProfessorModel.create.mockResolvedValueOnce({
                professorId: 1, professorName: 'Estefano Roger', age: 30,
            });

            const result = await professorService.CriarProfessor(
                { professorName: 'Estefano Roger', age: 30 },
                mockProfessorModel
            );

            expect(result).toHaveProperty('message', 'Professor cadastrado com sucesso');
            expect(result).toHaveProperty('professor');
            expect(mockProfessorModel.create).toHaveBeenCalledTimes(1);
        });

        it('deve lançar erro quando nome ou idade estiverem faltando', async () => {
            await expect(
                professorService.CriarProfessor({ professorName: '', age: null }, mockProfessorModel)
            ).rejects.toThrow('Nome e idade obrigatórios.');
        });

        it('deve lançar erro quando idade for menor ou igual a 18', async () => {
            await expect(
                professorService.CriarProfessor({ professorName: 'Estefano Roger', age: 18 }, mockProfessorModel)
            ).rejects.toThrow('Professor deve ser maior de 18 anos.');
        });

        it('deve lançar erro quando professor já existir', async () => {
            mockProfessorModel.findOne.mockResolvedValueOnce({ professorId: 1 });

            await expect(
                professorService.CriarProfessor({ professorName: 'Estefano Roger', age: 30 }, mockProfessorModel)
            ).rejects.toThrow('Professor já existe.');
        });

    });

    describe('PegarProfId', () => { 

        it('deve retornar um professor existente por ID', async () => {
            const falsoProfessor = { professorId: 1, professorName: 'Alice Trakoll', age: 24 };
            mockProfessorModel.findByPk.mockResolvedValueOnce(falsoProfessor);

            const result = await professorService.PegarProfId(1, mockProfessorModel);

            expect(result).toEqual(falsoProfessor);
        });

        it('deve lançar erro quando professor não for encontrado', async () => {
            mockProfessorModel.findByPk.mockResolvedValueOnce(null);

            await expect(
                professorService.PegarProfId(999, mockProfessorModel)
            ).rejects.toThrow('Professor não encontrado.');
        });

        it('deve lançar erro quando ID não for fornecido', async () => {
            await expect(
                professorService.PegarProfId(null, mockProfessorModel)
            ).rejects.toThrow('ID do professor é obrigatório.');
        });

    }); 

    
    describe('AtualizarProfessor', () => {

        it('deve atualizar um professor existente', async () => {
            mockProfessorModel.findByPk.mockResolvedValueOnce({ professorId: 1 });
            mockProfessorModel.update.mockResolvedValueOnce([1]);

            const result = await professorService.AtualizarProfessor(
                1, { professorName: 'Alice Trakoll', age: 25 }, mockProfessorModel
            );

            expect(result).toHaveProperty('message', 'Professor atualizado com sucesso');
        });

        it('deve lançar erro ao atualizar professor com idade inválida', async () => { 
            mockProfessorModel.findByPk.mockResolvedValueOnce({ professorId: 1 });

            await expect(
                professorService.AtualizarProfessor(1, { age: 15 }, mockProfessorModel)
            ).rejects.toThrow('Professor deve ser maior de 18 anos.');
        });

        it('lança erro quando o professor não for encontrado pelo ID', async () => {
            mockProfessorModel.findByPk.mockResolvedValueOnce(null);

            await expect(
                professorService.AtualizarProfessor(671, { professorName: 'Vazielson', age:41 },
                    mockProfessorModel)
            ).rejects.toThrow('Professor não encontrado.');
        });

        it('lança erro quando o ID não for fornecido', async () => {
            
            await expect(
                professorService.AtualizarProfessor(null, { professorName: 'João Claúdio', age: 67 },
                    mockProfessorModel)
            ).rejects.toThrow('ID do professor é obrigatório.');
        });
    }); 
    
    describe('DeletarProfessor', () => {  

        it('deve deletar um professor existente', async () => {
            mockProfessorModel.findByPk.mockResolvedValueOnce({ professorId: 1 });
            mockProfessorModel.destroy.mockResolvedValueOnce(1);

            const result = await professorService.DeletarProfessor(1, mockProfessorModel); 

            expect(result).toHaveProperty('message', 'Professor deletado com sucesso');
        });

        it('deve lançar erro ao deletar professor inexistente', async () => {
            mockProfessorModel.findByPk.mockResolvedValueOnce(null);

            await expect(
                professorService.DeletarProfessor(999, mockProfessorModel) 
            ).rejects.toThrow('Professor não encontrado.');
        });
    }); 

    describe('ListaProfessores', () => {
        it('retorna lista com todos os professores', async () => {
            const lista = [
                { professorId: 1, professorName: 'João Kanastro', age: 45},
                { professorId: 2, professorName: 'Axel Rose', age: 32 },
            ];
            mockProfessorModel.findAll.mockResolvedValueOnce(lista);

            const result = await professorService.ListaProfessores(mockProfessorModel);

            expect(result).toHaveLength(2);
            expect(result).toEqual(lista);
            expect(mockProfessorModel.findAll).toHaveBeenCalledTimes(1);
        });

        it('retorna array vazio se não houver professores', async () => {
            mockProfessorModel.findAll.mockResolvedValueOnce([]);

            const result = await professorService.ListaProfessores(mockProfessorModel);

            expect(result).toEqual([]);
            expect(Array.isArray(result)).toBe(true);
        });
    });

}); 