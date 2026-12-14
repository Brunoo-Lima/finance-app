import { ApiError } from '@/api/errors';

const ERROR_MESSAGES: Record<string, string> = {
  EMAIL_ALREADY_EXISTS: 'Este e-mail já está cadastrado.',
  INVALID_CREDENTIALS: 'E-mail ou senha inválidos.',
  USER_NOT_FOUND: 'Usuário não encontrado.',
  PASSWORD_MISMATCH: 'As senhas não coincidem.',
  WEAK_PASSWORD: 'A senha informada é muito fraca.',
  INVALID_PASSWORD: 'Senha inválida',

  INVALID_TOKEN: 'Token inválido ou expirado.',

  TRANSACTION_NOT_FOUND: 'Transação não encontrada',
  GOAL_NOT_FOUND: 'Meta não encontrada',
  GOAL_STATUS_CONFLICT: 'Conflito de status da meta',

  ACCESS_DENIED: 'Acesso negado',
  CONFLICT: 'Conflito',
  VALIDATION_ERROR: 'Erro de validação',
  INTERNAL_SERVER_ERROR: 'Erro interno do servidor',
  NOT_PERMISSION: 'Sem permissão',
  UNAUTHORIZED: 'Não autorizado',
};

const FALLBACK_MESSAGES: Record<number, string> = {
  0: 'Sem conexão com o servidor. Verifique sua internet.',
  400: 'Confira os dados informados.',
  401: 'Sua sessão expirou. Entre novamente.',
  403: 'Você não tem permissão para esta ação.',
  404: 'Registro não encontrado.',
  409: 'Já existe um cadastro com esses dados.',
  422: 'Confira os dados informados.',
  429: 'Muitas tentativas. Aguarde um pouco.',
  500: 'Erro interno do servidor.',
};

export function getErrorMessage(error: unknown): string {
  if (!(error instanceof ApiError)) {
    return 'Algo deu errado. Tente novamente.';
  }

  // Prioridade: tradução pelo código do backend
  if (error.code && ERROR_MESSAGES[error.code]) {
    return ERROR_MESSAGES[error.code];
  }

  // Fallback pelo status HTTP
  return (
    FALLBACK_MESSAGES[error.status] ??
    (error.status >= 500
      ? 'Erro no servidor. Tente novamente em instantes.'
      : 'Algo deu errado. Tente novamente.')
  );
}
