import { getDaysUntilExpiry, formatDate, getTipoLicencaConfig } from './formatters';
import { calcularRisco } from './licencaRisco';

/**
 * Gera a lista padronizada de alertas a partir das licenças.
 * Usada tanto no Dashboard quanto na AlertasScreen, garantindo
 * que os IDs sejam idênticos para o controle de "visto/não visto".
 */
export function buildAlertList(licencas) {
  const list = [];

  licencas.forEach((l) => {
    const days = getDaysUntilExpiry(l.dataVencimento);
    const risco = calcularRisco(l);
    const label = l.tipoLicenca
      ? getTipoLicencaConfig(l.tipoLicenca).label
      : (l.nome || 'Licença');

    if ((days !== null && days < 0) || l.status === 'vencida' || risco.situacaoEfetiva === 'vencida') {
      list.push({
        id: `vencida-${l.id || l._id}`,
        type: 'critical',
        title: 'Licença vencida',
        subtitle: label,
        date: l.dataVencimento,
        icon: 'alert-octagon',
        licencaId: l.id || l._id,
        description: `Expirou em ${formatDate(l.dataVencimento)}.`,
      });
    } else if (days !== null && days <= 7) {
      list.push({
        id: `urgente-${l.id || l._id}`,
        type: 'urgent',
        title: 'Vencimento urgente',
        subtitle: label,
        date: l.dataVencimento,
        icon: 'clock-alert',
        licencaId: l.id || l._id,
        description: `Vence em ${days} dia${days !== 1 ? 's' : ''}.`,
      });
    } else if (days !== null && days <= 30) {
      list.push({
        id: `vencendo-${l.id || l._id}`,
        type: 'warning',
        title: 'Vencimento próximo',
        subtitle: label,
        date: l.dataVencimento,
        icon: 'clock-outline',
        licencaId: l.id || l._id,
        description: `Vence em ${days} dias.`,
      });
    }

    const temPendente = l.inspecoes?.some((i) => i.resultado === 'pendente');
    if (temPendente) {
      list.push({
        id: `pendente-${l.id || l._id}`,
        type: 'info',
        title: 'Inspeção pendente',
        subtitle: label,
        icon: 'clipboard-text-search-outline',
        licencaId: l.id || l._id,
        description: 'Existe uma inspeção aguardando conclusão.',
      });
    }
  });

  const order = { critical: 0, urgent: 1, warning: 2, info: 3 };
  return list.sort((a, b) => (order[a.type] ?? 9) - (order[b.type] ?? 9));
}
