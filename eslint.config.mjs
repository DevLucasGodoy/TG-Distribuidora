import { defineConfig, globalIgnores } from "eslint/config";
import next from "eslint-config-next";

export default defineConfig([
  // old/ é o site PHP antigo, só referência (ver CLAUDE.md).
  globalIgnores(["old/**", "graphify-out/**"]),
  { extends: [...next] },
]);
