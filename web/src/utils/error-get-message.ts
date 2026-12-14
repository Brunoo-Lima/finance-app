import { ApiError } from '@/api/errors';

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

  // Usa a mensagem enviada pelo backend quando existir
  if (error.message.trim()) {
    return error.message;
  }

  // Caso o backend não envie mensagem, usa o status HTTP
  return (
    FALLBACK_MESSAGES[error.status] ??
    (error.status >= 500
      ? 'Erro no servidor. Tente novamente em instantes.'
      : 'Algo deu errado. Tente novamente.')
  );
}
