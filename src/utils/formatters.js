import { Colors, LICENCA_AREA_POR_TIPO, LicencaColors } from '../theme/colors';

/**
 * Catálogo único de documentos regulatórios.
 *
 * As 11 primeiras chaves são as originais do sistema e NÃO podem ser
 * alteradas/removidas (retrocompatibilidade de dados já cadastrados).
 * As demais cobrem saúde humana, alimentação, indústria/comércio/serviços,
 * transportes, agronegócio/pet e obrigações transversais (MTE, ambiental,
 * fiscal e conselhos profissionais).
 *
 * Base legal, órgão emissor, peso e presumido ficam em `licencaRisco.js`.
 */
export const TIPOS_LICENCA = [
  // --- Legados (mantidos exatamente como estavam) ---
  { key: 'alvara_funcionamento',  label: 'Alvará de Localização e Funcionamento',                        icon: 'store-check-outline' },
  { key: 'alvara_sanitario',      label: 'Licença ou Alvará Sanitário',                                  icon: 'medical-bag' },
  { key: 'crmv',                  label: 'Registro da Pessoa Jurídica no CRMV',                          icon: 'paw' },
  { key: 'termo_responsabilidade',label: 'Termo de Responsabilidade Técnica',                            icon: 'file-sign' },
  { key: 'licenca_ambiental',     label: 'Licença Ambiental (LP/LI/LO)',                                 icon: 'leaf' },
  { key: 'pgrss',                 label: 'Plano de Gerenciamento de Resíduos de Serviços de Saúde (PGRSS)', icon: 'recycle' },
  { key: 'contrato_rss',          label: 'Contrato de Coleta de RSS',                                    icon: 'truck-outline' },
  { key: 'bombeiros',             label: 'Certificado de Licença do Bombeiros',                          icon: 'fire-extinguisher' },
  { key: 'potabilidade_agua',     label: 'Controle de Potabilidade da Água e Limpeza de Reservatório',   icon: 'water-check-outline' },
  { key: 'desinsetizacao',        label: 'Certificado de Desinsetização e Desratização',                 icon: 'bug-outline' },
  { key: 'radioproteção',         label: 'Plano de Radioproteção',                                       icon: 'radioactive' },

  // --- Geral / transversal ---
  { key: 'habite_se',             label: 'Habite-se / Auto de Conclusão de Obra',                        icon: 'home-outline' },
  { key: 'uso_solo',              label: 'Certidão de Uso do Solo / Consulta Prévia de Localização',     icon: 'map-check-outline' },
  { key: 'inscricao_estadual',    label: 'Inscrição Estadual (IE)',                                      icon: 'bank-outline' },
  { key: 'cnd_federal',           label: 'Certidão Negativa de Débitos Federais',                        icon: 'certificate' },
  { key: 'cnd_estadual',          label: 'Certidão Negativa de Débitos Estaduais',                       icon: 'certificate' },
  { key: 'cnd_municipal',         label: 'Certidão Negativa de Débitos Municipais',                      icon: 'certificate' },
  { key: 'crf_fgts',              label: 'CRF — Certificado de Regularidade do FGTS',                    icon: 'certificate' },
  { key: 'cndt',                  label: 'CNDT — Certidão Negativa de Débitos Trabalhistas',             icon: 'certificate' },
  { key: 'junta_comercial',       label: 'Registro na Junta Comercial',                                  icon: 'file-sign' },
  { key: 'certidao_antecedentes_criminais', label: 'Certidão de Antecedentes Criminais',                 icon: 'badge-account-outline' },
  { key: 'iso_certificacao',      label: 'Certificação ISO 9001 / 14001 / 45001 (voluntária)',           icon: 'medal-outline' },
  { key: 'cdc_conformidade',      label: 'Adequação ao CDC — práticas comerciais',                       icon: 'scale-balance' },
  { key: 'esocial',               label: 'eSocial — eventos de saúde e segurança do trabalho',           icon: 'file-document-outline' },
  { key: 'cat',                   label: 'CAT — Comunicação de Acidente de Trabalho',                    icon: 'alert-circle-outline' },
  { key: 'ltcat',                 label: 'LTCAT — Laudo Técnico das Condições Ambientais do Trabalho',    icon: 'file-document-outline' },
  { key: 'ppp',                   label: 'PPP — Perfil Profissiográfico Previdenciário',                  icon: 'file-account-outline' },
  { key: 'laudo_insalubridade',   label: 'Laudo de Insalubridade e Periculosidade',                      icon: 'file-document-outline' },
  { key: 'pgr_nr1',               label: 'PGR / GRO — Programa de Gerenciamento de Riscos (NR-1)',        icon: 'clipboard-check-outline' },
  { key: 'pcmso_nr7',             label: 'PCMSO — Controle Médico de Saúde Ocupacional (NR-7)',          icon: 'stethoscope' },
  { key: 'cipa_nr5',              label: 'CIPA — Comissão Interna de Prevenção de Acidentes (NR-5)',      icon: 'account-group-outline' },
  { key: 'sesmt',                 label: 'SESMT — Serviço Especializado em SST (NR-4)',                  icon: 'account-group-outline' },
  { key: 'nr23',                  label: 'NR-23 — Proteção contra Incêndios e Plano de Emergência',       icon: 'fire-extinguisher' },
  { key: 'ctf_app',               label: 'CTF/APP — Cadastro Técnico Federal de Atividades Poluidoras',  icon: 'database-outline' },
  { key: 'tcfa',                  label: 'TCFA — Taxa de Controle e Fiscalização Ambiental',             icon: 'currency-usd' },
  { key: 'rapp',                  label: 'RAPP — Relatório Anual de Atividades Potencialmente Poluidoras', icon: 'file-chart-outline' },
  { key: 'pgrs',                  label: 'PGRS — Plano de Gerenciamento de Resíduos Sólidos',            icon: 'recycle' },
  { key: 'cnorp',                 label: 'CNORP — Cadastro Nacional de Operadores de Resíduos Perigosos', icon: 'database-outline' },
  { key: 'logistica_reversa',     label: 'Logística Reversa — comprovação anual',                        icon: 'recycle' },
  { key: 'outorga_hidrica',       label: 'Outorga de Direito de Uso de Recursos Hídricos',               icon: 'water-outline' },
  { key: 'lac_ambiental',         label: 'Licenciamento por Adesão e Compromisso (LAC)',                 icon: 'leaf' },
  { key: 'tratamento_termico_residuos', label: 'Licença para Tratamento Térmico de Resíduos',            icon: 'leaf' },

  // --- Saúde humana ---
  { key: 'cnes',                  label: 'CNES — Cadastro Nacional de Estabelecimentos de Saúde',        icon: 'hospital-building' },
  { key: 'responsavel_tecnico_visa', label: 'Responsável Técnico perante a Vigilância Sanitária',        icon: 'account-check-outline' },
  { key: 'registro_pj_crm',       label: 'Registro da Pessoa Jurídica no CRM',                           icon: 'stethoscope' },
  { key: 'registro_pj_cro',       label: 'Registro da Pessoa Jurídica no CRO',                           icon: 'tooth-outline' },
  { key: 'registro_pj_crf',       label: 'Registro da Pessoa Jurídica no CRF',                           icon: 'pill' },
  { key: 'registro_pj_crefito',   label: 'Registro da Pessoa Jurídica no CREFITO',                       icon: 'human-male-board' },
  { key: 'registro_pj_crbio',     label: 'Registro da Pessoa Jurídica no CRBio/CRBM',                    icon: 'flask-concentration' },
  { key: 'afe_anvisa',            label: 'AFE / AE — Autorização de Funcionamento ANVISA',               icon: 'shield-check' },
  { key: 'cbpf_anvisa',           label: 'CBPF — Certificado de Boas Práticas de Fabricação',            icon: 'factory' },
  { key: 'cbpda_anvisa',          label: 'CBPDA — Boas Práticas de Distribuição e Armazenagem',           icon: 'warehouse-outline' },
  { key: 'ccih',                  label: 'CCIH — Comissão de Controle de Infecção Hospitalar',           icon: 'shield-check' },
  { key: 'nsp',                   label: 'NSP — Núcleo de Segurança do Paciente',                        icon: 'shield-check' },
  { key: 'sngpc',                 label: 'SNGPC — Sistema Nacional de Gerenciamento de Produtos Controlados', icon: 'pill' },
  { key: 'portaria_344',          label: 'Portaria SVS/MS nº 344/1998 — substâncias controladas',        icon: 'pill' },
  { key: 'livro_registro_especifico', label: 'Livro de Registro Específico de Controlados',              icon: 'book-outline' },
  { key: 'livro_ocorrencias',     label: 'Livro de Ocorrências do Serviço de Saúde',                     icon: 'book-outline' },
  { key: 'prontuario',            label: 'Prontuário do Paciente — guarda e sigilo',                     icon: 'file-account-outline' },
  { key: 'telemedicina',          label: 'Telemedicina / Telessaúde — habilitação e consentimento',      icon: 'video-outline' },
  { key: 'radiodiagnostico',      label: 'Licença de Radiodiagnóstico e Proteção Radiológica',           icon: 'radioactive' },
  { key: 'cnen_fontes',           label: 'CNEN — Autorização para Uso de Fontes Radioativas',            icon: 'radioactive' },
  { key: 'pgq_laboratorio',       label: 'PGQ — Programa de Garantia da Qualidade (Laboratório Clínico)', icon: 'flask-concentration' },
  { key: 'alvara_eac_laboratorio', label: 'Alvará Sanitário com EAC — Análises Clínicas',                icon: 'flask-concentration' },
  { key: 'estetica_anvisa',       label: 'Boas Práticas em Estética / Biomedicina',                      icon: 'sparkles-outline' },
  { key: 'registro_produto_anvisa', label: 'Registro de Produto na ANVISA',                             icon: 'pill' },
  { key: 'nr32',                  label: 'NR-32 — Segurança em Serviços de Saúde',                       icon: 'shield-check' },

  // --- Alimentação e bebidas ---
  { key: 'manual_bpf_pops',       label: 'Manual de Boas Práticas e POPs',                               icon: 'book-outline' },
  { key: 'bpf',                   label: 'BPF — Boas Práticas de Fabricação (indústria)',                icon: 'factory' },
  { key: 'appcc',                 label: 'APPCC / HACCP — Análise de Perigos e Pontos Críticos',          icon: 'clipboard-check-outline' },
  { key: 'registro_sif_sie_sim',  label: 'Registro do Estabelecimento no SIF / SIE / SIM',               icon: 'certificate' },
  { key: 'csi',                   label: 'CSI — Certificado Sanitário Internacional',                    icon: 'certificate' },
  { key: 'rotulagem_alergenos',   label: 'Rotulagem e Declaração de Alérgenos',                          icon: 'label-outline' },
  { key: 'notificacao_dta',       label: 'Notificação de DTA e Surtos Alimentares',                      icon: 'alert-circle-outline' },
  { key: 'exames_manipulador',    label: 'Exames de Saúde do Manipulador de Alimentos',                  icon: 'stethoscope' },
  { key: 'limpeza_reservatorio',  label: 'Limpeza e Desinfecção de Reservatório de Água',                icon: 'water-check-outline' },
  { key: 'rt_nutricionista',      label: 'Responsável Técnico Nutricionista (UAN)',                     icon: 'account-check-outline' },
  { key: 'coleta_oleo',           label: 'Coleta de Óleo de Fritura Usado — MTR',                        icon: 'oil' },
  { key: 'licenca_bebida_mapa',   label: 'Registro de Bebida no MAPA',                                   icon: 'glass-mug-variant' },

  // --- Indústria, comércio e serviços ---
  { key: 'nr12',                  label: 'NR-12 — Segurança de Máquinas e Equipamentos',                  icon: 'cog-outline' },
  { key: 'nr13',                  label: 'NR-13 — Caldeiras, Vasos de Pressão e Tubulações',              icon: 'cog-outline' },
  { key: 'nr20',                  label: 'NR-20 — Inflamáveis e Combustíveis',                            icon: 'fire-extinguisher' },
  { key: 'nr33_nr35',             label: 'NR-33 / NR-35 — Espaços Confinados e Trabalho em Altura',       icon: 'account-hard-hat' },
  { key: 'anp_revenda',           label: 'Autorização ANP para Revenda de Combustíveis',                  icon: 'gas-station' },
  { key: 'crea_art',              label: 'Registro no CREA e ART por Obra/Serviço',                      icon: 'engine-outline' },
  { key: 'pf_clf',                label: 'CLF — Polícia Federal para Produtos Químicos Controlados',      icon: 'shield-check' },
  { key: 'exercito_cr',           label: 'CR/TR — Exército para Produtos Controlados',                   icon: 'shield-check' },

  // --- Transportes ---
  { key: 'rntrc',                 label: 'RNTRC — Registro Nacional de Transportadores Rodoviários de Cargas', icon: 'truck-outline' },
  { key: 'antt_perigosos',        label: 'ANTT — Autorização para Transporte de Produtos Perigosos',     icon: 'truck-outline' },
  { key: 'seguros_carga',         label: 'Seguros RCTR-C, RC-DC e RC-V',                                 icon: 'shield-check' },
  { key: 'dte_ciot',              label: 'DT-e, CIOT e MDF-e — documentos de transporte',                icon: 'file-document-outline' },
  { key: 'aet',                   label: 'AET — Autorização Especial de Trânsito',                       icon: 'road-variant' },

  // --- Agronegócio / Pet / Agropecuária ---
  { key: 'car',                   label: 'CAR — Cadastro Ambiental Rural',                               icon: 'map-outline' },
  { key: 'gta',                   label: 'GTA — Guia de Trânsito Animal',                                icon: 'file-document-outline' },
  { key: 'registro_produto_veterinario', label: 'Registro de Produto Veterinário no MAPA',               icon: 'pill' },
  { key: 'licenca_estabelecimento_veterinario', label: 'Licença de Estabelecimento de Produtos Veterinários', icon: 'medical-bag' },
  { key: 'vacinacao_antirrabica', label: 'Vacinação Antirrábica Obrigatória',                           icon: 'needle' },
  { key: 'controle_zoonoses',     label: 'Controle de Zoonoses / Notificação Compulsória',               icon: 'bug-outline' },
  { key: 'livro_registro_medicamentos', label: 'Livro de Registro de Medicamentos Veterinários',         icon: 'book-outline' },
  { key: 'registro_inseminacao_mapa', label: 'Registro MAPA de Sêmen e Embriões',                        icon: 'dna' },
  { key: 'licenca_importacao_exportacao', label: 'Licença de Importação / Exportação',                   icon: 'file-document-outline' },
  { key: 'receituario_agronomico', label: 'Receituário Agronômico',                                      icon: 'file-sign' },
  { key: 'registro_agrotoxico_empresa', label: 'Registro de Agrotóxico e da Empresa (MAPA/IBAMA/ANVISA)', icon: 'spray-bottle' },
  { key: 'registro_ibama_fauna',   label: 'Autorização IBAMA para Fauna Silvestre',                       icon: 'leaf' },
  { key: 'registro_estabelecimento_racao', label: 'Registro de Estabelecimento de Alimentação Animal',    icon: 'warehouse-outline' },
  { key: 'transporte_animais_vivos', label: 'Adequação de Veículo para Transporte de Animais Vivos',      icon: 'truck-outline' },
  { key: 'supressao_vegetacao',   label: 'Autorização de Supressão de Vegetação',                        icon: 'tree-outline' },
];

export function getTipoLicencaConfig(key) {
  const found = TIPOS_LICENCA.find((t) => t.key === key);
  if (!found) {
    return {
      key,
      label: key || 'Desconhecido',
      icon: 'file-document-outline',
      area: 'geral',
      color: Colors.primary,
      bg: Colors.infoBg,
    };
  }
  const area = LICENCA_AREA_POR_TIPO[key] ?? 'geral';
  const palette = LicencaColors[key] ?? { color: Colors.primary, bg: Colors.infoBg };
  return { ...found, area, color: palette.color, bg: palette.bg };
}

// ---------------------------------------------------------------------------
// Área da licença (filtro do cadastro) e documentos comuns
// ---------------------------------------------------------------------------

/** 'geral' e 'todas' são considerados documentos comuns a qualquer área. */
export const AREA_LICENCA_COMUM = 'geral';

export const AREAS_LICENCA = [
  { key: 'todas', label: 'Todas as áreas' },
  { key: 'geral', label: 'Comuns / Gerais' },
  { key: 'saude', label: 'Saúde Humana' },
  { key: 'alimentacao', label: 'Alimentação e Bebidas' },
  { key: 'industria', label: 'Indústria, Comércio e Serviços' },
  { key: 'transporte', label: 'Transportes e Logística' },
  { key: 'agro', label: 'Agronegócio / Pet' },
  { key: 'veterinaria', label: 'Veterinária' },
  { key: 'sanitaria', label: 'Sanitária Geral' },
];

export function getAreaLicencaConfig(area) {
  return AREAS_LICENCA.find((a) => a.key === area) ?? AREAS_LICENCA[0];
}

/**
 * Lista de licenças visíveis para uma área.
 * - `todas` → catálogo completo;
 * - qualquer outra área → documentos daquela área + os comuns (`geral`/`todas`).
 */
export function filtrarLicencasPorArea(area, tipos = TIPOS_LICENCA) {
  const lista = Array.isArray(tipos) ? tipos : TIPOS_LICENCA;
  const configs = lista.map((t) => getTipoLicencaConfig(t.key));
  if (!area || area === 'todas') return configs;
  return configs.filter(
    (cfg) =>
      cfg.area === area ||
      cfg.area === AREA_LICENCA_COMUM ||
      cfg.area === 'todas'
  );
}

/** Primeira licença válida de uma área — usada ao trocar de área no formulário. */
export function getPrimeiraLicencaDaArea(area) {
  return filtrarLicencasPorArea(area)[0]?.key ?? TIPOS_LICENCA[0].key;
}

// ---------------------------------------------------------------------------
// Tipos de estabelecimento e recomendação de documentos por área
// ---------------------------------------------------------------------------

export const AREAS_ESTABELECIMENTO = {
  veterinaria:   { label: 'Veterinária / Pet' },
  sanitaria:     { label: 'Sanitária Geral' },
  saude_humana:  { label: 'Saúde Humana' },
  alimentacao:   { label: 'Alimentação e Bebidas' },
  industria:     { label: 'Indústria e Serviços' },
  transporte:    { label: 'Transportes e Logística' },
  agro:          { label: 'Agronegócio / Agropecuária' },
};

/** Catálogo de tipos aceitos no cadastro (mesmos literais do schema Convex). */
export const TIPOS_ESTABELECIMENTO = [
  // Legados
  { key: 'veterinaria',         label: 'Veterinária / Pet',              area: 'veterinaria' },
  { key: 'sanitaria',           label: 'Sanitária Geral',                area: 'sanitaria' },

  // Saúde humana
  { key: 'clinica_medica',      label: 'Clínica Médica / Consultório',   area: 'saude_humana' },
  { key: 'clinica_odontologica',label: 'Clínica Odontológica',           area: 'saude_humana' },
  { key: 'estetica_biomedicina',label: 'Estética / Biomedicina',         area: 'saude_humana' },
  { key: 'laboratorio',         label: 'Laboratório de Análises Clínicas', area: 'saude_humana' },
  { key: 'farmacia',            label: 'Farmácia / Drogaria',            area: 'saude_humana' },
  { key: 'fisioterapia',        label: 'Fisioterapia / Reabilitação',    area: 'saude_humana' },

  // Alimentação e bebidas
  { key: 'restaurante',         label: 'Restaurante / Bar / Cafeteria',  area: 'alimentacao' },
  { key: 'padaria',             label: 'Padaria / Confeitaria',          area: 'alimentacao' },
  { key: 'acougue',             label: 'Açougue / Frigorífico',          area: 'alimentacao' },
  { key: 'supermercado',        label: 'Supermercado / Mercearia',       area: 'alimentacao' },
  { key: 'industria_alimentos', label: 'Indústria de Alimentos e Bebidas', area: 'alimentacao' },

  // Indústria, comércio e serviços
  { key: 'oficina',             label: 'Oficina Mecânica',               area: 'industria' },
  { key: 'transportadora',      label: 'Transportadora / Logística',     area: 'transporte' },
  { key: 'industria',           label: 'Indústria em Geral',             area: 'industria' },
  { key: 'comercio_servicos',   label: 'Comércio e Serviços Gerais',     area: 'industria' },
  { key: 'posto_combustiveis',  label: 'Posto de Combustíveis',          area: 'industria' },

  // Agronegócio / Pet
  { key: 'agropecuaria',        label: 'Agropecuária / Fazenda',         area: 'agro' },
  { key: 'agroindustria',       label: 'Agroindústria',                  area: 'agro' },
  { key: 'pet_shop',            label: 'Pet Shop / Banho e Tosa / Hotel Pet', area: 'agro' },
];

export const AREA_POR_TIPO_ESTABELECIMENTO = Object.fromEntries(
  TIPOS_ESTABELECIMENTO.map((t) => [t.key, t.area])
);

/** Documentos exigidos de forma ampla, independentemente do ramo. */
const LICENCAS_GERAIS = [
  'alvara_funcionamento',
  'bombeiros',
  'pgr_nr1',
  'pcmso_nr7',
  'cipa_nr5',
  'nr23',
  'cnd_federal',
  'cndt',
];

/** Documentos típicos de cada macroárea. */
const LICENCAS_POR_AREA = {
  veterinaria: [
    'alvara_sanitario', 'crmv', 'termo_responsabilidade', 'pgrss',
    'contrato_rss', 'desinsetizacao', 'potabilidade_agua', 'licenca_ambiental',
    'vacinacao_antirrabica', 'controle_zoonoses',
  ],
  sanitaria: [
    'alvara_sanitario', 'pgrss', 'contrato_rss', 'desinsetizacao',
    'potabilidade_agua', 'licenca_ambiental',
  ],
  saude_humana: [
    'alvara_sanitario', 'responsavel_tecnico_visa', 'cnes', 'pgrss',
    'contrato_rss', 'desinsetizacao', 'potabilidade_agua', 'nr32',
    'prontuario', 'nsp', 'radioproteção',
  ],
  alimentacao: [
    'alvara_sanitario', 'licenca_ambiental', 'pgrs', 'manual_bpf_pops',
    'potabilidade_agua', 'limpeza_reservatorio', 'desinsetizacao',
    'exames_manipulador', 'notificacao_dta',
  ],
  industria: [
    'licenca_ambiental', 'ctf_app', 'pgrs', 'outorga_hidrica',
    'nr12', 'nr13', 'nr20', 'nr33_nr35', 'crea_art', 'tcfa', 'rapp',
  ],
  transporte: [
    'rntrc', 'antt_perigosos', 'seguros_carga', 'dte_ciot',
    'licenca_ambiental', 'nr12', 'nr20', 'aet',
  ],
  agro: [
    'licenca_ambiental', 'car', 'ctf_app', 'outorga_hidrica', 'gta',
    'pgrs', 'supressao_vegetacao', 'controle_zoonoses',
  ],
};

/** Documentos específicos por tipo de estabelecimento. */
const LICENCAS_POR_TIPO = {
  clinica_medica: ['registro_pj_crm', 'telemedicina', 'prontuario'],
  clinica_odontologica: ['registro_pj_cro', 'radiodiagnostico', 'prontuario'],
  estetica_biomedicina: ['registro_pj_crbio', 'estetica_anvisa'],
  laboratorio: ['registro_pj_crbio', 'alvara_eac_laboratorio', 'pgq_laboratorio', 'cbpda_anvisa'],
  farmacia: [
    'registro_pj_crf', 'afe_anvisa', 'sngpc', 'portaria_344',
    'livro_registro_especifico', 'cbpda_anvisa',
  ],
  fisioterapia: ['registro_pj_crefito'],

  restaurante: ['manual_bpf_pops', 'exames_manipulador', 'coleta_oleo'],
  padaria: ['manual_bpf_pops', 'exames_manipulador'],
  acougue: ['registro_sif_sie_sim', 'appcc', 'manual_bpf_pops'],
  supermercado: ['manual_bpf_pops', 'registro_sif_sie_sim', 'rotulagem_alergenos'],
  industria_alimentos: [
    'bpf', 'appcc', 'registro_sif_sie_sim', 'registro_produto_anvisa',
    'rotulagem_alergenos', 'csi', 'licenca_bebida_mapa',
  ],

  oficina: ['nr12', 'nr20', 'ctf_app', 'pgrs'],
  industria: ['bpf', 'iso_certificacao', 'logistica_reversa'],
  comercio_servicos: ['cdc_conformidade'],
  posto_combustiveis: ['anp_revenda', 'nr20', 'nr13', 'pf_clf', 'ctf_app'],

  agropecuaria: [
    'car', 'gta', 'registro_agrotoxico_empresa', 'receituario_agronomico',
    'vacinacao_antirrabica',
  ],
  agroindustria: [
    'registro_sif_sie_sim', 'appcc', 'outorga_hidrica',
    'tratamento_termico_residuos', 'registro_estabelecimento_racao',
  ],
  pet_shop: [
    'crmv', 'termo_responsabilidade', 'vacinacao_antirrabica',
    'controle_zoonoses', 'desinsetizacao', 'registro_estabelecimento_racao',
  ],
};

export function getAreaDoTipoEstabelecimento(tipo) {
  return AREA_POR_TIPO_ESTABELECIMENTO[tipo] ?? 'geral';
}

/** Chaves dos documentos recomendados para um tipo de estabelecimento. */
export function getLicencasRecomendadas(tipo) {
  const area = getAreaDoTipoEstabelecimento(tipo);
  const chaves = [
    ...LICENCAS_GERAIS,
    ...(LICENCAS_POR_AREA[area] ?? []),
    ...(LICENCAS_POR_TIPO[tipo] ?? []),
  ];
  return [...new Set(chaves)];
}

/** Configuração completa (label, ícone, cor e área) dos documentos recomendados. */
export function getLicencasRecomendadasConfig(tipo) {
  return getLicencasRecomendadas(tipo).map((key) => getTipoLicencaConfig(key));
}

export function isLicencaRecomendada(tipo, tipoLicenca) {
  return getLicencasRecomendadas(tipo).includes(tipoLicenca);
}

/** Reordena uma lista de chaves colocando as recomendadas primeiro. */
export function ordenarLicencasPorArea(chaves, tipo) {
  const recomendadas = new Set(getLicencasRecomendadas(tipo));
  const lista = Array.isArray(chaves) ? chaves : [];
  return [
    ...lista.filter((key) => recomendadas.has(key)),
    ...lista.filter((key) => !recomendadas.has(key)),
  ];
}

export function getRotuloTipoEstabelecimento(tipo) {
  return TIPOS_ESTABELECIMENTO.find((t) => t.key === tipo)?.label ?? tipo ?? '';
}

export function parseDateSafe(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return null;
  const trimmed = dateStr.trim();
  if (!trimmed) return null;

  // Formato brasileiro DD/MM/YYYY ou D/M/YYYY
  const brMatch = trimmed.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (brMatch) {
    const day = parseInt(brMatch[1], 10);
    const month = parseInt(brMatch[2], 10) - 1;
    const year = parseInt(brMatch[3], 10);
    const date = new Date(year, month, day, 23, 59, 59, 999);
    if (!isNaN(date.getTime()) && date.getMonth() === month && date.getDate() === day) {
      return date;
    }
    return null;
  }

  // Formato ISO YYYY-MM-DD
  const isoMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) {
    const year = parseInt(isoMatch[1], 10);
    const month = parseInt(isoMatch[2], 10) - 1;
    const day = parseInt(isoMatch[3], 10);
    const date = new Date(year, month, day, 23, 59, 59, 999);
    if (!isNaN(date.getTime()) && date.getMonth() === month && date.getDate() === day) {
      return date;
    }
  }

  // Fallback para outros formatos aceitos por Date parse
  const parsed = new Date(trimmed);
  if (!isNaN(parsed.getTime())) {
    parsed.setHours(23, 59, 59, 999);
    return parsed;
  }

  return null;
}

export function formatDate(dateStr) {
  if (!dateStr) return '';
  const parsed = parseDateSafe(dateStr);
  if (!parsed) return dateStr;
  const day = String(parsed.getDate()).padStart(2, '0');
  const month = String(parsed.getMonth() + 1).padStart(2, '0');
  const year = parsed.getFullYear();
  return `${day}/${month}/${year}`;
}

export function formatCNPJ(cnpj) {
  if (!cnpj) return '';
  const digits = cnpj.replace(/\D/g, '').slice(0, 14);
  if (digits.length <= 2) return digits;
  if (digits.length <= 5) return `${digits.slice(0, 2)}.${digits.slice(2)}`;
  if (digits.length <= 8) return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5)}`;
  if (digits.length <= 12) return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8)}`;
  return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8, 12)}-${digits.slice(12)}`;
}

export function unmaskCNPJ(value) {
  if (!value) return '';
  return value.replace(/\D/g, '').slice(0, 14);
}

export function validarCNPJ(cnpj) {
  const digits = unmaskCNPJ(cnpj);
  if (digits.length !== 14) return false;
  if (/^(\d)\1{13}$/.test(digits)) return false;

  const weights1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const weights2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += parseInt(digits[i], 10) * weights1[i];
  }
  let remainder = sum % 11;
  const digit1 = remainder < 2 ? 0 : 11 - remainder;
  if (parseInt(digits[12], 10) !== digit1) return false;

  sum = 0;
  for (let i = 0; i < 13; i++) {
    sum += parseInt(digits[i], 10) * weights2[i];
  }
  remainder = sum % 11;
  const digit2 = remainder < 2 ? 0 : 11 - remainder;
  return parseInt(digits[13], 10) === digit2;
}

export function maskTelefone(value) {
  if (!value) return '';
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits.length > 0 ? `(${digits}` : '';
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function unmaskTelefone(value) {
  if (!value) return '';
  return value.replace(/\D/g, '').slice(0, 11);
}

export function getDaysUntilExpiry(dateStr, baseDate) {
  if (!dateStr) return null;
  const expiry = parseDateSafe(dateStr);
  if (!expiry) return null;

  const today = baseDate ? new Date(baseDate) : new Date();
  today.setHours(0, 0, 0, 0);

  // Calcula a diferença em dias corridos
  // Como expiry está em 23:59:59.999 do dia de vencimento,
  // se hoje for o mesmo dia, diff > 0 (resta o dia de hoje, diff em dias inteiros arredondado para baixo)
  // Se expiry for menor que hoje (00:00:00), diff < 0 indicando vencido.
  const diffTime = expiry.getTime() - today.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

export function isExpiringSoon(dateStr) {
  const days = getDaysUntilExpiry(dateStr);
  return days !== null && days <= 30 && days >= 0;
}

export function getStatusConfig(status) {
  const configs = {
    ativa: { label: 'Ativa', color: Colors.success, bg: Colors.successBg },
    pendente: { label: 'Pendente', color: Colors.warning, bg: Colors.warningBg },
    vencida: { label: 'Vencida', color: Colors.error, bg: Colors.errorBg },
    suspensa: { label: 'Suspensa', color: Colors.textSecondary, bg: '#EEEEEE' },
  };
  return configs[status] || configs.pendente;
}

const TIPO_CONFIG = {
  // Legados
  veterinaria: { label: 'Veterinária', color: Colors.veterinaria, bg: Colors.veterinariaBg },
  sanitaria: { label: 'Sanitária', color: Colors.sanitaria, bg: Colors.sanitariaBg },

  // Saúde humana
  clinica_medica: { label: 'Clínica Médica', color: Colors.clinicaMedica, bg: Colors.clinicaMedicaBg },
  clinica_odontologica: { label: 'Odontológica', color: Colors.clinicaOdontologica, bg: Colors.clinicaOdontologicaBg },
  estetica_biomedicina: { label: 'Estética / Biomedicina', color: Colors.esteticaBiomedicina, bg: Colors.esteticaBiomedicinaBg },
  laboratorio: { label: 'Laboratório', color: Colors.laboratorio, bg: Colors.laboratorioBg },
  farmacia: { label: 'Farmácia / Drogaria', color: Colors.farmacia, bg: Colors.farmaciaBg },
  fisioterapia: { label: 'Fisioterapia', color: Colors.fisioterapia, bg: Colors.fisioterapiaBg },

  // Alimentação e bebidas
  restaurante: { label: 'Restaurante', color: Colors.restaurante, bg: Colors.restauranteBg },
  padaria: { label: 'Padaria', color: Colors.padaria, bg: Colors.padariaBg },
  acougue: { label: 'Açougue', color: Colors.acougue, bg: Colors.acougueBg },
  supermercado: { label: 'Supermercado', color: Colors.supermercado, bg: Colors.supermercadoBg },
  industria_alimentos: { label: 'Indústria de Alimentos', color: Colors.industriaAlimentos, bg: Colors.industriaAlimentosBg },

  // Indústria, comércio e serviços
  oficina: { label: 'Oficina', color: Colors.oficina, bg: Colors.oficinaBg },
  transportadora: { label: 'Transportadora', color: Colors.transportadora, bg: Colors.transportadoraBg },
  industria: { label: 'Indústria', color: Colors.industria, bg: Colors.industriaBg },
  comercio_servicos: { label: 'Comércio / Serviços', color: Colors.comercioServicos, bg: Colors.comercioServicosBg },
  posto_combustiveis: { label: 'Posto de Combustíveis', color: Colors.postoCombustiveis, bg: Colors.postoCombustiveisBg },

  // Agronegócio / Pet
  agropecuaria: { label: 'Agropecuária', color: Colors.agropecuaria, bg: Colors.agropecuariaBg },
  agroindustria: { label: 'Agroindústria', color: Colors.agroindustria, bg: Colors.agroindustriaBg },
  pet_shop: { label: 'Pet Shop', color: Colors.petShop, bg: Colors.petShopBg },
};

export function getTipoConfig(tipo) {
  return TIPO_CONFIG[tipo] || TIPO_CONFIG.veterinaria;
}

export function getResultadoConfig(resultado) {
  const configs = {
    aprovado: { label: 'Aprovado', color: Colors.success, icon: 'check-circle' },
    reprovado: { label: 'Reprovado', color: Colors.error, icon: 'close-circle' },
    pendente: { label: 'Pendente', color: Colors.warning, icon: 'clock-outline' },
  };
  return configs[resultado] || configs.pendente;
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

export function generateCodigo(current) {
  return `L${String(current).padStart(3, '0')}`;
}
