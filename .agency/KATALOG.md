# Auswahlgrundlage

Geprüfter Snapshot mit 283 Rollen in 18 Quellbereichen. Die rekursiv erfassten Markdown-Quelldateien wurden vor der Auswahl gegen die Git-Blob-IDs geprüft. Die Installation beschränkt sich auf die in roles.lock.json genannten Profile. Beispiele, Strategiepapiere und konvertierte Ausgaben zählen separat.

| Quellbereich | Profile |
|---|---:|
| academic | 6 |
| design | 10 |
| engineering | 66 |
| finance | 5 |
| game-development | 21 |
| gis | 13 |
| healthcare | 3 |
| marketing | 37 |
| paid-media | 7 |
| product | 6 |
| project-management | 7 |
| research | 1 |
| sales | 9 |
| security | 12 |
| spatial-computing | 6 |
| specialized | 59 |
| support | 6 |
| testing | 9 |

## Integrationen

Die Spalte Ziel zeigt den vom Katalog vorgesehenen Mechanismus. Installation und Laufzeitunterstützung hängen vom gewählten Client ab.

| Client | Format | Ziel | Geltungsbereich |
|---|---|---|---|
| Claude Code | identity | Einzelprofil | Projekt, Benutzer |
| Codex | codex-toml | Einzelprofil | Projekt, Benutzer |
| Gemini CLI | gemini-md | Einzelprofil | Projekt, Benutzer |
| GitHub Copilot | identity | Einzelprofil | Projekt, Benutzer |
| Qwen Code | qwen-md | Einzelprofil | Projekt, Benutzer |
| Cursor | cursor-mdc | Einzelprofil | Projekt |
| opencode | opencode-md | Einzelprofil | Projekt, Benutzer |
| Osaurus | skill-md | Einzelprofil | Benutzer |
| Aider | aider-conventions | Sammeldatei | Projekt |
| Antigravity | skill-md | Einzelprofil | Projekt, Benutzer |
| Kimi | kimi-agent | Einzelprofil | Benutzer |
| OpenClaw | openclaw-workspace | Einzelprofil | Benutzer |
| Windsurf | windsurf-rules | Sammeldatei | Projekt |
| Hermes | hermes-router-plugin | Plugin | Benutzer |
| Mistral Vibe | vibe-toml | Einzelprofil | Projekt, Benutzer |
| ZCode | zcode-md | Einzelprofil | Projekt, Benutzer |
| DeepSeek Harness | skill-md | Einzelprofil | Projekt, Benutzer |

Claude Code und Copilot nutzen das Markdown-Quellformat. Für Codex erzeugt der offizielle Konverter pro Rolle eine TOML-Datei mit Name, Beschreibung und dem vollständigen Anweisungstext. Das CLI-Installationsbeispiel installiert benutzerweit. Hier liegen die ausgewählten Profile projektlokal unter `.codex/agents/`. Das ergänzende MCP-Memory-Beispiel ist eine optionale Speicheranbindung und kein weiterer Rollen-Client.

[Quellbereiche](https://github.com/msitarzewski/agency-agents/blob/8ae6164602c95ca78828b148b9052460ee426885/divisions.json) · [Installationskatalog](https://github.com/msitarzewski/agency-agents/blob/8ae6164602c95ca78828b148b9052460ee426885/tools.json) · [Codex-Anleitung](https://github.com/msitarzewski/agency-agents/blob/8ae6164602c95ca78828b148b9052460ee426885/integrations/codex/README.md) · [Konverter](https://github.com/msitarzewski/agency-agents/blob/8ae6164602c95ca78828b148b9052460ee426885/scripts/convert.sh) · [Integrationen](https://github.com/msitarzewski/agency-agents/blob/8ae6164602c95ca78828b148b9052460ee426885/integrations/README.md)
