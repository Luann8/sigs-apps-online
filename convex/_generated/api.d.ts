/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as estabelecimentos from "../estabelecimentos.js";
import type * as eventos from "../eventos.js";
import type * as http from "../http.js";
import type * as inspecoes from "../inspecoes.js";
import type * as licencas from "../licencas.js";
import type * as tiposEstabelecimento from "../tiposEstabelecimento.js";
import type * as usuarios from "../usuarios.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  estabelecimentos: typeof estabelecimentos;
  eventos: typeof eventos;
  http: typeof http;
  inspecoes: typeof inspecoes;
  licencas: typeof licencas;
  tiposEstabelecimento: typeof tiposEstabelecimento;
  usuarios: typeof usuarios;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
