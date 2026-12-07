import { v } from "convex/values";

/**
 * Tipos de estabelecimento aceitos pelo sistema.
 *
 * Os dois primeiros (`veterinaria` e `sanitaria`) são os valores legados e
 * permanecem intactos para garantir retrocompatibilidade com os dados já
 * cadastrados. Os demais cobrem saúde humana, alimentação, indústria/comércio,
 * transportes e agronegócio/pet.
 */
export const tipoEstabelecimentoValidator = v.union(
  // Legados — não remover nem renomear
  v.literal("veterinaria"),
  v.literal("sanitaria"),

  // Saúde humana
  v.literal("clinica_medica"),
  v.literal("clinica_odontologica"),
  v.literal("estetica_biomedicina"),
  v.literal("laboratorio"),
  v.literal("farmacia"),
  v.literal("fisioterapia"),

  // Alimentação e bebidas
  v.literal("restaurante"),
  v.literal("padaria"),
  v.literal("acougue"),
  v.literal("supermercado"),
  v.literal("industria_alimentos"),

  // Indústria, comércio e serviços gerais
  v.literal("oficina"),
  v.literal("transportadora"),
  v.literal("industria"),
  v.literal("comercio_servicos"),
  v.literal("posto_combustiveis"),

  // Agronegócio / Pet / Agropecuária
  v.literal("agropecuaria"),
  v.literal("agroindustria"),
  v.literal("pet_shop"),
);
