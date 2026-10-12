# Arch Wizard

Guided Arch Linux installation walkthroughs with device checks, disk-risk explanations, and offline reference material.

**Status:** Multi-implementation installation guide  
**Built with:** C# / Avalonia, Go, Flutter, HTML

[Project guide](docs/PROJECT_GUIDE.md) · [Every file explained](docs/FILE_GUIDE.md) · [Licenses and dependencies](docs/LICENSE_REVIEW.md)

## Start here

- [PROJECT_NOTES.md](PROJECT_NOTES.md) — Preserved detailed setup, usage, architecture, and development notes from the earlier README.
- [apps](apps) — Separate application variants
- [offline-sources](offline-sources) — Project entry point and supporting files

[Detailed setup, usage, and development notes](PROJECT_NOTES.md) preserve the previous project documentation.

## Repository layout

| Path | Role |
| --- | --- |
| [LICENSES/](LICENSES/) | Component license texts (2 tracked entries). |
| [apps/](apps/) | Separate application variants (86 tracked entries). |
| [docs/](docs/) | Project documentation, decisions, and reference material (10 tracked entries). |
| [iso/](iso/) | Project-specific iso components (1 tracked entries). |
| [offline-sources/](offline-sources/) | Project-specific offline-sources components (10 tracked entries). |
| [vm/](vm/) | Project-specific vm components (1 tracked entries). |

## Scope and current limits

The app variants and archived ArchWiki material have separate dependency and documentation licenses. Disk operations require careful review of the selected device.

## License

Original project code retains **MIT** terms in [LICENSE](LICENSE). Third-party libraries, media, data, models, and tools retain their own terms. See the [license review](docs/LICENSE_REVIEW.md) and [dependency inventory](docs/DEPENDENCIES.csv).
