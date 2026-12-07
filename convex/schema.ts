import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { tipoEstabelecimentoValidator } from "./tiposEstabelecimento";

export default defineSchema({
  estabelecimentos: defineTable({
    nome: v.string(),
    cnpj: v.string(),
    endereco: v.string(),
    telefone: v.optional(v.string()),
    email: v.optional(v.string()),
    responsavel: v.string(),
    crmv: v.optional(v.string()),
    tipo: tipoEstabelecimentoValidator,
    userId: v.string(),
    usuariosIds: v.optional(v.array(v.string())),
  }).index("by_user", ["userId"]),

  licencas: defineTable({
    estabelecimentoId: v.id("estabelecimentos"),
    codigo: v.string(),
    tipoLicenca: v.string(),
    // status: campo legado mantido para retrocompatibilidade
    status: v.string(),
    // situacao: novo campo — estado do ciclo de vida do documento
    // Valores possíveis: em_dia | a_vencer | renovacao_protocolada | vencida | nunca_obtido | suspensa
    situacao: v.optional(
      v.union(
        v.literal("em_dia"),
        v.literal("a_vencer"),
        v.literal("renovacao_protocolada"),
        v.literal("vencida"),
        v.literal("nunca_obtido"),
        v.literal("suspensa"),
      )
    ),
    // protocoloRenovacao: número do protocolo protocolado junto ao órgão
    protocoloRenovacao: v.optional(v.string()),
    dataEmissao: v.string(),
    dataVencimento: v.string(),
    anexoUri: v.optional(v.string()),
    custo: v.optional(v.number()),
    userId: v.string(),
  })
    .index("by_estabelecimento", ["estabelecimentoId"])
    .index("by_user", ["userId"]),

  inspecoes: defineTable({
    licencaId: v.id("licencas"),
    data: v.string(),
    resultado: v.string(),
    observacoes: v.optional(v.string()),
    fiscal: v.string(),
    userId: v.string(),
  }).index("by_licenca", ["licencaId"]),

  eventos: defineTable({
    titulo: v.string(),
    data: v.string(),
    descricao: v.optional(v.string()),
    tipo: v.string(),
    licencaId: v.optional(v.id("licencas")),
    estabelecimentoId: v.optional(v.id("estabelecimentos")),
    concluido: v.boolean(),
    userId: v.string(),
  })
    .index("by_user", ["userId"])
    .index("by_data", ["data"]),

  usuarios: defineTable({
    nome: v.string(),
    email: v.string(),
    senha: v.string(),
    role: v.string(),
    avatar: v.optional(v.string()),
    ativo: v.boolean(),
    status: v.optional(v.union(v.literal("pendente"), v.literal("aprovado"), v.literal("bloqueado"))),
    telefone: v.optional(v.string()),
    orgaoSetor: v.optional(v.string()),
    criadoEm: v.optional(v.string()),
    aprovadoPor: v.optional(v.string()),
    aprovadoEm: v.optional(v.string()),
    podeLerTodos: v.optional(v.boolean()),
    podeEditar: v.optional(v.boolean()),
    solicitouLeitura: v.optional(v.boolean()),
    estabelecimentosIds: v.optional(v.array(v.string())),
  }).index("by_email", ["email"]),
});
