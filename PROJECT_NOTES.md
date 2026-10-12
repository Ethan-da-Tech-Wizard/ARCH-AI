<h1 align="center">Arch Wizard</h1>
<p align="center"><b>A friendly, safety-first walkthrough for installing Arch Linux.</b></p>
<p align="center">
<img alt="License" src="https://img.shields.io/badge/license-MIT-blue">
<img alt="Platforms" src="https://img.shields.io/badge/apps-C%23%20%7C%20Go%20%7C%20Flutter-informational">
<img alt="Offline" src="https://img.shields.io/badge/works-offline-success">
</p>

Arch Linux is powerful, but the install is intimidating. Arch Wizard turns it into a guided, click-through experience that explains each step, maps your disks and devices, and gates risky actions behind clear safety checks, so you do not wipe the wrong drive.

## Highlights

- **Guided walkthrough:** plain-language steps instead of a wall of wiki pages.
- **Safety wizard:** setup profile, device mapping and disk-risk gates before anything destructive.
- **Offline friendly:** bundles a lite copy of the Arch Wiki so it works without a connection.
- **No account, no admin rights, no installer** for the browser version.
- **Several implementations:** C# (Avalonia), Go, Flutter and the original legacy browser app.

## Repository map

| Path | What lives there |
|---|---|
| `apps/arch-wizard-csharp` | C# desktop app |
| `apps/arch-wizard-go` | Go implementation |
| `apps/arch-wizard-flutter` | Flutter implementation |
| `apps/arch-wizard-legacy` | Original single-page browser walkthrough |
| `offline-sources/arch-wiki-lite` | Offline Arch Wiki excerpts |
| `docs/` | Safety wizard plan, Avalonia migration plan, VM test plan and run log |
| `SOURCE_UPDATE_PROCESS.md` | How to re-check official Arch sources |

## Getting started

Open the app folder you want and follow its own build notes. For the quickest look, open the legacy walkthrough in any browser:

```sh
cd apps/arch-wizard-legacy
xdg-open index.html
```

## Safety first

The wizard is designed around one rule: never touch a disk the user has not clearly confirmed. See [docs/safety_wizard_implementation_plan.md](docs/safety_wizard_implementation_plan.md) for the full design and [docs/vm_test_plan.md](docs/vm_test_plan.md) for how it is tested in virtual machines.

## License

Released under the [MIT License](LICENSE).

<sub>Arch Linux is a trademark of its respective owners. This is an independent community project.</sub>
