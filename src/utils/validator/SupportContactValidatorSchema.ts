import { SelectItem } from '@/@types/shared';
import * as Yup from 'yup';
import { setLocale } from 'yup';

setLocale({
  mixed: {
    required: '${label} é um campo obrigatório',
    oneOf: '${label} deve ser um dos valores: ${values}',
  },
  string: {
    min: '${label} deve ter no mínimo ${min} caracteres',
    max: '${label} deve ter no máximo ${max} caracteres',
    email: '${label} deve ser um email válido',
    matches: '${label} deve seguir o formato: ${regex}',
  },
  number: {
    min: '${label} deve ser pelo menos ${min}',
    max: '${label} deve ser no máximo ${max}',
    positive: '${label} deve ser um número positivo',
    integer: '${label} deve ser um número inteiro',
  },
  boolean: {
    isValue: '${label} deve ser um booleano',
  },
});

export const reasonItems: SelectItem[] = [
  { value: 'Dúvida / Pedido de Informação', label: 'Dúvida / Pedido de Informação' },
  { value: 'Sugestão de Melhoria', label: 'Sugestão de Melhoria' },
  { value: 'Reclamação / Problema', label: 'Reclamação / Problema' },
  { value: 'Interesse em Parceria (Negócios)', label: 'Interesse em Parceria (Negócios)' },
  { value: 'Pagamentos e Faturação', label: 'Pagamentos e Faturação' },
  { value: 'Outro Assunto', label: 'Outro Assunto' },
]

export const SupportContactValidatorSchema = Yup.object().shape({
  name: Yup.string().max(100).required().label('Nome'),
  email: Yup.string().email().required().label('Email'),
  phone: Yup.string().label('Número de telefone'),
  subject: Yup.string().max(100).label('Assunto'),
  message: Yup.string().max(4000).required().label('Mensagem'),
  reason: Yup.string().oneOf(reasonItems.map((item) => item.value)).required().label('Motivo da Contacto'),
});