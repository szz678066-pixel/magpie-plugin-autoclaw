import * as __orig from "./index.mjs";
import { wrapPluginModule } from "./wrap-chrome-oauth.mjs";
const __wrapped = wrapPluginModule(__orig, { namespace: "autoclaw" });
export const AutoclawAuthPlugin = __wrapped["AutoclawAuthPlugin"];
export const AutoclawCnAuthPlugin = __wrapped["AutoclawCnAuthPlugin"];
export const _internal = __wrapped["_internal"];
