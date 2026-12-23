// Calcula a porcentagem de acertos em uma prova.
export function calcularNota(acertos, total) {
  if (total <= 0) throw new Error('O total de questões deve ser maior que zero');
  if (acertos < 0 || acertos > total) throw new Error('Número de acertos inválido');
  return (acertos / total) * 100;
}
