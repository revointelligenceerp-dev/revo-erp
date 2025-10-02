import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Vendedor } from '../../types';
import { VendedorFormData, vendedorSchema } from '../../schemas/vendedorSchema';
import { GenericForm } from '../ui/GenericForm';
import { IdentificacaoSection } from './form/IdentificacaoSection';
import { EnderecoSection } from './form/EnderecoSection';
import { ContatoSection } from './form/ContatoSection';
import { SituacaoSection } from './form/SituacaoSection';
import { AcessoPermissoesSection } from './form/AcessoPermissoesSection';
import { ComissionamentoSection } from './form/ComissionamentoSection';
import { ObservacoesSection } from './form/ObservacoesSection';
import { PermissoesTab } from './form/PermissoesTab'; // Importa a nova aba

interface VendedorFormProps {
  vendedor?: Partial<Vendedor>;
  onSave: (vendedor: VendedorFormData) => void;
  onCancel: () => void;
  loading?: boolean;
}

const getInitialData = (v?: Partial<Vendedor>): VendedorFormData => ({
  id: v?.id,
  nome: v?.nome || '',
  fantasia: v?.fantasia || '',
  codigo: v?.codigo || '',
  tipoPessoa: v?.tipoPessoa || 'Física',
  cpfCnpj: v?.cpfCnpj || '',
  contribuinte: v?.contribuinte || 'Não informado',
  inscricaoEstadual: v?.inscricaoEstadual || '',
  cep: v?.cep || '',
  cidade: v?.cidade || '',
  uf: v?.uf || '',
  logradouro: v?.logradouro || '',
  bairro: v?.bairro || '',
  numero: v?.numero || '',
  complemento: v?.complemento || '',
  telefone: v?.telefone || '',
  celular: v?.celular || '',
  email: v?.email || '',
  situacao: v?.situacao || 'Ativo com acesso ao sistema',
  deposito: v?.deposito || 'Padrão',
  emailComunicacoes: v?.emailComunicacoes || '',
  usuarioSistema: v?.usuarioSistema || (v?.email ? v.email.split('@')[0] : ''),
  acessoRestritoHorario: v?.acessoRestritoHorario || false,
  acessoRestritoIp: v?.acessoRestritoIp || false,
  ipsPermitidos: v?.ipsPermitidos || '',
  perfilAcessoContatos: v?.perfilAcessoContatos || '',
  modulosAcessiveis: v?.modulosAcessiveis || [],
  podeIncluirProdutosNaoCadastrados: v?.podeIncluirProdutosNaoCadastrados || false,
  podeEmitirCobrancas: v?.podeEmitirCobrancas || false,
  regraLiberacaoComissao: v?.regraLiberacaoComissao || 'Liberação parcial (pelo pagamento)',
  tipoComissao: v?.tipoComissao || 'Comissão com alíquota fixa',
  aliquotaComissao: v?.aliquotaComissao,
  desconsiderarComissaoLinhaProduto: v?.desconsiderarComissaoLinhaProduto || false,
  observacoes: v?.observacoes || '',
  ativo: v?.ativo ?? true,
  userPermissions: v?.userPermissions || [],
});

export const VendedorForm: React.FC<VendedorFormProps> = ({ vendedor, onSave, onCancel, loading }) => {
  const form = useForm<VendedorFormData>({
    resolver: zodResolver(vendedorSchema),
    defaultValues: getInitialData(vendedor),
  });

  const { control, handleSubmit, watch, setValue, reset } = form;

  useEffect(() => {
    reset(getInitialData(vendedor));
  }, [vendedor, reset]);
  
  return (
    <GenericForm
      title={vendedor?.id ? 'Editar Vendedor' : 'Novo Vendedor'}
      onSave={handleSubmit(onSave)}
      onCancel={onCancel}
      loading={loading}
      size="max-w-6xl"
    >
      {/* A estrutura de abas será implementada aqui para organizar o formulário */}
      <div className="space-y-8">
        <IdentificacaoSection control={control} watch={watch} />
        <EnderecoSection control={control} setValue={setValue} />
        <ContatoSection control={control} />
        <SituacaoSection control={control} />
        <AcessoPermissoesSection control={control} watch={watch} />
        <PermissoesTab control={control} /> {/* Nova aba de permissões */}
        <ComissionamentoSection control={control} />
        <ObservacoesSection control={control} />
      </div>
    </GenericForm>
  );
};
