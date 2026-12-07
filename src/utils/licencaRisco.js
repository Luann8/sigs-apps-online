/**
 * licencaRisco.js
 *
 * Módulo central do sistema de risco real.
 * Cruza dois eixos independentes:
 *   1. Situação do documento (estado do ciclo de vida)
 *   2. Peso do tipo de documento (consequência legal, imutável)
 *
 * A cor final NÃO vem só da data de vencimento —
 * vem do cruzamento dos dois eixos.
 */

import { parseDateSafe, getDaysUntilExpiry } from './formatters';

// ---------------------------------------------------------------------------
// Eixo 1 — Peso por tipo de documento (lista fixa, imutável)
// ---------------------------------------------------------------------------
// Campos:
//   peso      : 'alto' | 'medio' | 'baixo'
//   lei       : string — fundamento legal
//   presumido : true quando o artigo exato ainda não foi localizado
//               (o sistema exibe um aviso de "classificação presumida")
// ---------------------------------------------------------------------------
export const PESOS_LICENCA = {
  // -------------------------------------------------------------------------
  // Legados — peso, lei e presumido inalterados; metadados adicionados
  // -------------------------------------------------------------------------
  alvara_sanitario: {
    peso: 'alto',
    lei: 'Res. SES/RJ nº 1.822/2019, art. 1º',
    presumido: false,
    orgao: 'VISA Municipal / Estadual (ANVISA)',
    periodicidade: 'Anual (varia por município)',
  },
  alvara_funcionamento: {
    peso: 'alto',
    lei: 'LC Municipal nº 36/1997 — cassação por reincidência',
    presumido: false,
    orgao: 'Prefeitura Municipal',
    periodicidade: 'Anual ou conforme lei municipal',
  },
  bombeiros: {
    peso: 'alto',
    lei: 'Dec. Estadual nº 42/2018 — regime sancionatório',
    presumido: true,
    orgao: 'Corpo de Bombeiros Estadual',
    periodicidade: '1 a 5 anos (conforme UF)',
  },
  licenca_ambiental: {
    peso: 'alto',
    lei: 'Res. CONEMA nº 92/2021',
    presumido: true,
    orgao: 'Órgão ambiental estadual / IBAMA',
    periodicidade: 'LP/LI/LO — conforme licença (LO de 4 a 10 anos)',
  },
  pgrss: {
    peso: 'alto',
    lei: 'RDC nº 222/2018, art. 5º, § 1º — exigência para emissão da licença sanitária',
    presumido: false,
    orgao: 'Estabelecimento de saúde / VISA',
    periodicidade: 'Revisão quando houver mudança de processo',
  },
  desinsetizacao: {
    peso: 'alto',
    lei: 'RDC nº 222/2018, art. 6º — conteúdo obrigatório do PGRSS',
    presumido: false,
    orgao: 'Empresa licenciada / VISA',
    periodicidade: 'Periódica conforme cronograma do PGRSS',
  },
  crmv: {
    peso: 'medio',
    lei: 'Res. CFMV nº 1.275/2019, art. 12 — multa e pena disciplinar',
    presumido: false,
    orgao: 'CRMV — Conselho Regional de Medicina Veterinária',
    periodicidade: 'Anuidade anual',
  },
  termo_responsabilidade: {
    peso: 'medio',
    lei: 'Res. CFMV nº 1.275/2019, art. 12',
    presumido: false,
    orgao: 'CRMV — Conselho Regional de Medicina Veterinária',
    periodicidade: 'Vigência atrelada à ART (máx. 12 meses)',
  },
  contrato_rss: {
    peso: 'medio',
    lei: 'RDC nº 222/2018, art. 6º, XI',
    presumido: false,
    orgao: 'Empresa licenciada / VISA',
    periodicidade: 'Conforme validade contratual',
  },
  radioproteção: {
    peso: 'medio',
    lei: 'RDC nº 611/2022',
    presumido: true,
    orgao: 'VISA / CNEN',
    periodicidade: 'Conforme licença local',
  },
  potabilidade_agua: {
    peso: 'baixo',
    lei: 'Nenhuma consequência legal prevista — boa prática recomendada',
    presumido: false,
    orgao: 'Laboratório credenciado / VISA',
    periodicidade: 'Semestral quando houver fonte alternativa',
  },

  // -------------------------------------------------------------------------
  // Geral / transversal — prefeitura, fiscalização, MTE e meio ambiente
  // -------------------------------------------------------------------------
  habite_se: { peso: 'medio', lei: 'Código de Obras / Posturas municipais (lei municipal específica)', presumido: true, orgao: 'Prefeitura Municipal', periodicidade: 'Eventual (obra ou reforma)' },
  uso_solo: { peso: 'medio', lei: 'Lei municipal de uso e ocupação do solo c/c Lei nº 9.784/1999, art. 2º', presumido: true, orgao: 'Prefeitura Municipal', periodicidade: 'Na instalação ou mudança de atividade/endereço' },
  inscricao_estadual: { peso: 'medio', lei: 'LC nº 87/1996, art. 4º; Convênio ICMS 81/1994', presumido: true, orgao: 'SEFAZ Estadual', periodicidade: 'Cadastro único; obrigações mensais' },
  cnd_federal: { peso: 'medio', lei: 'CTN, arts. 205 e 206; Portaria Conjunta RFB/PGFN nº 1.751/2014', presumido: false, orgao: 'Receita Federal / PGFN', periodicidade: '180 dias' },
  cnd_estadual: { peso: 'medio', lei: 'CTN, arts. 205 e 206; legislação tributária estadual', presumido: true, orgao: 'SEFAZ Estadual', periodicidade: '90 dias (varia por UF)' },
  cnd_municipal: { peso: 'medio', lei: 'CTN, arts. 205 e 206; legislação tributária municipal', presumido: true, orgao: 'Prefeitura Municipal', periodicidade: '90 dias (varia por município)' },
  crf_fgts: { peso: 'medio', lei: 'Lei nº 8.036/1990, art. 27', presumido: true, orgao: 'Caixa Econômica Federal', periodicidade: '30 dias' },
  cndt: { peso: 'medio', lei: 'Lei nº 12.440/2011, art. 1º; CLT, art. 642-A', presumido: false, orgao: 'TST / Justiça do Trabalho', periodicidade: '180 dias' },
  junta_comercial: { peso: 'baixo', lei: 'Lei nº 8.934/1994, art. 1º; Decreto nº 1.800/1996', presumido: true, orgao: 'Junta Comercial (JUC)', periodicidade: 'Registro único; alterações contratuais' },
  certidao_antecedentes_criminais: { peso: 'baixo', lei: 'Editais e regulamentos setoriais (ANP, Polícia Federal, Exército)', presumido: true, orgao: 'Polícia Civil / SSP', periodicidade: 'Por processo' },
  iso_certificacao: { peso: 'baixo', lei: 'ABNT NBR ISO 9001, ISO 14001 e ISO 45001 — adesão voluntária', presumido: false, orgao: 'Certificadora acreditada (INMETRO)', periodicidade: '3 anos, com auditorias anuais' },
  cdc_conformidade: { peso: 'medio', lei: 'Lei nº 8.078/1990, arts. 4º, 6º, 18, 20 e 30 a 35; Decreto nº 2.181/1997', presumido: false, orgao: 'PROCON / Ministério da Justiça', periodicidade: 'Contínua' },
  esocial: { peso: 'medio', lei: 'Decreto nº 8.373/2014, art. 2º', presumido: true, orgao: 'Receita Federal / MTE', periodicidade: 'Mensal e por evento (S-2210, S-2220, S-2240)' },
  cat: { peso: 'medio', lei: 'Lei nº 8.213/1991, art. 22', presumido: false, orgao: 'INSS', periodicidade: 'Até o 1º dia útil após o acidente' },
  ltcat: { peso: 'medio', lei: 'Lei nº 8.213/1991, art. 58, § 4º; Decreto nº 3.048/1999, art. 68, § 2º', presumido: false, orgao: 'MTE / INSS', periodicidade: 'Atualização quando houver mudança de condições' },
  ppp: { peso: 'medio', lei: 'Lei nº 8.213/1991, art. 58, § 1º; Decreto nº 3.048/1999, art. 86', presumido: false, orgao: 'INSS', periodicidade: 'Contínua; emissão no desligamento' },
  laudo_insalubridade: { peso: 'medio', lei: 'NR-15 e NR-16; CLT, arts. 189 a 195', presumido: false, orgao: 'MTE / Justiça do Trabalho', periodicidade: 'Quando houver alteração de condições' },
  pgr_nr1: { peso: 'alto', lei: 'NR-1, item 1.5 (Portaria SEPRT nº 6.730/2020) — GRO e PGR', presumido: false, orgao: 'Ministério do Trabalho e Emprego (MTE)', periodicidade: 'Revisão a cada 2 anos (item 1.5.4.4.6)' },
  pcmso_nr7: { peso: 'alto', lei: 'NR-7, item 7.1.1 (Portaria MTP nº 1.467/2022)', presumido: true, orgao: 'Ministério do Trabalho e Emprego (MTE)', periodicidade: 'Admissional, periódico (anual ou conforme risco) e demissional' },
  cipa_nr5: { peso: 'medio', lei: 'CLT, art. 163; NR-5, item 5.1; Lei nº 14.457/2022', presumido: false, orgao: 'Ministério do Trabalho e Emprego (MTE)', periodicidade: 'Mandato anual (eleição e treinamento)' },
  sesmt: { peso: 'medio', lei: 'NR-4, item 4.1; CLT, art. 162', presumido: true, orgao: 'Ministério do Trabalho e Emprego (MTE)', periodicidade: 'Dimensionamento conforme grau de risco e nº de empregados' },
  nr23: { peso: 'alto', lei: 'NR-23 (Portaria MTP nº 1.467/2022); Lei nº 13.425/2017', presumido: true, orgao: 'Ministério do Trabalho e Emprego (MTE)', periodicidade: 'Inspeções e treinamentos periódicos' },
  ctf_app: { peso: 'alto', lei: 'Lei nº 6.938/1981, art. 17, II; IN IBAMA nº 13/2021', presumido: false, orgao: 'IBAMA', periodicidade: 'Cadastro único; atualização anual ou quando houver alteração' },
  tcfa: { peso: 'medio', lei: 'Lei nº 6.938/1981, arts. 17-B a 17-G', presumido: false, orgao: 'IBAMA', periodicidade: 'Trimestral (até o 5º dia útil do mês seguinte)' },
  rapp: { peso: 'medio', lei: 'Lei nº 6.938/1981, art. 17-C, § 1º', presumido: false, orgao: 'IBAMA', periodicidade: 'Anual (até 31/03)' },
  pgrs: { peso: 'medio', lei: 'Lei nº 12.305/2010, arts. 20 a 24; Decreto nº 10.936/2022', presumido: false, orgao: 'Órgão ambiental estadual / municipal', periodicidade: 'Declaração anual no SINIR (art. 23, § 1º)' },
  cnorp: { peso: 'medio', lei: 'Lei nº 12.305/2010, art. 8º, XV; Res. CONAMA nº 452/2012', presumido: false, orgao: 'IBAMA', periodicidade: 'Cadastro mantido atualizado' },
  logistica_reversa: { peso: 'medio', lei: 'Lei nº 12.305/2010, art. 33; Decreto nº 10.936/2022', presumido: false, orgao: 'Órgão ambiental / setorial', periodicidade: 'Contínua, com comprovação anual' },
  outorga_hidrica: { peso: 'alto', lei: 'Lei nº 9.433/1997, art. 12', presumido: false, orgao: 'ANA / Órgão ambiental estadual', periodicidade: 'Até 35 anos; renovar antes do vencimento' },
  lac_ambiental: { peso: 'medio', lei: 'Res. CONAMA nº 237/1997; norma estadual de licenciamento simplificado', presumido: true, orgao: 'Órgão ambiental estadual', periodicidade: 'Conforme licença (tipicamente 1 a 4 anos)' },
  tratamento_termico_residuos: { peso: 'alto', lei: 'Res. CONAMA nº 316/2002 c/c Res. CONAMA nº 237/1997', presumido: false, orgao: 'Órgão ambiental estadual', periodicidade: 'Conforme licença de operação' },

  // -------------------------------------------------------------------------
  // Saúde humana — ANVISA/VISA, CNES e conselhos CRM/CRO/CRF/CREFITO/CRBio
  // -------------------------------------------------------------------------
  cnes: { peso: 'alto', lei: 'RDC ANVISA nº 63/2011, art. 13; Portaria GM/MS nº 1.646/2015, art. 4º', presumido: false, orgao: 'Ministério da Saúde / VISA', periodicidade: 'Atualização contínua' },
  responsavel_tecnico_visa: { peso: 'alto', lei: 'RDC ANVISA nº 63/2011, art. 14', presumido: false, orgao: 'VISA Municipal / Estadual', periodicidade: 'Sem renovação; comunicar substituição' },
  registro_pj_crm: { peso: 'alto', lei: 'Lei nº 3.268/1957; CFM Res. nº 2.056/2013; CFM Res. nº 2.147/2016', presumido: true, orgao: 'CRM — Conselho Regional de Medicina', periodicidade: 'Anuidade anual' },
  registro_pj_cro: { peso: 'alto', lei: 'Lei nº 4.324/1964, art. 13; CFO Res. nº 63/2005, arts. 87 a 92 e 121', presumido: false, orgao: 'CRO — Conselho Regional de Odontologia', periodicidade: 'Anuidade anual' },
  registro_pj_crf: { peso: 'alto', lei: 'Lei nº 3.820/1960, arts. 22 e 24; Lei nº 6.839/1980, art. 1º; CFF Res. nº 14/2024, art. 43', presumido: false, orgao: 'CRF — Conselho Regional de Farmácia', periodicidade: 'Anuidade anual' },
  registro_pj_crefito: { peso: 'alto', lei: 'Lei nº 6.316/1975; COFFITO Res. nº 139/1992; Res. nº 37/1984, art. 23', presumido: false, orgao: 'CREFITO — Conselho Regional de Fisioterapia e Terapia Ocupacional', periodicidade: 'Anuidade anual' },
  registro_pj_crbio: { peso: 'medio', lei: 'Lei nº 6.684/1979; Decreto nº 88.439/1983', presumido: true, orgao: 'CRBio / CRBM — Conselho Regional de Biomedicina', periodicidade: 'Anuidade anual' },
  afe_anvisa: { peso: 'alto', lei: 'Lei nº 6.360/1976; RDC ANVISA nº 16/2014; RDC nº 275/2019; RDC nº 743/2022', presumido: true, orgao: 'ANVISA', periodicidade: 'Sem renovação periódica (Lei nº 13.043/2014, art. 99)' },
  cbpf_anvisa: { peso: 'medio', lei: 'RDC ANVISA nº 497/2021, art. 8º', presumido: false, orgao: 'ANVISA', periodicidade: '2 anos (4 anos para dispositivos médicos via MDSAP — RDC nº 850/2024)' },
  cbpda_anvisa: { peso: 'medio', lei: 'RDC ANVISA nº 497/2021, art. 9º', presumido: false, orgao: 'ANVISA', periodicidade: '4 anos' },
  ccih: { peso: 'alto', lei: 'Lei nº 9.431/1997; Portaria GM/MS nº 2.616/1998', presumido: true, orgao: 'Ministério da Saúde / VISA', periodicidade: 'Comissão permanente' },
  nsp: { peso: 'alto', lei: 'RDC ANVISA nº 36/2013, art. 4º', presumido: false, orgao: 'ANVISA / VISA', periodicidade: 'Permanente' },
  sngpc: { peso: 'alto', lei: 'RDC ANVISA nº 22/2014, art. 2º; Portaria SVS/MS nº 344/1998', presumido: false, orgao: 'ANVISA', periodicidade: 'Transmissão mensal' },
  portaria_344: { peso: 'alto', lei: 'Portaria SVS/MS nº 344/1998 — substâncias sujeitas a controle especial', presumido: true, orgao: 'Ministério da Saúde / VISA', periodicidade: 'Contínua' },
  livro_registro_especifico: { peso: 'medio', lei: 'Portaria SVS/MS nº 344/1998 c/c RDC ANVISA nº 22/2014', presumido: true, orgao: 'VISA Municipal / Estadual', periodicidade: 'Escrituração contínua; guarda pelo prazo legal' },
  livro_ocorrencias: { peso: 'baixo', lei: 'Legislação sanitária estadual ou municipal (sem norma federal única)', presumido: true, orgao: 'VISA Municipal / Estadual', periodicidade: 'Contínua' },
  prontuario: { peso: 'alto', lei: 'CFM Res. nº 1.821/2007, arts. 7º e 8º; Lei nº 13.787/2018', presumido: false, orgao: 'CFM / Ministério da Saúde', periodicidade: 'Guarda por 20 anos (papel) e permanente (eletrônico)' },
  telemedicina: { peso: 'medio', lei: 'Lei nº 14.510/2022 (Lei nº 8.080/1990, art. 26-A); CFM Res. nº 2.314/2022', presumido: false, orgao: 'Ministério da Saúde / CFM', periodicidade: 'Contínua' },
  radiodiagnostico: { peso: 'alto', lei: 'RDC ANVISA nº 611/2022; Instruções Normativas nº 90 a 97/2021', presumido: true, orgao: 'VISA Municipal / Estadual', periodicidade: 'Conforme licença local' },
  cnen_fontes: { peso: 'alto', lei: 'CNEN NN 3.01/2024; CNEN NN 6.02; CNEN NN 8.01', presumido: true, orgao: 'CNEN', periodicidade: 'Conforme autorização da CNEN' },
  pgq_laboratorio: { peso: 'alto', lei: 'RDC ANVISA nº 978/2025 — Programa de Garantia da Qualidade', presumido: true, orgao: 'ANVISA / VISA', periodicidade: 'Revisão contínua' },
  alvara_eac_laboratorio: { peso: 'alto', lei: 'RDC ANVISA nº 978/2025, art. 73 — EAC no alvará sanitário', presumido: false, orgao: 'VISA Municipal / Estadual', periodicidade: 'Conforme licença local (em regra anual)' },
  estetica_anvisa: { peso: 'medio', lei: 'RDC ANVISA nº 63/2011; Nota Técnica ANVISA nº 2/2024', presumido: true, orgao: 'ANVISA / VISA', periodicidade: 'Contínua' },
  registro_produto_anvisa: { peso: 'medio', lei: 'Lei nº 6.360/1976; RDC ANVISA nº 27/2010 (dispensa por classe)', presumido: false, orgao: 'ANVISA', periodicidade: '5 anos quando exigido' },
  nr32: { peso: 'alto', lei: 'NR-32 — Portaria MTE nº 485/2005', presumido: true, orgao: 'Ministério do Trabalho e Emprego (MTE)', periodicidade: 'Contínua' },

  // -------------------------------------------------------------------------
  // Alimentação e bebidas — VISA, MAPA e boas práticas
  // -------------------------------------------------------------------------
  manual_bpf_pops: { peso: 'medio', lei: 'RDC ANVISA nº 216/2004, itens 4.11.1 a 4.11.4', presumido: false, orgao: 'ANVISA / VISA Municipal', periodicidade: 'Revisão contínua e versionada' },
  bpf: { peso: 'medio', lei: 'RDC ANVISA nº 275/2002; Portaria SVS/MS nº 326/1997', presumido: false, orgao: 'ANVISA', periodicidade: 'Conforme registro do produto' },
  appcc: { peso: 'medio', lei: 'Decreto nº 9.013/2017, art. 74, § 1º — autocontrole/APPCC', presumido: false, orgao: 'MAPA / ANVISA', periodicidade: 'Contínuo, com validação periódica' },
  registro_sif_sie_sim: { peso: 'alto', lei: 'Decreto nº 9.013/2017 (RIISPOA), arts. 25, 30 e 31', presumido: false, orgao: 'MAPA / SIF / SIE / SIM', periodicidade: 'Conforme órgão de inspeção' },
  csi: { peso: 'medio', lei: 'Decreto nº 9.013/2017, art. 12, XVI — Certificado Sanitário Internacional', presumido: false, orgao: 'MAPA / SIF', periodicidade: 'Por lote ou embarque' },
  rotulagem_alergenos: { peso: 'medio', lei: 'RDC ANVISA nº 727/2022, arts. 13 a 15; Lei nº 10.674/2003', presumido: false, orgao: 'ANVISA / MAPA', periodicidade: 'Atualização a cada mudança de rótulo' },
  notificacao_dta: { peso: 'medio', lei: 'Lei nº 6.437/1977, art. 10, VI; Portaria GM/MS nº 217/2023', presumido: false, orgao: 'VISA / SVS', periodicidade: 'Imediata' },
  exames_manipulador: { peso: 'baixo', lei: 'RDC ANVISA nº 216/2004, itens 4.6.1 e 4.11.8', presumido: false, orgao: 'VISA / MTE', periodicidade: 'Admissional e periódico' },
  limpeza_reservatorio: { peso: 'medio', lei: 'RDC ANVISA nº 216/2004, item 4.4.4', presumido: false, orgao: 'VISA Municipal', periodicidade: 'Semestral' },
  rt_nutricionista: { peso: 'medio', lei: 'Lei nº 8.234/1991; Res. CFN nº 600/2018', presumido: true, orgao: 'CFN — Conselho Federal de Nutricionistas', periodicidade: 'Vinculado ao alvará; anuidade' },
  coleta_oleo: { peso: 'baixo', lei: 'Lei nº 12.305/2010 c/c legislação municipal de resíduos', presumido: true, orgao: 'Prefeitura / Órgão ambiental', periodicidade: 'Contínua, com comprovação por MTR' },
  licenca_bebida_mapa: { peso: 'alto', lei: 'Decreto nº 12.709/2025, arts. 107, 114 e 226', presumido: true, orgao: 'MAPA', periodicidade: '10 anos' },

  // -------------------------------------------------------------------------
  // Indústria, comércio e serviços — MTE, CREA, ANP, PF e Exército
  // -------------------------------------------------------------------------
  nr12: { peso: 'alto', lei: 'NR-12 — Portaria MTP nº 1.467/2022 — segurança de máquinas', presumido: true, orgao: 'Ministério do Trabalho e Emprego (MTE)', periodicidade: 'Revisão quando houver alteração de máquinas/processos' },
  nr13: { peso: 'alto', lei: 'NR-13 — caldeiras, vasos de pressão e tubulações', presumido: true, orgao: 'Ministério do Trabalho e Emprego (MTE)', periodicidade: 'Inspeções periódicas conforme categoria' },
  nr20: { peso: 'alto', lei: 'NR-20 — inflamáveis e combustíveis', presumido: true, orgao: 'Ministério do Trabalho e Emprego (MTE)', periodicidade: 'Análise de risco, prontuário e treinamento periódico' },
  nr33_nr35: { peso: 'alto', lei: 'NR-33 (espaços confinados) e NR-35 (trabalho em altura)', presumido: true, orgao: 'Ministério do Trabalho e Emprego (MTE)', periodicidade: 'Autorização anual; NR-35 a cada 2 anos' },
  anp_revenda: { peso: 'alto', lei: 'Res. ANP nº 948/2023, art. 1º e ss.; Lei nº 9.847/1999', presumido: true, orgao: 'ANP — Agência Nacional do Petróleo', periodicidade: 'Caráter precário; manutenção dos requisitos' },
  crea_art: { peso: 'alto', lei: 'Lei nº 5.194/1966, art. 59; Res. CONFEA nº 1.025/2009', presumido: false, orgao: 'CREA / CONFEA', periodicidade: 'Registro anual; ART por obra ou serviço' },
  pf_clf: { peso: 'alto', lei: 'Lei nº 10.357/2001; Decreto nº 4.262/2002; Portaria MJSP nº 240/2019', presumido: true, orgao: 'Polícia Federal', periodicidade: '12 meses' },
  exercito_cr: { peso: 'alto', lei: 'Normas DFPC — Portaria C Ex nº 2.566/2025', presumido: true, orgao: 'Exército Brasileiro / DFPC', periodicidade: '24 meses; revalidar com 90 dias de antecedência' },

  // -------------------------------------------------------------------------
  // Transportes — ANTT / DNIT / CONTRAN
  // -------------------------------------------------------------------------
  rntrc: { peso: 'alto', lei: 'Lei nº 11.442/2007, art. 2º; Lei nº 15.485/2026', presumido: false, orgao: 'ANTT', periodicidade: 'Revalidação anual' },
  antt_perigosos: { peso: 'alto', lei: 'Res. ANTT nº 5.947/2021; Lei nº 10.233/2001', presumido: true, orgao: 'ANTT', periodicidade: 'Por veículo/registro; treinamento periódico' },
  seguros_carga: { peso: 'medio', lei: 'Lei nº 11.442/2007, art. 13', presumido: false, orgao: 'ANTT / Seguradora', periodicidade: 'Apólice anual' },
  dte_ciot: { peso: 'alto', lei: 'Lei nº 11.442/2007, arts. 5º-A, 6º-A e 11', presumido: false, orgao: 'ANTT / SEFAZ', periodicidade: 'Por operação' },
  aet: { peso: 'baixo', lei: 'Res. CONTRAN nº 882/2021; Lei nº 9.503/1997 (CTB)', presumido: true, orgao: 'DNIT / ANTT', periodicidade: 'Por viagem (carga indivisível)' },

  // -------------------------------------------------------------------------
  // Agronegócio / Pet / Agropecuária — MAPA, CRMV, IBAMA e defesa agropecuária
  // -------------------------------------------------------------------------
  car: { peso: 'medio', lei: 'Lei nº 12.651/2012, art. 29; Decreto nº 7.830/2012', presumido: false, orgao: 'SICAR / Órgão ambiental estadual', periodicidade: 'Inscrição única; atualização quando necessária' },
  gta: { peso: 'alto', lei: 'IN MAPA nº 9/2021, art. 7º (cães e gatos: atestado e antirrábica)', presumido: false, orgao: 'Defesa Agropecuária Estadual / MAPA', periodicidade: 'Por lote ou viagem' },
  registro_produto_veterinario: { peso: 'alto', lei: 'Decreto-Lei nº 467/1969; Decreto nº 5.053/2004, art. 24', presumido: false, orgao: 'MAPA / SDA', periodicidade: 'Registro por produto; conforme norma' },
  licenca_estabelecimento_veterinario: { peso: 'alto', lei: 'Decreto nº 5.053/2004, art. 4º, § 1º', presumido: false, orgao: 'MAPA / SDA', periodicidade: 'Anual' },
  vacinacao_antirrabica: { peso: 'alto', lei: 'Lei nº 6.259/1975; Decreto nº 78.231/1976', presumido: true, orgao: 'SVS/MS e órgãos estaduais/municipais', periodicidade: 'Anual (campanha)' },
  controle_zoonoses: { peso: 'alto', lei: 'Lei nº 6.259/1975; Portaria GM/MS nº 5/2017 — notificação compulsória', presumido: true, orgao: 'SVS/MS e VISA', periodicidade: 'Contínua / notificação imediata' },
  livro_registro_medicamentos: { peso: 'medio', lei: 'Decreto nº 5.053/2004, art. 20 c/c normas estaduais de defesa agropecuária', presumido: true, orgao: 'MAPA / Defesa Agropecuária Estadual', periodicidade: 'Escrituração contínua' },
  registro_inseminacao_mapa: { peso: 'alto', lei: 'Lei nº 15.021/2024; Portarias SDA/MAPA nº 1.141/2024, 1.152/2024 e 1.204/2024', presumido: false, orgao: 'MAPA / SDA', periodicidade: 'Conforme norma específica' },
  licenca_importacao_exportacao: { peso: 'alto', lei: 'Decreto nº 9.013/2017; Decreto nº 5.053/2004; INs MAPA', presumido: true, orgao: 'MAPA / SDA / SIF / ANVISA', periodicidade: 'Por operação' },
  receituario_agronomico: { peso: 'alto', lei: 'Lei nº 14.785/2023, art. 22, §§ 3º a 5º', presumido: false, orgao: 'Conselho Regional de Engenharia e Agronomia', periodicidade: 'Por prescrição/aplicação' },
  registro_agrotoxico_empresa: { peso: 'alto', lei: 'Lei nº 14.785/2023, arts. 3º e 21', presumido: false, orgao: 'MAPA / IBAMA / ANVISA', periodicidade: 'Conforme ato de registro' },
  registro_ibama_fauna: { peso: 'medio', lei: 'Lei nº 9.605/1998, art. 29; IN IBAMA nº 7/2015', presumido: true, orgao: 'IBAMA / Órgão ambiental estadual', periodicidade: 'Por criadouro ou atividade' },
  registro_estabelecimento_racao: { peso: 'alto', lei: 'Lei nº 6.198/1974; Decreto nº 12.031/2024, arts. 12 e 23', presumido: false, orgao: 'MAPA / SDA / DIPOA', periodicidade: 'Validade indeterminada (cancelamento por inatividade)' },
  transporte_animais_vivos: { peso: 'medio', lei: 'Res. CONTRAN nº 675/2017; IN MAPA nº 56/2008', presumido: false, orgao: 'CONTRAN / DETRAN / Defesa Agropecuária', periodicidade: 'Por veículo ou viagem' },
  supressao_vegetacao: { peso: 'alto', lei: 'Lei nº 12.651/2012, art. 26', presumido: false, orgao: 'Órgão ambiental estadual', periodicidade: 'Eventual, vinculada ao empreendimento' },
};

// ---------------------------------------------------------------------------
// Eixo 2 — Situação do documento (estados do ciclo de vida)
// ---------------------------------------------------------------------------
export const SITUACOES = {
  em_dia:                  { label: 'Em dia',                 group: 'ok'       },
  a_vencer:                { label: 'A vencer',               group: 'atencao'  },
  renovacao_protocolada:   { label: 'Renovação protocolada',  group: 'atencao'  },
  vencida:                 { label: 'Vencida',                group: 'critico'  },
  nunca_obtido:            { label: 'Nunca obtido',           group: 'critico'  },
  suspensa:                { label: 'Suspensa',               group: 'critico'  },
};

// Mapeamento de valores legados → nova situação
const LEGADO_MAP = {
  ativa:    'em_dia',
  pendente: 'a_vencer',
  vencida:  'vencida',
  expirada: 'vencida',
  suspensa: 'suspensa',
};

// ---------------------------------------------------------------------------
// Função principal: calcularRisco
// ---------------------------------------------------------------------------
/**
 * Recebe um documento de licença e retorna sua avaliação de risco.
 *
 * @param {object} licenca  — documento Convex da tabela licencas
 * @param {string|Date} [now] — data para testar (default: hoje)
 * @returns {{
 *   situacaoEfetiva: string,
 *   situacaoLabel: string,
 *   diffDias: number|null,
 *   peso: string,
 *   lei: string,
 *   presumido: boolean,
 *   cor: 'verde'|'amarelo'|'laranja'|'vermelho'|'cinza',
 *   corLabel: string,
 *   grupo: 'semRisco'|'atencao'|'critico'|'cinza',
 * }}
 */
export function calcularRisco(licenca, now) {
  if (!licenca) {
    return {
      situacaoEfetiva: 'nunca_obtido',
      situacaoLabel: 'Nunca obtido',
      diffDias: null,
      peso: 'baixo',
      lei: '',
      presumido: false,
      cor: 'cinza',
      corLabel: 'Baixo risco',
      grupo: 'semRisco',
    };
  }

  const hoje = now ? new Date(now) : new Date();
  hoje.setHours(0, 0, 0, 0);

  const diffDias = getDaysUntilExpiry(licenca.dataVencimento, hoje);

  // --- Situação efetiva ---
  // 1. Se status for explicitamente 'vencida' ou 'expirada' ou data de vencimento passou (diffDias < 0):
  //    SEMPRE é vencida (a menos que haja renovação protocolada ativa).
  // 2. Se a situação for suspensa ou nunca_obtido, preserva o estado crítico.
  // 3. Se for renovacao_protocolada, fica em atenção (amarelo).
  let situacaoEfetiva = licenca.situacao ?? LEGADO_MAP[licenca.status];

  if (situacaoEfetiva === 'suspensa') {
    situacaoEfetiva = 'suspensa';
  } else if (situacaoEfetiva === 'renovacao_protocolada') {
    situacaoEfetiva = 'renovacao_protocolada';
  } else if (
    licenca.status === 'vencida' ||
    licenca.status === 'expirada' ||
    (diffDias !== null && diffDias < 0)
  ) {
    situacaoEfetiva = 'vencida';
  } else if (situacaoEfetiva === 'nunca_obtido' || !licenca.dataVencimento) {
    situacaoEfetiva = 'nunca_obtido';
  } else if (diffDias !== null && diffDias <= 30) {
    situacaoEfetiva = 'a_vencer';
  } else {
    situacaoEfetiva = 'em_dia';
  }

  // --- Peso regulatório do documento ---
  const pesoConfig = PESOS_LICENCA[licenca.tipoLicenca] ?? {
    peso: 'medio',
    lei: 'Classificação não encontrada',
    presumido: true,
  };

  // --- Cor e Grupo ---
  const { cor, grupo } = _calcularCorEGrupo(situacaoEfetiva, pesoConfig.peso, diffDias);

  return {
    situacaoEfetiva,
    situacaoLabel: SITUACOES[situacaoEfetiva]?.label ?? situacaoEfetiva,
    diffDias,
    peso: pesoConfig.peso,
    lei: pesoConfig.lei,
    presumido: pesoConfig.presumido,
    cor,
    corLabel: _corLabel(cor),
    grupo,
  };
}

// ---------------------------------------------------------------------------
// Helpers internos
// ---------------------------------------------------------------------------

/**
 * Matriz de risco alinhada às regras do sistema:
 * 1. VENCIDA / SUSPENSA / NUNCA OBTIDO:
 *    - Peso 'alto'  -> vermelho (Crítico)
 *    - Peso 'medio' ou 'baixo' -> laranja (Irregular)
 *    - NUNCA pode ser classificada como "Sem Risco" nem "cinza"!
 * 2. ATENÇÃO (0 <= diffDias <= 30 ou renovação protocolada):
 *    - amarelo (Atenção)
 * 3. EM DIA (diffDias > 30):
 *    - Peso 'baixo' -> cinza (Baixo risco / Sem Risco)
 *    - Outros pesos -> verde (Sem risco)
 */
function _calcularCorEGrupo(situacao, peso, diffDias) {
  // Se renovação protocolada: proteção temporária enquanto o órgão analisa -> Atenção (amarelo)
  if (situacao === 'renovacao_protocolada') {
    return { cor: 'amarelo', grupo: 'atencao' };
  }

  // Se estiver vencida, nunca obtida ou suspensa (ou data ultrapassada sem protocolo):
  if (
    situacao === 'vencida' ||
    situacao === 'nunca_obtido' ||
    situacao === 'suspensa' ||
    (diffDias !== null && diffDias < 0)
  ) {
    if (peso === 'alto') {
      return { cor: 'vermelho', grupo: 'critico' };
    }
    // Peso médio ou baixo quando vencida é Irregular (laranja / crítico)
    return { cor: 'laranja', grupo: 'critico' };
  }

  // Se a vencer (0 <= diffDias <= 30):
  if (situacao === 'a_vencer' || (diffDias !== null && diffDias <= 30 && diffDias >= 0)) {
    return { cor: 'amarelo', grupo: 'atencao' };
  }

  // Em dia (diffDias > 30 e ativa)
  if (peso === 'baixo') {
    return { cor: 'cinza', grupo: 'semRisco' };
  }
  return { cor: 'verde', grupo: 'semRisco' };
}

function _corLabel(cor) {
  const map = {
    verde:    'Sem risco',
    amarelo:  'Atenção',
    laranja:  'Irregular',
    vermelho: 'Crítico',
    cinza:    'Baixo risco',
  };
  return map[cor] ?? cor;
}

// ---------------------------------------------------------------------------
// Classes CSS Tailwind por cor (centraliza tokens visuais)
// ---------------------------------------------------------------------------
export const COR_CLASSES = {
  verde: {
    badge:  'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
    border: 'border-emerald-200 dark:border-emerald-900/50',
    icon:   'text-emerald-600 dark:text-emerald-400',
    bg:     'bg-emerald-50 dark:bg-emerald-950/60',
    dot:    'bg-emerald-500',
  },
  amarelo: {
    badge:  'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
    border: 'border-amber-200 dark:border-amber-900/50',
    icon:   'text-amber-600 dark:text-amber-400',
    bg:     'bg-amber-50 dark:bg-amber-950/60',
    dot:    'bg-amber-500',
  },
  laranja: {
    badge:  'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300',
    border: 'border-orange-200 dark:border-orange-900/50',
    icon:   'text-orange-600 dark:text-orange-400',
    bg:     'bg-orange-50 dark:bg-orange-950/60',
    dot:    'bg-orange-500',
  },
  vermelho: {
    badge:  'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300',
    border: 'border-rose-200 dark:border-rose-900/50',
    icon:   'text-rose-600 dark:text-rose-400',
    bg:     'bg-rose-50 dark:bg-rose-950/60',
    dot:    'bg-rose-500',
  },
  cinza: {
    badge:  'bg-gray-100 text-gray-500 dark:bg-zinc-800 dark:text-zinc-400',
    border: 'border-gray-200 dark:border-zinc-700',
    icon:   'text-gray-400 dark:text-zinc-500',
    bg:     'bg-gray-50 dark:bg-zinc-800/40',
    dot:    'bg-gray-400',
  },
};
