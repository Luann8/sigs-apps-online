import { describe, it, expect } from 'vitest';
import {
  formatCNPJ,
  unmaskCNPJ,
  validarCNPJ,
  maskTelefone,
  unmaskTelefone,
  formatDate,
  getDaysUntilExpiry,
  isExpiringSoon,
  getStatusConfig,
  getTipoConfig,
  getTipoLicencaConfig,
  generateCodigo,
  TIPOS_LICENCA,
  AREAS_LICENCA,
  filtrarLicencasPorArea,
  getPrimeiraLicencaDaArea,
  getLicencasRecomendadas,
  isLicencaRecomendada,
  getAreaDoTipoEstabelecimento,
} from './formatters';
import { LICENCA_AREA_POR_TIPO, LicencaColors } from '../theme/colors';

describe('Formatters Utils', () => {
  it('formatCNPJ should format valid 14-digit CNPJ correctly', () => {
    expect(formatCNPJ('12345678000195')).toBe('12.345.678/0001-95');
    expect(formatCNPJ('12.345.678/0001-95')).toBe('12.345.678/0001-95');
    expect(formatCNPJ('')).toBe('');
  });

  it('unmaskCNPJ and validarCNPJ should work properly', () => {
    expect(unmaskCNPJ('12.345.678/0001-95')).toBe('12345678000195');
    expect(validarCNPJ('11.111.111/1111-11')).toBe(false);
    expect(validarCNPJ('')).toBe(false);
  });

  it('maskTelefone and unmaskTelefone should format phones correctly', () => {
    expect(maskTelefone('11987654321')).toBe('(11) 98765-4321');
    expect(maskTelefone('1133334444')).toBe('(11) 3333-4444');
    expect(unmaskTelefone('(11) 98765-4321')).toBe('11987654321');
    expect(maskTelefone('')).toBe('');
  });

  it('formatDate should format ISO date strings to pt-BR format', () => {
    expect(formatDate('2026-08-23')).toBe('23/08/2026');
    expect(formatDate('')).toBe('');
  });

  it('getDaysUntilExpiry and isExpiringSoon should calculate properly', () => {
    const today = new Date();
    const futureDate = new Date(today.getTime() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const days = getDaysUntilExpiry(futureDate);
    expect(days).toBeGreaterThanOrEqual(9);
    expect(days).toBeLessThanOrEqual(11);
    expect(isExpiringSoon(futureDate)).toBe(true);
  });

  it('getTipoLicencaConfig should return proper label and icon', () => {
    const config = getTipoLicencaConfig('alvara_sanitario');
    expect(config.label).toBe('Licença ou Alvará Sanitário');
    expect(config.icon).toBeDefined();

    const fallback = getTipoLicencaConfig('tipo_desconhecido');
    expect(fallback.label).toBe('tipo_desconhecido');
  });

  it('getStatusConfig and getTipoConfig should return color configurations', () => {
    expect(getStatusConfig('ativa').label).toBe('Ativa');
    expect(getTipoConfig('sanitaria').label).toBe('Sanitária');
  });

  it('generateCodigo should pad numbers to 3 digits with L prefix', () => {
    expect(generateCodigo(1)).toBe('L001');
    expect(generateCodigo(25)).toBe('L025');
  });
});

describe('Catálogo regulatório ampliado', () => {
  it('não deve haver chaves duplicadas em TIPOS_LICENCA', () => {
    const chaves = TIPOS_LICENCA.map((t) => t.key);
    expect(new Set(chaves).size).toBe(chaves.length);
  });

  it('todo tipo de licença possui área e cor definidas sem chaves órfãs', () => {
    const chaves = TIPOS_LICENCA.map((t) => t.key);
    chaves.forEach((key) => {
      expect(LICENCA_AREA_POR_TIPO[key], `área ausente para ${key}`).toBeTruthy();
      expect(LicencaColors[key], `cor ausente para ${key}`).toBeTruthy();
    });
    Object.keys(LICENCA_AREA_POR_TIPO).forEach((key) => {
      expect(chaves, `chave órfã em colors.js: ${key}`).toContain(key);
    });
  });

  it('deve manter as chaves legadas e incluir as novas áreas', () => {
    const chaves = TIPOS_LICENCA.map((t) => t.key);
    [
      'alvara_funcionamento', 'alvara_sanitario', 'crmv', 'termo_responsabilidade',
      'licenca_ambiental', 'pgrss', 'contrato_rss', 'bombeiros', 'potabilidade_agua',
      'desinsetizacao', 'radioproteção',
    ].forEach((key) => expect(chaves).toContain(key));

    [
      'registro_pj_crm', 'registro_pj_cro', 'registro_pj_crf', 'registro_pj_crefito',
      'sngpc', 'appcc', 'registro_sif_sie_sim', 'rntrc', 'car', 'gta', 'ctf_app',
      'pgr_nr1', 'nr12', 'cnd_federal',
    ].forEach((key) => expect(chaves).toContain(key));
  });

  it('getTipoConfig deve reconhecer todos os novos tipos de estabelecimento', () => {
    ['farmacia', 'restaurante', 'oficina', 'transportadora', 'agropecuaria', 'pet_shop']
      .forEach((tipo) => {
        expect(getTipoConfig(tipo).label).toBeTruthy();
        expect(getTipoConfig(tipo).color).toBeTruthy();
      });
    expect(getTipoConfig('sanitaria').label).toBe('Sanitária');
    expect(getTipoConfig('veterinaria').label).toBe('Veterinária');
  });
});

describe('Filtro por área da licença', () => {
  it('a opção todas exibe o catálogo completo', () => {
    expect(filtrarLicencasPorArea('todas')).toHaveLength(TIPOS_LICENCA.length);
    expect(AREAS_LICENCA[0].key).toBe('todas');
  });

  it('uma área específica exibe seus documentos e os comuns', () => {
    const chaves = filtrarLicencasPorArea('saude').map((t) => t.key);
    expect(chaves).toContain('registro_pj_crm');
    expect(chaves).toContain('sngpc');
    expect(chaves).toContain('alvara_funcionamento'); // comum
    expect(chaves).toContain('pgr_nr1'); // comum
    expect(chaves).not.toContain('rntrc');
  });

  it('a primeira licença da área sempre pertence à lista filtrada', () => {
    const area = 'alimentacao';
    const chaves = filtrarLicencasPorArea(area).map((t) => t.key);
    expect(chaves).toContain(getPrimeiraLicencaDaArea(area));
  });
});

describe('Recomendação por tipo de estabelecimento', () => {
  it('mapeia o tipo para a macroárea correta', () => {
    expect(getAreaDoTipoEstabelecimento('farmacia')).toBe('saude_humana');
    expect(getAreaDoTipoEstabelecimento('restaurante')).toBe('alimentacao');
    expect(getAreaDoTipoEstabelecimento('transportadora')).toBe('transporte');
    expect(getAreaDoTipoEstabelecimento('pet_shop')).toBe('agro');
    expect(getAreaDoTipoEstabelecimento('desconhecido')).toBe('geral');
  });

  it('recommenda documentos específicos e comuns sem duplicatas', () => {
    const recomendadas = getLicencasRecomendadas('farmacia');
    expect(recomendadas).toContain('registro_pj_crf');
    expect(recomendadas).toContain('sngpc');
    expect(recomendadas).toContain('alvara_funcionamento');
    expect(new Set(recomendadas).size).toBe(recomendadas.length);
    expect(isLicencaRecomendada('farmacia', 'sngpc')).toBe(true);
    expect(isLicencaRecomendada('farmacia', 'gta')).toBe(false);
  });

  it('mantém recomendações legadas para veterinária e sanitária', () => {
    expect(getLicencasRecomendadas('veterinaria')).toContain('crmv');
    expect(getLicencasRecomendadas('veterinaria')).toContain('termo_responsabilidade');
    expect(getLicencasRecomendadas('sanitaria')).toContain('alvara_sanitario');
  });
});
