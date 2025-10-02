import { IRepository, Cliente, Produto, ProdutoImagem, Servico, Vendedor, Embalagem, OrdemServico, PedidoVenda, PedidoVendaItem, FaturaVenda, ContaReceber, ContaPagar, FluxoCaixa, OrdemCompra, OrdemCompraItem, ProdutoComEstoque, EstoqueMovimento, CrmOportunidade, Comissao, DevolucaoVenda, DevolucaoVendaItem, Contrato, ContratoAnexo, NotaEntrada, NotaEntradaItem, DREMensal, Expedicao, Configuracao, ContaPagarAnexo, ContaReceberAnexo, CategoriaFinanceira, FormaPagamento } from '../types';
import { VisaoCobranca } from './CobrancasRepository';

export interface IClienteRepository extends IRepository<Cliente> {
  search(query: string, type: 'cliente' | 'fornecedor'): Promise<Pick<Cliente, 'id' | 'nome'>[]>;
  uploadAnexo(clienteId: string, file: File): Promise<string>;
  deleteAnexo(anexoId: string, filePath: string): Promise<void>;
  supabase: any;
}

export interface IProdutoRepository extends IRepository<Produto> {
  search(query: string): Promise<Pick<Produto, 'id' | 'nome' | 'precoVenda' | 'codigo' | 'unidade'>[]>;
  uploadImagem(produtoId: string, file: File): Promise<string>;
  deleteImagem(imagemId: string, filePath: string): Promise<void>;
  supabase: any;
}

export interface IServicoRepository extends IRepository<Servico> {}

export interface IVendedorRepository extends IRepository<Vendedor> {
  search(query: string): Promise<Pick<Vendedor, 'id' | 'nome'>[]>;
}

export interface IEmbalagemRepository extends IRepository<Embalagem> {}

export interface IOrdemServicoRepository extends IRepository<OrdemServico> {}

export interface IPedidoVendaRepository extends IRepository<PedidoVenda> {
    createWithItems(pedidoData: Partial<Omit<PedidoVenda, 'id' | 'createdAt' | 'updatedAt'>>, itensData: Omit<any, 'id' | 'createdAt' | 'updatedAt' | 'pedidoId'>[]): Promise<PedidoVenda>;
}

export interface IFaturaVendaRepository extends IRepository<FaturaVenda> {}

export interface INotaFiscalRepository extends IRepository<FaturaVenda> {}

export interface IContasReceberRepository extends IRepository<ContaReceber> {
  findByCompetencia(competencia: string): Promise<Pick<ContaReceber, 'id' | 'contratoId' | 'dataVencimento'>[]>;
  uploadAnexo(contaId: string, file: File): Promise<string>;
  deleteAnexo(anexoId: string, filePath: string): Promise<void>;
  supabase: any;
}

export interface IContasPagarRepository extends IRepository<ContaPagar> {
    uploadAnexo(contaId: string, file: File): Promise<string>;
    deleteAnexo(anexoId: string, filePath: string): Promise<void>;
    supabase: any;
}

export interface IFluxoCaixaRepository extends IRepository<FluxoCaixa> {}

export interface IOrdemCompraRepository extends IRepository<OrdemCompra> {
    createWithItems(ordemData: Partial<Omit<OrdemCompra, 'id' | 'createdAt' | 'updatedAt'>>, itensData: Omit<any, 'id' | 'createdAt' | 'updatedAt' | 'ordemCompraId'>[]): Promise<OrdemCompra>;
    supabase: any;
}

export interface IEstoqueRepository {
    findAll(options?: { page?: number; pageSize?: number }): Promise<{ data: ProdutoComEstoque[]; count: number }>;
    findHistoryByProductId(produtoId: string): Promise<EstoqueMovimento[]>;
    createMovimento(movimento: Omit<EstoqueMovimento, 'id' | 'createdAt' | 'updatedAt'>): Promise<EstoqueMovimento>;
}

export interface ICrmRepository extends IRepository<CrmOportunidade> {}

export interface IComissoesRepository {
    findAll(options?: { page?: number; pageSize?: number }): Promise<{ data: Comissao[]; count: number }>;
}

export interface IDevolucaoVendaRepository extends IRepository<DevolucaoVenda> {
    createWithItems(devolucaoData: Omit<DevolucaoVenda, 'id' | 'createdAt' | 'updatedAt' | 'itens'>, itensData: Omit<any, 'id' | 'createdAt' | 'updatedAt' | 'devolucaoVendaId'>[]): Promise<DevolucaoVenda>;
}

export interface IContratoRepository extends IRepository<Contrato> {
    uploadAnexo(contratoId: string, file: File): Promise<string>;
    deleteAnexo(anexoId: string, filePath: string): Promise<void>;
    supabase: any;
}

export interface INotaEntradaRepository extends IRepository<NotaEntrada> {
    createWithItems(notaData: Omit<NotaEntrada, 'id' | 'createdAt' | 'updatedAt' | 'itens'>, itensData: Omit<any, 'id' | 'createdAt' | 'updatedAt' | 'notaEntradaId'>[]): Promise<NotaEntrada>;
    supabase: any;
}

export interface ICobrancasRepository extends IRepository<ContaReceber> {
    getVisaoCobrancas(competencia: string): Promise<VisaoCobranca[]>;
    getContratosParaFaturar(competencia: string): Promise<Contrato[]>;
    supabase: any;
}

export interface IRelatorioRepository {
    getDREMensal(): Promise<DREMensal[]>;
}

export interface IExpedicaoRepository extends IRepository<any> {
    findPedidosParaExpedir(formaEnvio: string, incluirSemForma: boolean): Promise<PedidoVenda[]>;
    createExpedicao(expedicaoData: Omit<Expedicao, 'id' | 'createdAt' | 'updatedAt'>, pedidoIds: string[]): Promise<Expedicao>;
}

export interface IConfiguracoesRepository extends IRepository<Configuracao> {
    getAllSettings(): Promise<Configuracao[]>;
    saveSettings(settings: { chave: string; valor: any }[]): Promise<void>;
}
