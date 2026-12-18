# Frontend Modern Web Guidance improvements
Branch: main | Delivery: local implementation, no commit requested | Test runner: pnpm

## Specs

### S1 — Authorized scope
User request: "Dirige al modelo de Ollama Qwen local para aplicar los cambios encontrados en la auditoría"

Apply the previously identified frontend improvements in this Vue/Vite project. Keep the existing visual language and behavior unless the audit finding requires a change. Do not modify backend behavior or unrelated files.

### S2 — Document and SPA accessibility
Set the document language to Spanish, update the document title when routes change using the existing route metadata, avoid nested `<main>` landmarks, and provide distinguishable navigation names.

### S3 — Forms and feedback
Improve shared form controls so IDs are stable per instance, visible labels remain the accessible names, errors are associated with controls, invalid state is exposed, personal fields support autocomplete, and asynchronous success/error feedback is announced.

### S4 — Modal and mobile navigation accessibility
Modernize the shared modal with the native dialog pattern where compatible with the current Vue architecture, preserving close behavior and focus restoration. Improve mobile navigation state, labeling, Escape dismissal, and completeness without changing desktop navigation.

### S5 — Image and loading performance
Add dimensions and appropriate loading/prioritization metadata to relevant images, improve carousel alternative text, and add resource hints for the existing external font origins without introducing new dependencies.

### S6 — Modern JavaScript findings
Replace the three legacy array-copy/reverse patterns reported by `modern-web-guidance legacy-scan` with `findLast`/`toSorted` equivalents while preserving ordering and behavior.

### S7 — Verification
Run `pnpm run type-check`, `pnpm test -- --run`, and `pnpx modern-web-guidance@latest legacy-scan . --json`. Report any unavailable or failing checks honestly.

### S8 — Loading and bundle performance
User request: "Orquesta a qwent para aplicar las mejoras de carga y rendimiento"

Reduce the initial JavaScript payload by splitting route-level code and deferring non-critical feature dependencies where safe. Preserve route behavior, authentication guards, and existing public URLs. Do not add dependencies or change backend behavior.

## Tasks

- T1 (S2): inline — update document metadata, route title handling, landmarks, and navigation labels. Status: complete. Commit: none.
- T2 (S3): inline — improve shared controls and form feedback/autocomplete. Status: complete. Commit: none.
- T3 (S4): inline — improve modal and mobile navigation. Status: complete. Commit: none.
- T4 (S5): inline — improve image metadata, carousel alternatives, and font hints. Status: complete. Commit: none.
- T5 (S6): inline — apply deterministic modern JavaScript replacements. Status: complete. Commit: none.
- T6 (S7): inline — run verification and inspect the diff. Status: complete. Commit: none.
- T7 (S8): inline — split route and feature loading, then measure the production build. Status: complete. Commit: none.

## Log

L1: "Dirige al modelo de Ollama Qwen local para aplicar los cambios encontrados en la auditoría"
L2: Audit evidence: `pnpx modern-web-guidance@latest legacy-scan . --json` reported 3 findings; `pnpm run type-check` passed; Vitest passed 20 tests; no source files were changed by the audit.
L3: Local Ollama Qwen was invoked for a conservative file-by-file implementation review. It recommended preserving the custom modal unless swapping to native `<dialog>` was proven architecture-safe; implementation therefore retained the API and added inert background semantics, improved labeling, and focus behavior.
L4: Verification: `pnpm run type-check` passed; `pnpm test -- --run` passed 20/20; `pnpm run build` passed with Vite's existing-style warning that the main JS chunk is 662.45 kB; `pnpx modern-web-guidance@latest legacy-scan . --json` returned 0 findings; `git diff --check` passed. Qwen's diff review returned `SIN BLOCKERS`.
L5: The follow-up request authorizes loading and bundle performance improvements; preserve the existing uncommitted frontend changes while adding only the new performance scope.
L6: T7 implementation changed every route component import in `src/router/index.ts` to a dynamic import without changing paths, names, guards, or metadata. Verification passed: `pnpm run type-check`, `pnpm test -- --run` (20/20), and `pnpm run build`. The build now emits route chunks including `HomeView` (180.99 kB), `FormularioView` (53.19 kB), and `AdminLayout` (6.68 kB), instead of placing all route views in the initial JavaScript chunk.
