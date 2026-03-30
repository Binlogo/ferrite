# Ferrite — Development Guide

## What This Project Is
Ferrite is a CLI design skill pack for Rust developers. It teaches AI assistants
to produce intentional, production-grade terminal output. Think of it as
`impeccable` (github.com/pbakaus/impeccable) but for Rust CLIs instead of web UIs.

## Repository Architecture
- `source/` — single source of truth for all skill content
- `scripts/build.js` — transforms source into provider-specific directories
- Provider dirs (`.claude/`, `.cursor/`, etc.) — GENERATED, do not edit directly

## Development Rules
- NEVER edit provider directories directly — always edit `source/` then run `node scripts/build.js`
- All Rust code examples must be complete and runnable, no pseudocode
- Every `DO`/`DON'T` rule must be specific and testable, not vague
- Anti-patterns must name the exact symptom (crate, function, output string)
- Code examples use: clap v4 derive, indicatif, dialoguer, console, anyhow, thiserror

## Adding a New Command
1. Create `source/commands/<name>.md` with YAML frontmatter (`user-invocable: true`)
2. Run `node scripts/build.js`
3. Update README.md command table
4. Update command count in README tagline

## Code Example Standards
- All examples must compile (mentally verify against current crate APIs)
- Use `use` imports at top of each example
- Show realistic variable names, not `foo`/`bar`
- Error handling must use `?` operator and `anyhow::Result`
- Never use `.unwrap()` in examples except with explicit comment explaining why

## Writing Style for Skill Content
- DO/DON'T rules: specific and falsifiable, not "use good names"
- Anti-patterns: name the exact bad pattern, not just "avoid bad code"
- Examples: show both bad and good versions for maximum clarity
- Tone: direct, opinionated, like a senior engineer doing code review
