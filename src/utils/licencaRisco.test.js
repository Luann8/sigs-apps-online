import { describe, it, expect } from 'vitest';
import { calcularRisco } from './licencaRisco';
import { parseDateSafe, formatDate, getDaysUntilExpiry } from './formatters';

describe('Safe Date Parser & Expiry', () => {
  it('should parse ISO YYYY-MM-DD correctly', () => {
    const d = parseDateSafe('2026-11-20');
    expect(d).not.toBeNull();
    expect(d.getFullYear()).toBe(2026);
    expect(d.getMonth()).toBe(10); // Novembro = 10
    expect(d.getDate()).toBe(20);
    expect(d.getHours()).toBe(23);
    expect(d.getMinutes()).toBe(59);
  });

  it('should parse Brazilian DD/MM/YYYY correctly', () => {
    const d = parseDateSafe('20/11/2026');
    expect(d).not.toBeNull();
    expect(d.getFullYear()).toBe(2026);
    expect(d.getMonth()).toBe(10);
    expect(d.getDate()).toBe(20);
  });

  it('should format date correctly in both formats', () => {
    expect(formatDate('2026-11-20')).toBe('20/11/2026');
    expect(formatDate('20/11/2026')).toBe('20/11/2026');
    expect(formatDate('')).toBe('');
    expect(formatDate(null)).toBe('');
  });

  it('should detect expired dates with diffDias < 0', () => {
    const baseDate = new Date('2026-11-23T12:00:00Z');
    const pastDate = '2026-11-20';
    const diff = getDaysUntilExpiry(pastDate, baseDate);
    expect(diff).toBeLessThan(0);
  });
});

describe('Classificação de Risco de Licenças', () => {
  const baseToday = new Date(2026, 10, 23, 12, 0, 0); // 23 Nov 2026

  it('licença vencida com peso alto NUNCA pode ser sem risco -> deve ser Crítico (vermelho)', () => {
    const licencaVencida = {
      tipoLicenca: 'alvara_sanitario', // peso alto
      dataVencimento: '2026-11-10',    // data passada
      status: 'ativa',                // mesmo que no banco conste ativa
    };

    const risco = calcularRisco(licencaVencida, baseToday);
    expect(risco.situacaoEfetiva).toBe('vencida');
    expect(risco.cor).toBe('vermelho');
    expect(risco.grupo).toBe('critico');
    expect(risco.grupo).not.toBe('semRisco');
  });

  it('licença vencida com formato brasileiro DD/MM/YYYY deve ser classificada como Crítico/Irregular', () => {
    const licencaBR = {
      tipoLicenca: 'bombeiros', // peso alto
      dataVencimento: '15/11/2026', // passado
      status: 'ativa',
    };

    const risco = calcularRisco(licencaBR, baseToday);
    expect(risco.situacaoEfetiva).toBe('vencida');
    expect(risco.cor).toBe('vermelho');
    expect(risco.grupo).toBe('critico');
  });

  it('licença vencida com peso médio ou baixo deve ser Irregular (laranja) e grupo critico', () => {
    const licencaMedio = {
      tipoLicenca: 'crmv', // peso medio
      dataVencimento: '2026-11-15',
    };

    const risco = calcularRisco(licencaMedio, baseToday);
    expect(risco.situacaoEfetiva).toBe('vencida');
    expect(risco.cor).toBe('laranja');
    expect(risco.corLabel).toBe('Irregular');
    expect(risco.grupo).toBe('critico');
    expect(risco.grupo).not.toBe('semRisco');

    const licencaBaixo = {
      tipoLicenca: 'potabilidade_agua', // peso baixo
      dataVencimento: '2026-11-15',
    };
    const riscoBaixo = calcularRisco(licencaBaixo, baseToday);
    expect(riscoBaixo.situacaoEfetiva).toBe('vencida');
    expect(riscoBaixo.cor).toBe('laranja');
    expect(riscoBaixo.grupo).toBe('critico');
    expect(riscoBaixo.grupo).not.toBe('semRisco');
  });

  it('licença a vencer (0 <= diffDias <= 30) deve ser Atenção (amarelo)', () => {
    const licencaAVencer = {
      tipoLicenca: 'alvara_sanitario',
      dataVencimento: '2026-12-05', // ~12 dias
    };

    const risco = calcularRisco(licencaAVencer, baseToday);
    expect(risco.situacaoEfetiva).toBe('a_vencer');
    expect(risco.cor).toBe('amarelo');
    expect(risco.grupo).toBe('atencao');
  });

  it('licença com renovação protocolada deve ser Atenção (amarelo)', () => {
    const licencaProtocolada = {
      tipoLicenca: 'alvara_sanitario',
      dataVencimento: '2026-11-10',
      situacao: 'renovacao_protocolada',
    };

    const risco = calcularRisco(licencaProtocolada, baseToday);
    expect(risco.situacaoEfetiva).toBe('renovacao_protocolada');
    expect(risco.cor).toBe('amarelo');
    expect(risco.grupo).toBe('atencao');
  });

  it('licença em dia (diffDias > 30) deve ser Sem Risco (verde)', () => {
    const licencaEmDia = {
      tipoLicenca: 'alvara_sanitario',
      dataVencimento: '2027-05-10',
    };

    const risco = calcularRisco(licencaEmDia, baseToday);
    expect(risco.situacaoEfetiva).toBe('em_dia');
    expect(risco.cor).toBe('verde');
    expect(risco.grupo).toBe('semRisco');
  });
});
