import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";

// `afterEach` is injected by Vitest because `test.globals: true` is set in
// vitest.config.ts; no explicit import is needed. RTL v16 also auto-registers
// its own cleanup under Vitest globals, so this call is defensive (idempotent).
afterEach(() => {
  cleanup();
});
