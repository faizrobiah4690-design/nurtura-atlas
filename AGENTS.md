# Abi Ummi (Nurtura Atlas) — Lean Agent Guide (<40 lines)

## 1. Folder Map
- `src/`: React + TypeScript + Vite frontend (`index.html`, `public/`).
- `wrangler.jsonc`: Cloudflare Workers deployment config.
- `DESIGN.md`, `style.json`: Design tokens & typography (`Newsreader`, `Plus Jakarta Sans`, `Amiri`).
- `scripts/`: Repo build/maintenance utilities.

## 2. Verify & Zero-Token Ship
- **Verify:** `npm run typecheck` (`tsc --noEmit`) and `npm run build` (`tsc -b && vite build`).
- **Preview:** `npm run preview` (`--port 4173 --strictPort`, kill right after check).
- **Ship (0 LLM tokens):** `node "C:\Users\sklei\.gemini\config\plugins\lean-studio\scripts\ship.mjs" --cwd "." --msg "<msg>" --push` (add `--deploy` for `wrangler deploy`).
- **Cloudflare Skills:** Re-enable temporarily only when editing Workers bindings (`agy plugin enable cloudflare`, disable when done).

## 3. Model & Workflow Routing
- Plan/architecture: **Gemini 4 Neon (High)**.
- Implementation: **Orchestrator (Neon)** or **Neon Medium** + `agy-fast` batched edits.
- Audits/QA: `run_workflow` (`repo-audit-workflow.py` on `flash`) — **no `/swarm /goal`**.

## 4. Hard Invariants
- Zero secrets committed (`wrangler.jsonc` bindings only; secrets via `wrangler secret`).
- Preserve `DESIGN.md` / `style.json`, RTL/Arabic (`Amiri`) rendering, and `390x844` mobile layout.
- 1 browser tab max, 0 lingering dev servers, D-drive only.
