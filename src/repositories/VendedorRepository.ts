import { BaseRepository } from './BaseRepository';
import { Vendedor } from '../types';
import { snakeToCamel } from '../lib/utils';

export class VendedorRepository extends BaseRepository<Vendedor> {
  constructor() {
    super('vendedores');
  }

  protected createEntity(data: Omit<Vendedor, 'id' | 'createdAt' | 'updatedAt'>): Vendedor {
    return {
      ...data,
      id: '',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  async findAll(options: { page?: number; pageSize?: number } = {}): Promise<{ data: Vendedor[]; count: number }> {
    const selectString = 'id, nome, cpf_cnpj, email, situacao';
    return super.findAll(options, selectString);
  }

  async search(query: string): Promise<Pick<Vendedor, 'id' | 'nome'>[]> {
    const { data, error } = await this.supabase
      .from(this.tableName)
      .select('id, nome')
      .ilike('nome', `%${query}%`)
      .limit(10);

    this.handleError(error, 'search');
    return snakeToCamel(data || []) as Pick<Vendedor, 'id' | 'nome'>[];
  }
}
