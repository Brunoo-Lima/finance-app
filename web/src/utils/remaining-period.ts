export function getRemainingPeriod(dateFinal: string) {
  const today = new Date();
  const finalDate = new Date(dateFinal);

  const diff = finalDate.getTime() - today.getTime();

  if (diff <= 0) return 'Prazo encerrado';

  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

  if (days < 30) {
    return `${days} ${days === 1 ? 'dia' : 'dias'}`;
  }

  const months =
    (finalDate.getFullYear() - today.getFullYear()) * 12 +
    (finalDate.getMonth() - today.getMonth());

  return `${months} ${months === 1 ? 'mês' : 'meses'}`;
}
