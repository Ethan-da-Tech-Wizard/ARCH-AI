# Arch Wizard

Guided Arch Linux installation walkthroughs with device checks, disk-risk explanations, and offline reference material.

**Status:** Multi-implementation installation guide  
**Built with:** C# / Avalonia, Go, Flutter, HTML

## Reading order

1. Read the root README for project purpose and setup navigation.
2. Follow the entry points below to find the implementation.
3. Use the file guide to locate individual modules, tests, assets, and configuration.
4. Check component licenses before redistributing dependencies or assets.

## Important paths

- [PROJECT_NOTES.md](../PROJECT_NOTES.md) — Preserved detailed setup, usage, architecture, and development notes from the earlier README.
- [apps](../apps) — Separate application variants
- [offline-sources](../offline-sources) — Project-specific components

## Structure

| Path | Role |
| --- | --- |
| [LICENSES/](../LICENSES/) | Component license texts (2 tracked entries). |
| [apps/](../apps/) | Separate application variants (86 tracked entries). |
| [docs/](../docs/) | Project documentation, decisions, and reference material (10 tracked entries). |
| [iso/](../iso/) | Project-specific iso components (1 tracked entries). |
| [offline-sources/](../offline-sources/) | Project-specific offline-sources components (10 tracked entries). |
| [vm/](../vm/) | Project-specific vm components (1 tracked entries). |

## Scope

The app variants and archived ArchWiki material have separate dependency and documentation licenses. Disk operations require careful review of the selected device.

## Maintaining the guide

The file catalog is a source-inspection snapshot, not proof that every runtime path works. Update it when moving files or changing module responsibilities. The 2026-10-12 documentation review did not run every application, deploy services, or validate all historical performance claims.
