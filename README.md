# Ferrite

*The terminal design vocabulary Rust CLIs were missing.*

## Why Ferrite?

AI is good at making CLIs that compile. It is much worse at making CLIs that feel intentional.

Ferrite exists to fight AI CLI slop:

- undifferentiated `println!` walls where every line screams at the same volume
- vague, stressful errors that tell users nothing useful under pressure
- decorative spinners, color noise, and prompt flows that break in CI or pipes

## What's Included

Ferrite ships with:

- **1 core skill**: [`cli-design`](source/skills/cli-design/SKILL.md)
- **6 reference guides** covering output hierarchy, colors, interaction, progress, errors, and CLI writing
- **12 commands** for auditing, polishing, hardening, scaffolding, and reviewing Rust CLIs
- **4 generated provider packs** for Claude Code, Cursor, Gemini CLI, and Codex CLI

## The Skill: `cli-design`

[`source/skills/cli-design/SKILL.md`](source/skills/cli-design/SKILL.md) is Ferrite's main entry point. It teaches an assistant how to design Rust CLI and TUI output with stronger hierarchy, calmer progress feedback, safer interaction patterns, and more actionable errors.

## 12 Commands

| Command | What it does | When to use |
| --- | --- | --- |
| `audit` | Diagnoses a CLI against Ferrite's design rules without editing code | When you want a structured assessment first |
| `polish` | Applies a final quality pass to messaging and presentation | When the CLI works and needs refinement |
| `critique` | Reviews the CLI conceptually from a product-design angle | When you want judgment, not just lint |
| `normalize` | Centralizes symbols, colors, and output helpers into shared tokens | When styles have drifted across files |
| `harden` | Rebuilds error handling around typed errors and exit codes | When failures feel improvised or unsafe |
| `silence` | Removes filler output and protects pipe-safe stdout | When the CLI is too chatty |
| `animate` | Improves `indicatif` usage and long-running feedback | When progress UI is weak or misleading |
| `interact` | Refines prompts, defaults, validation, and `--yes` flows | When interactive UX needs work |
| `clarify` | Rewrites `clap` help text to explain effect and timing | When help output reads like internal labels |
| `teach-ferrite` | Captures project-specific CLI context in `.ferrite.md` | When starting work in a new codebase |
| `scaffold` | Generates a Ferrite-aligned Rust CLI starting point | When building a new CLI from scratch |
| `review` | Performs a holistic senior-level review of the CLI | When you want an opinionated overall assessment |

## Anti-Patterns

Ferrite is designed to catch the fingerprints of AI-generated CLI output:

- raw `anyhow` chains or `Debug` dumps shown to end users
- `println!` used for errors instead of `eprintln!`
- spinners that leave debris in scrollback or fake progress percentages
- vague help text like `Run build` or errors like `Something went wrong`
- every line colored until nothing stands out
- tools that hang on stdin in CI because terminal checks are missing

## Installation

Primary via `skills`:

```bash
npx skills add Binlogo/ferrite
```

This follows the `skills.sh` install pattern documented at https://skills.sh/docs.

What users get:

- the Ferrite skill pack installed through the `skills` CLI
- the `cli-design` skill plus its command/reference files
- a repository layout that can still be rebuilt locally from `source/` via `node scripts/build.js`

Manual fallback:

1. Clone this repository.
2. Copy the generated provider directory you need (`.claude/`, `.cursor/`, `.gemini/`, or `.codex/`).
3. Place `skills/cli-design/` into your tool's local skills directory.
4. Treat `source/` as the editable source of truth and rerun `node scripts/build.js` after changes.

## Usage

### 1. Audit then harden

```text
/audit
/harden
/polish
```

Use this chain when a CLI already exists but errors, output, and help text need to be brought up to production quality.

### 2. Teach context before deeper work

```text
/teach-ferrite
/critique
/clarify
```

Use this chain when the project has a specific audience or environment that should shape wording and interaction choices.

### 3. Start a new CLI with Ferrite defaults

```text
/scaffold
/animate
/interact
```

Use this chain when bootstrapping a new Rust CLI that should start with strong output patterns instead of bolting them on later.

## Supported Tools

Ferrite builds generated packs for:

- Claude Code
- Cursor
- Gemini CLI
- Codex CLI

## License

Ferrite is licensed under Apache-2.0. The project is also inspired by Anthropic's frontend-design skill and Paul Bakaus's Impeccable project.
