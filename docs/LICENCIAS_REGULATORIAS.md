# Levantamento regulatório brasileiro (documentos regulatórios)

Catálogo completo de licenças, alvarás, certidões, registros em conselhos e obrigações regulatórias aplicáveis a estabelecimentos brasileiros.

Fonte de verdade em código: `src/utils/formatters.js` (`TIPOS_LICENCA`, `AREAS_LICENCA`), `src/theme/colors.js` (`LICENCA_AREA_POR_TIPO`) e `src/utils/licencaRisco.js` (`PESOS_LICENCA`).

`presumido: true` indica que o artigo exato ainda deve ser conferido na norma oficial (compilação atualizada).

## Comuns / Gerais

| Chave | Documento / órgão emissor | Peso | Base legal e periodicidade | Presumido |
|---|---|---|---|---|
| `alvara_funcionamento` | Alvará de Localização e Funcionamento — Prefeitura Municipal | alto | LC Municipal nº 36/1997 — cassação por reincidência · **Renovação:** Anual ou conforme lei municipal | false |
| `bombeiros` | Certificado de Licença do Bombeiros — Corpo de Bombeiros Estadual | alto | Dec. Estadual nº 42/2018 — regime sancionatório · **Renovação:** 1 a 5 anos (conforme UF) | true |
| `cat` | CAT — Comunicação de Acidente de Trabalho — INSS | medio | Lei nº 8.213/1991, art. 22 · **Renovação:** Até o 1º dia útil após o acidente | false |
| `cdc_conformidade` | Adequação ao CDC — práticas comerciais — PROCON / Ministério da Justiça | medio | Lei nº 8.078/1990, arts. 4º, 6º, 18, 20 e 30 a 35; Decreto nº 2.181/1997 · **Renovação:** Contínua | false |
| `certidao_antecedentes_criminais` | Certidão de Antecedentes Criminais — Polícia Civil / SSP | baixo | Editais e regulamentos setoriais (ANP, Polícia Federal, Exército) · **Renovação:** Por processo | true |
| `cipa_nr5` | CIPA — Comissão Interna de Prevenção de Acidentes (NR-5) — Ministério do Trabalho e Emprego (MTE) | medio | CLT, art. 163; NR-5, item 5.1; Lei nº 14.457/2022 · **Renovação:** Mandato anual (eleição e treinamento) | false |
| `cnd_estadual` | Certidão Negativa de Débitos Estaduais — SEFAZ Estadual | medio | CTN, arts. 205 e 206; legislação tributária estadual · **Renovação:** 90 dias (varia por UF) | true |
| `cnd_federal` | Certidão Negativa de Débitos Federais — Receita Federal / PGFN | medio | CTN, arts. 205 e 206; Portaria Conjunta RFB/PGFN nº 1.751/2014 · **Renovação:** 180 dias | false |
| `cnd_municipal` | Certidão Negativa de Débitos Municipais — Prefeitura Municipal | medio | CTN, arts. 205 e 206; legislação tributária municipal · **Renovação:** 90 dias (varia por município) | true |
| `cndt` | CNDT — Certidão Negativa de Débitos Trabalhistas — TST / Justiça do Trabalho | medio | Lei nº 12.440/2011, art. 1º; CLT, art. 642-A · **Renovação:** 180 dias | false |
| `cnorp` | CNORP — Cadastro Nacional de Operadores de Resíduos Perigosos — IBAMA | medio | Lei nº 12.305/2010, art. 8º, XV; Res. CONAMA nº 452/2012 · **Renovação:** Cadastro mantido atualizado | false |
| `crf_fgts` | CRF — Certificado de Regularidade do FGTS — Caixa Econômica Federal | medio | Lei nº 8.036/1990, art. 27 · **Renovação:** 30 dias | true |
| `ctf_app` | CTF/APP — Cadastro Técnico Federal de Atividades Poluidoras — IBAMA | alto | Lei nº 6.938/1981, art. 17, II; IN IBAMA nº 13/2021 · **Renovação:** Cadastro único; atualização anual ou quando houver alteração | false |
| `desinsetizacao` | Certificado de Desinsetização e Desratização — Empresa licenciada / VISA | alto | RDC nº 222/2018, art. 6º — conteúdo obrigatório do PGRSS · **Renovação:** Periódica conforme cronograma do PGRSS | false |
| `esocial` | eSocial — eventos de saúde e segurança do trabalho — Receita Federal / MTE | medio | Decreto nº 8.373/2014, art. 2º · **Renovação:** Mensal e por evento (S-2210, S-2220, S-2240) | true |
| `habite_se` | Habite-se / Auto de Conclusão de Obra — Prefeitura Municipal | medio | Código de Obras / Posturas municipais (lei municipal específica) · **Renovação:** Eventual (obra ou reforma) | true |
| `inscricao_estadual` | Inscrição Estadual (IE) — SEFAZ Estadual | medio | LC nº 87/1996, art. 4º; Convênio ICMS 81/1994 · **Renovação:** Cadastro único; obrigações mensais | true |
| `iso_certificacao` | Certificação ISO 9001 / 14001 / 45001 (voluntária) — Certificadora acreditada (INMETRO) | baixo | ABNT NBR ISO 9001, ISO 14001 e ISO 45001 — adesão voluntária · **Renovação:** 3 anos, com auditorias anuais | false |
| `junta_comercial` | Registro na Junta Comercial — Junta Comercial (JUC) | baixo | Lei nº 8.934/1994, art. 1º; Decreto nº 1.800/1996 · **Renovação:** Registro único; alterações contratuais | true |
| `lac_ambiental` | Licenciamento por Adesão e Compromisso (LAC) — Órgão ambiental estadual | medio | Res. CONAMA nº 237/1997; norma estadual de licenciamento simplificado · **Renovação:** Conforme licença (tipicamente 1 a 4 anos) | true |
| `laudo_insalubridade` | Laudo de Insalubridade e Periculosidade — MTE / Justiça do Trabalho | medio | NR-15 e NR-16; CLT, arts. 189 a 195 · **Renovação:** Quando houver alteração de condições | false |
| `licenca_ambiental` | Licença Ambiental (LP/LI/LO) — Órgão ambiental estadual / IBAMA | alto | Res. CONEMA nº 92/2021 · **Renovação:** LP/LI/LO — conforme licença (LO de 4 a 10 anos) | true |
| `logistica_reversa` | Logística Reversa — comprovação anual — Órgão ambiental / setorial | medio | Lei nº 12.305/2010, art. 33; Decreto nº 10.936/2022 · **Renovação:** Contínua, com comprovação anual | false |
| `ltcat` | LTCAT — Laudo Técnico das Condições Ambientais do Trabalho — MTE / INSS | medio | Lei nº 8.213/1991, art. 58, § 4º; Decreto nº 3.048/1999, art. 68, § 2º · **Renovação:** Atualização quando houver mudança de condições | false |
| `nr23` | NR-23 — Proteção contra Incêndios e Plano de Emergência — Ministério do Trabalho e Emprego (MTE) | alto | NR-23 (Portaria MTP nº 1.467/2022); Lei nº 13.425/2017 · **Renovação:** Inspeções e treinamentos periódicos | true |
| `outorga_hidrica` | Outorga de Direito de Uso de Recursos Hídricos — ANA / Órgão ambiental estadual | alto | Lei nº 9.433/1997, art. 12 · **Renovação:** Até 35 anos; renovar antes do vencimento | false |
| `pcmso_nr7` | PCMSO — Controle Médico de Saúde Ocupacional (NR-7) — Ministério do Trabalho e Emprego (MTE) | alto | NR-7, item 7.1.1 (Portaria MTP nº 1.467/2022) · **Renovação:** Admissional, periódico (anual ou conforme risco) e demissional | true |
| `pgr_nr1` | PGR / GRO — Programa de Gerenciamento de Riscos (NR-1) — Ministério do Trabalho e Emprego (MTE) | alto | NR-1, item 1.5 (Portaria SEPRT nº 6.730/2020) — GRO e PGR · **Renovação:** Revisão a cada 2 anos (item 1.5.4.4.6) | false |
| `pgrs` | PGRS — Plano de Gerenciamento de Resíduos Sólidos — Órgão ambiental estadual / municipal | medio | Lei nº 12.305/2010, arts. 20 a 24; Decreto nº 10.936/2022 · **Renovação:** Declaração anual no SINIR (art. 23, § 1º) | false |
| `potabilidade_agua` | Controle de Potabilidade da Água e Limpeza de Reservatório — Laboratório credenciado / VISA | baixo | Nenhuma consequência legal prevista — boa prática recomendada · **Renovação:** Semestral quando houver fonte alternativa | false |
| `ppp` | PPP — Perfil Profissiográfico Previdenciário — INSS | medio | Lei nº 8.213/1991, art. 58, § 1º; Decreto nº 3.048/1999, art. 86 · **Renovação:** Contínua; emissão no desligamento | false |
| `rapp` | RAPP — Relatório Anual de Atividades Potencialmente Poluidoras — IBAMA | medio | Lei nº 6.938/1981, art. 17-C, § 1º · **Renovação:** Anual (até 31/03) | false |
| `sesmt` | SESMT — Serviço Especializado em SST (NR-4) — Ministério do Trabalho e Emprego (MTE) | medio | NR-4, item 4.1; CLT, art. 162 · **Renovação:** Dimensionamento conforme grau de risco e nº de empregados | true |
| `tcfa` | TCFA — Taxa de Controle e Fiscalização Ambiental — IBAMA | medio | Lei nº 6.938/1981, arts. 17-B a 17-G · **Renovação:** Trimestral (até o 5º dia útil do mês seguinte) | false |
| `tratamento_termico_residuos` | Licença para Tratamento Térmico de Resíduos — Órgão ambiental estadual | alto | Res. CONAMA nº 316/2002 c/c Res. CONAMA nº 237/1997 · **Renovação:** Conforme licença de operação | false |
| `uso_solo` | Certidão de Uso do Solo / Consulta Prévia de Localização — Prefeitura Municipal | medio | Lei municipal de uso e ocupação do solo c/c Lei nº 9.784/1999, art. 2º · **Renovação:** Na instalação ou mudança de atividade/endereço | true |

## Saúde Humana

| Chave | Documento / órgão emissor | Peso | Base legal e periodicidade | Presumido |
|---|---|---|---|---|
| `afe_anvisa` | AFE / AE — Autorização de Funcionamento ANVISA — ANVISA | alto | Lei nº 6.360/1976; RDC ANVISA nº 16/2014; RDC nº 275/2019; RDC nº 743/2022 · **Renovação:** Sem renovação periódica (Lei nº 13.043/2014, art. 99) | true |
| `alvara_eac_laboratorio` | Alvará Sanitário com EAC — Análises Clínicas — VISA Municipal / Estadual | alto | RDC ANVISA nº 978/2025, art. 73 — EAC no alvará sanitário · **Renovação:** Conforme licença local (em regra anual) | false |
| `cbpda_anvisa` | CBPDA — Boas Práticas de Distribuição e Armazenagem — ANVISA | medio | RDC ANVISA nº 497/2021, art. 9º · **Renovação:** 4 anos | false |
| `cbpf_anvisa` | CBPF — Certificado de Boas Práticas de Fabricação — ANVISA | medio | RDC ANVISA nº 497/2021, art. 8º · **Renovação:** 2 anos (4 anos para dispositivos médicos via MDSAP — RDC nº 850/2024) | false |
| `ccih` | CCIH — Comissão de Controle de Infecção Hospitalar — Ministério da Saúde / VISA | alto | Lei nº 9.431/1997; Portaria GM/MS nº 2.616/1998 · **Renovação:** Comissão permanente | true |
| `cnen_fontes` | CNEN — Autorização para Uso de Fontes Radioativas — CNEN | alto | CNEN NN 3.01/2024; CNEN NN 6.02; CNEN NN 8.01 · **Renovação:** Conforme autorização da CNEN | true |
| `cnes` | CNES — Cadastro Nacional de Estabelecimentos de Saúde — Ministério da Saúde / VISA | alto | RDC ANVISA nº 63/2011, art. 13; Portaria GM/MS nº 1.646/2015, art. 4º · **Renovação:** Atualização contínua | false |
| `estetica_anvisa` | Boas Práticas em Estética / Biomedicina — ANVISA / VISA | medio | RDC ANVISA nº 63/2011; Nota Técnica ANVISA nº 2/2024 · **Renovação:** Contínua | true |
| `livro_ocorrencias` | Livro de Ocorrências do Serviço de Saúde — VISA Municipal / Estadual | baixo | Legislação sanitária estadual ou municipal (sem norma federal única) · **Renovação:** Contínua | true |
| `livro_registro_especifico` | Livro de Registro Específico de Controlados — VISA Municipal / Estadual | medio | Portaria SVS/MS nº 344/1998 c/c RDC ANVISA nº 22/2014 · **Renovação:** Escrituração contínua; guarda pelo prazo legal | true |
| `nr32` | NR-32 — Segurança em Serviços de Saúde — Ministério do Trabalho e Emprego (MTE) | alto | NR-32 — Portaria MTE nº 485/2005 · **Renovação:** Contínua | true |
| `nsp` | NSP — Núcleo de Segurança do Paciente — ANVISA / VISA | alto | RDC ANVISA nº 36/2013, art. 4º · **Renovação:** Permanente | false |
| `pgq_laboratorio` | PGQ — Programa de Garantia da Qualidade (Laboratório Clínico) — ANVISA / VISA | alto | RDC ANVISA nº 978/2025 — Programa de Garantia da Qualidade · **Renovação:** Revisão contínua | true |
| `portaria_344` | Portaria SVS/MS nº 344/1998 — substâncias controladas — Ministério da Saúde / VISA | alto | Portaria SVS/MS nº 344/1998 — substâncias sujeitas a controle especial · **Renovação:** Contínua | true |
| `prontuario` | Prontuário do Paciente — guarda e sigilo — CFM / Ministério da Saúde | alto | CFM Res. nº 1.821/2007, arts. 7º e 8º; Lei nº 13.787/2018 · **Renovação:** Guarda por 20 anos (papel) e permanente (eletrônico) | false |
| `radiodiagnostico` | Licença de Radiodiagnóstico e Proteção Radiológica — VISA Municipal / Estadual | alto | RDC ANVISA nº 611/2022; Instruções Normativas nº 90 a 97/2021 · **Renovação:** Conforme licença local | true |
| `radioproteção` | Plano de Radioproteção — VISA / CNEN | medio | RDC nº 611/2022 · **Renovação:** Conforme licença local | true |
| `registro_pj_crbio` | Registro da Pessoa Jurídica no CRBio/CRBM — CRBio / CRBM — Conselho Regional de Biomedicina | medio | Lei nº 6.684/1979; Decreto nº 88.439/1983 · **Renovação:** Anuidade anual | true |
| `registro_pj_crefito` | Registro da Pessoa Jurídica no CREFITO — CREFITO — Conselho Regional de Fisioterapia e Terapia Ocupacional | alto | Lei nº 6.316/1975; COFFITO Res. nº 139/1992; Res. nº 37/1984, art. 23 · **Renovação:** Anuidade anual | false |
| `registro_pj_crf` | Registro da Pessoa Jurídica no CRF — CRF — Conselho Regional de Farmácia | alto | Lei nº 3.820/1960, arts. 22 e 24; Lei nº 6.839/1980, art. 1º; CFF Res. nº 14/2024, art. 43 · **Renovação:** Anuidade anual | false |
| `registro_pj_crm` | Registro da Pessoa Jurídica no CRM — CRM — Conselho Regional de Medicina | alto | Lei nº 3.268/1957; CFM Res. nº 2.056/2013; CFM Res. nº 2.147/2016 · **Renovação:** Anuidade anual | true |
| `registro_pj_cro` | Registro da Pessoa Jurídica no CRO — CRO — Conselho Regional de Odontologia | alto | Lei nº 4.324/1964, art. 13; CFO Res. nº 63/2005, arts. 87 a 92 e 121 · **Renovação:** Anuidade anual | false |
| `registro_produto_anvisa` | Registro de Produto na ANVISA — ANVISA | medio | Lei nº 6.360/1976; RDC ANVISA nº 27/2010 (dispensa por classe) · **Renovação:** 5 anos quando exigido | false |
| `responsavel_tecnico_visa` | Responsável Técnico perante a Vigilância Sanitária — VISA Municipal / Estadual | alto | RDC ANVISA nº 63/2011, art. 14 · **Renovação:** Sem renovação; comunicar substituição | false |
| `sngpc` | SNGPC — Sistema Nacional de Gerenciamento de Produtos Controlados — ANVISA | alto | RDC ANVISA nº 22/2014, art. 2º; Portaria SVS/MS nº 344/1998 · **Renovação:** Transmissão mensal | false |
| `telemedicina` | Telemedicina / Telessaúde — habilitação e consentimento — Ministério da Saúde / CFM | medio | Lei nº 14.510/2022 (Lei nº 8.080/1990, art. 26-A); CFM Res. nº 2.314/2022 · **Renovação:** Contínua | false |

## Alimentação e Bebidas

| Chave | Documento / órgão emissor | Peso | Base legal e periodicidade | Presumido |
|---|---|---|---|---|
| `appcc` | APPCC / HACCP — Análise de Perigos e Pontos Críticos — MAPA / ANVISA | medio | Decreto nº 9.013/2017, art. 74, § 1º — autocontrole/APPCC · **Renovação:** Contínuo, com validação periódica | false |
| `bpf` | BPF — Boas Práticas de Fabricação (indústria) — ANVISA | medio | RDC ANVISA nº 275/2002; Portaria SVS/MS nº 326/1997 · **Renovação:** Conforme registro do produto | false |
| `coleta_oleo` | Coleta de Óleo de Fritura Usado — MTR — Prefeitura / Órgão ambiental | baixo | Lei nº 12.305/2010 c/c legislação municipal de resíduos · **Renovação:** Contínua, com comprovação por MTR | true |
| `csi` | CSI — Certificado Sanitário Internacional — MAPA / SIF | medio | Decreto nº 9.013/2017, art. 12, XVI — Certificado Sanitário Internacional · **Renovação:** Por lote ou embarque | false |
| `exames_manipulador` | Exames de Saúde do Manipulador de Alimentos — VISA / MTE | baixo | RDC ANVISA nº 216/2004, itens 4.6.1 e 4.11.8 · **Renovação:** Admissional e periódico | false |
| `licenca_bebida_mapa` | Registro de Bebida no MAPA — MAPA | alto | Decreto nº 12.709/2025, arts. 107, 114 e 226 · **Renovação:** 10 anos | true |
| `limpeza_reservatorio` | Limpeza e Desinfecção de Reservatório de Água — VISA Municipal | medio | RDC ANVISA nº 216/2004, item 4.4.4 · **Renovação:** Semestral | false |
| `manual_bpf_pops` | Manual de Boas Práticas e POPs — ANVISA / VISA Municipal | medio | RDC ANVISA nº 216/2004, itens 4.11.1 a 4.11.4 · **Renovação:** Revisão contínua e versionada | false |
| `notificacao_dta` | Notificação de DTA e Surtos Alimentares — VISA / SVS | medio | Lei nº 6.437/1977, art. 10, VI; Portaria GM/MS nº 217/2023 · **Renovação:** Imediata | false |
| `registro_sif_sie_sim` | Registro do Estabelecimento no SIF / SIE / SIM — MAPA / SIF / SIE / SIM | alto | Decreto nº 9.013/2017 (RIISPOA), arts. 25, 30 e 31 · **Renovação:** Conforme órgão de inspeção | false |
| `rotulagem_alergenos` | Rotulagem e Declaração de Alérgenos — ANVISA / MAPA | medio | RDC ANVISA nº 727/2022, arts. 13 a 15; Lei nº 10.674/2003 · **Renovação:** Atualização a cada mudança de rótulo | false |
| `rt_nutricionista` | Responsável Técnico Nutricionista (UAN) — CFN — Conselho Federal de Nutricionistas | medio | Lei nº 8.234/1991; Res. CFN nº 600/2018 · **Renovação:** Vinculado ao alvará; anuidade | true |

## Indústria, Comércio e Serviços

| Chave | Documento / órgão emissor | Peso | Base legal e periodicidade | Presumido |
|---|---|---|---|---|
| `anp_revenda` | Autorização ANP para Revenda de Combustíveis — ANP — Agência Nacional do Petróleo | alto | Res. ANP nº 948/2023, art. 1º e ss.; Lei nº 9.847/1999 · **Renovação:** Caráter precário; manutenção dos requisitos | true |
| `crea_art` | Registro no CREA e ART por Obra/Serviço — CREA / CONFEA | alto | Lei nº 5.194/1966, art. 59; Res. CONFEA nº 1.025/2009 · **Renovação:** Registro anual; ART por obra ou serviço | false |
| `exercito_cr` | CR/TR — Exército para Produtos Controlados — Exército Brasileiro / DFPC | alto | Normas DFPC — Portaria C Ex nº 2.566/2025 · **Renovação:** 24 meses; revalidar com 90 dias de antecedência | true |
| `nr12` | NR-12 — Segurança de Máquinas e Equipamentos — Ministério do Trabalho e Emprego (MTE) | alto | NR-12 — Portaria MTP nº 1.467/2022 — segurança de máquinas · **Renovação:** Revisão quando houver alteração de máquinas/processos | true |
| `nr13` | NR-13 — Caldeiras, Vasos de Pressão e Tubulações — Ministério do Trabalho e Emprego (MTE) | alto | NR-13 — caldeiras, vasos de pressão e tubulações · **Renovação:** Inspeções periódicas conforme categoria | true |
| `nr20` | NR-20 — Inflamáveis e Combustíveis — Ministério do Trabalho e Emprego (MTE) | alto | NR-20 — inflamáveis e combustíveis · **Renovação:** Análise de risco, prontuário e treinamento periódico | true |
| `nr33_nr35` | NR-33 / NR-35 — Espaços Confinados e Trabalho em Altura — Ministério do Trabalho e Emprego (MTE) | alto | NR-33 (espaços confinados) e NR-35 (trabalho em altura) · **Renovação:** Autorização anual; NR-35 a cada 2 anos | true |
| `pf_clf` | CLF — Polícia Federal para Produtos Químicos Controlados — Polícia Federal | alto | Lei nº 10.357/2001; Decreto nº 4.262/2002; Portaria MJSP nº 240/2019 · **Renovação:** 12 meses | true |

## Transportes e Logística

| Chave | Documento / órgão emissor | Peso | Base legal e periodicidade | Presumido |
|---|---|---|---|---|
| `aet` | AET — Autorização Especial de Trânsito — DNIT / ANTT | baixo | Res. CONTRAN nº 882/2021; Lei nº 9.503/1997 (CTB) · **Renovação:** Por viagem (carga indivisível) | true |
| `antt_perigosos` | ANTT — Autorização para Transporte de Produtos Perigosos — ANTT | alto | Res. ANTT nº 5.947/2021; Lei nº 10.233/2001 · **Renovação:** Por veículo/registro; treinamento periódico | true |
| `dte_ciot` | DT-e, CIOT e MDF-e — documentos de transporte — ANTT / SEFAZ | alto | Lei nº 11.442/2007, arts. 5º-A, 6º-A e 11 · **Renovação:** Por operação | false |
| `rntrc` | RNTRC — Registro Nacional de Transportadores Rodoviários de Cargas — ANTT | alto | Lei nº 11.442/2007, art. 2º; Lei nº 15.485/2026 · **Renovação:** Revalidação anual | false |
| `seguros_carga` | Seguros RCTR-C, RC-DC e RC-V — ANTT / Seguradora | medio | Lei nº 11.442/2007, art. 13 · **Renovação:** Apólice anual | false |

## Agronegócio / Pet

| Chave | Documento / órgão emissor | Peso | Base legal e periodicidade | Presumido |
|---|---|---|---|---|
| `car` | CAR — Cadastro Ambiental Rural — SICAR / Órgão ambiental estadual | medio | Lei nº 12.651/2012, art. 29; Decreto nº 7.830/2012 · **Renovação:** Inscrição única; atualização quando necessária | false |
| `controle_zoonoses` | Controle de Zoonoses / Notificação Compulsória — SVS/MS e VISA | alto | Lei nº 6.259/1975; Portaria GM/MS nº 5/2017 — notificação compulsória · **Renovação:** Contínua / notificação imediata | true |
| `gta` | GTA — Guia de Trânsito Animal — Defesa Agropecuária Estadual / MAPA | alto | IN MAPA nº 9/2021, art. 7º (cães e gatos: atestado e antirrábica) · **Renovação:** Por lote ou viagem | false |
| `licenca_estabelecimento_veterinario` | Licença de Estabelecimento de Produtos Veterinários — MAPA / SDA | alto | Decreto nº 5.053/2004, art. 4º, § 1º · **Renovação:** Anual | false |
| `licenca_importacao_exportacao` | Licença de Importação / Exportação — MAPA / SDA / SIF / ANVISA | alto | Decreto nº 9.013/2017; Decreto nº 5.053/2004; INs MAPA · **Renovação:** Por operação | true |
| `livro_registro_medicamentos` | Livro de Registro de Medicamentos Veterinários — MAPA / Defesa Agropecuária Estadual | medio | Decreto nº 5.053/2004, art. 20 c/c normas estaduais de defesa agropecuária · **Renovação:** Escrituração contínua | true |
| `receituario_agronomico` | Receituário Agronômico — Conselho Regional de Engenharia e Agronomia | alto | Lei nº 14.785/2023, art. 22, §§ 3º a 5º · **Renovação:** Por prescrição/aplicação | false |
| `registro_agrotoxico_empresa` | Registro de Agrotóxico e da Empresa (MAPA/IBAMA/ANVISA) — MAPA / IBAMA / ANVISA | alto | Lei nº 14.785/2023, arts. 3º e 21 · **Renovação:** Conforme ato de registro | false |
| `registro_estabelecimento_racao` | Registro de Estabelecimento de Alimentação Animal — MAPA / SDA / DIPOA | alto | Lei nº 6.198/1974; Decreto nº 12.031/2024, arts. 12 e 23 · **Renovação:** Validade indeterminada (cancelamento por inatividade) | false |
| `registro_ibama_fauna` | Autorização IBAMA para Fauna Silvestre — IBAMA / Órgão ambiental estadual | medio | Lei nº 9.605/1998, art. 29; IN IBAMA nº 7/2015 · **Renovação:** Por criadouro ou atividade | true |
| `registro_inseminacao_mapa` | Registro MAPA de Sêmen e Embriões — MAPA / SDA | alto | Lei nº 15.021/2024; Portarias SDA/MAPA nº 1.141/2024, 1.152/2024 e 1.204/2024 · **Renovação:** Conforme norma específica | false |
| `registro_produto_veterinario` | Registro de Produto Veterinário no MAPA — MAPA / SDA | alto | Decreto-Lei nº 467/1969; Decreto nº 5.053/2004, art. 24 · **Renovação:** Registro por produto; conforme norma | false |
| `supressao_vegetacao` | Autorização de Supressão de Vegetação — Órgão ambiental estadual | alto | Lei nº 12.651/2012, art. 26 · **Renovação:** Eventual, vinculada ao empreendimento | false |
| `transporte_animais_vivos` | Adequação de Veículo para Transporte de Animais Vivos — CONTRAN / DETRAN / Defesa Agropecuária | medio | Res. CONTRAN nº 675/2017; IN MAPA nº 56/2008 · **Renovação:** Por veículo ou viagem | false |
| `vacinacao_antirrabica` | Vacinação Antirrábica Obrigatória — SVS/MS e órgãos estaduais/municipais | alto | Lei nº 6.259/1975; Decreto nº 78.231/1976 · **Renovação:** Anual (campanha) | true |

## Veterinária

| Chave | Documento / órgão emissor | Peso | Base legal e periodicidade | Presumido |
|---|---|---|---|---|
| `crmv` | Registro da Pessoa Jurídica no CRMV — CRMV — Conselho Regional de Medicina Veterinária | medio | Res. CFMV nº 1.275/2019, art. 12 — multa e pena disciplinar · **Renovação:** Anuidade anual | false |
| `termo_responsabilidade` | Termo de Responsabilidade Técnica — CRMV — Conselho Regional de Medicina Veterinária | medio | Res. CFMV nº 1.275/2019, art. 12 · **Renovação:** Vigência atrelada à ART (máx. 12 meses) | false |

## Sanitária Geral

| Chave | Documento / órgão emissor | Peso | Base legal e periodicidade | Presumido |
|---|---|---|---|---|
| `alvara_sanitario` | Licença ou Alvará Sanitário — VISA Municipal / Estadual (ANVISA) | alto | Res. SES/RJ nº 1.822/2019, art. 1º · **Renovação:** Anual (varia por município) | false |
| `contrato_rss` | Contrato de Coleta de RSS — Empresa licenciada / VISA | medio | RDC nº 222/2018, art. 6º, XI · **Renovação:** Conforme validade contratual | false |
| `pgrss` | Plano de Gerenciamento de Resíduos de Serviços de Saúde (PGRSS) — Estabelecimento de saúde / VISA | alto | RDC nº 222/2018, art. 5º, § 1º — exigência para emissão da licença sanitária · **Renovação:** Revisão quando houver mudança de processo | false |

## Princípios de peso regulatório adotados

- **alto**: interdição, lacre, cassação ou multa grave — ex.: alvará sanitário, AVCB, licença ambiental, PGRSS, AFE, CNES, registros PJ em conselhos, PGR/NR-1, RNTRC, GTA, registro de produtos.
- **medio**: sanção relevante, bloqueio operacional ou passivo — ex.: CNDs, PCMSO/CIPA, boas práticas, CTF/TCFA/RAPP, rotulagem, CAR, seguros de carga.
- **baixo**: boa prática ou documento acessório sem consequência legal direta — ex.: potabilidade da água (legado), coleta de óleo, livro de ocorrências, ISO, AET.

## Referências oficiais consultadas

- [Planalto — legislação federal](https://www.planalto.gov.br/ccivil_03/leis/)
- [ANVISA — legislação de serviços de saúde](https://www.gov.br/anvisa/pt-br/assuntos/servicosdesaude/legislacao)
- [MAPA — produtos de origem animal](https://www.gov.br/agricultura/pt-br/assuntos/inspecao/produtos-animal/legislacao)
- [IBAMA — licenciamento e TCFA](https://www.gov.br/ibama/pt-br/servicos/taxas/tcfa/sobre-a-tcfa)
- [MTE — normas regulamentadoras](https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadoras-vigentes)
- [CFMV — resoluções](https://manual.cfmv.gov.br/)
- [ANTT — RNTRC](https://www.gov.br/antt/pt-br/assuntos/cargas/rntrc-1)
- [ANP — revenda de combustíveis](https://www.gov.br/anp/pt-br/assuntos/distribuicao-e-revenda/revendedor/informacoes-uteis)
- [CNEN — segurança radiológica](https://www.gov.br/cnen/pt-br)
