# Mit dem Projektteam arbeiten

Ein Auftrag in Alltagssprache genügt. Nenne das gewünschte Ergebnis und bei Bedarf Grenzen wie „nur prüfen“. Der koordinierende Agent liest den relevanten Projektstand, bestimmt den Abnahmetest und wählt anhand des Arbeitsziels die kleinste geeignete Besetzung. Bei mehreren voneinander abhängigen Ergebnissen übernimmt der **Senior Project Manager** die Planung und Zusammenführung. Ein einzelner Prüfauftrag kann direkt zur passenden Prüfrolle gehen.

## Rollen auswählen

Die Namen entsprechen dem Feld `name` der Projektprofile unter `.codex/agents/`. Die Auswahl richtet sich nach der Bedeutung des Auftrags und der betroffenen Arbeit. Sie funktioniert auch bei deutschen Formulierungen und bei Aufträgen, die mehrere Zeilen der Tabelle berühren.

| Arbeitsziel | Zuständige Profile | Erwarteter Nachweis |
| --- | --- | --- |
| Projekt koordinieren | Senior Project Manager | Teilaufträge, Abhängigkeiten, Abnahmekriterien und zusammengeführtes Ergebnis |
| Hochwertiges Webdesign | UI Designer, bei Markenfragen zusätzlich Brand Guardian | Konkrete Entscheidungen zu Typografie, Bildsprache, Farbe, Abständen und Hierarchie an den Zielgrößen |
| Nutzerführung und Bedienung | UX Architect, bei der Ausarbeitung UI Designer | Durchlauf eines typischen Nutzerwegs samt Tastaturbedienung und Fehlerzuständen |
| Markenidentität | Brand Guardian | Abgleich der Vorschläge mit den freigegebenen Markenreferenzen |
| Frontend umsetzen | Frontend Developer | Geändertes Verhalten über den normalen Einstieg nachgewiesen |
| WebGPU, Shader und Animation | Technical Artist für Shader, VFX und Leistungsbudget, Senior Developer für die Grafiktechnik, Frontend Developer für Einbindung und Interaktionen | Shader und Animation im Zielbrowser prüfen, Fallback ohne GPU und reduzierte Bewegung testen |
| Geschwindigkeit oder Ruckeln | Performance Benchmarker. Umsetzung je nach Befund durch Frontend Developer oder Senior Developer | Vorher/Nachher bei gleicher Route, Hardware, Fenstergröße und Messmethode |
| Architektur und Schnittstellen | Software Architect | Entscheidung mit Abhängigkeiten, Auswirkungen und prüfbaren Annahmen |
| Code prüfen | Code Reviewer | Befunde zum konkreten Diff, Auswirkung und gegebenenfalls Reproduktion |
| Visuelle Endkontrolle | UI Finish-Gate Reviewer | Ist-Aufnahmen von Mobil- und Desktopansicht, nachvollziehbarer Vergleich mit dem Designziel |
| Funktionen testen | Test Automation Engineer | Beobachteter Erfolg oder Fehler pro Nutzerweg und Testumgebung |
| Vercel-Deployment | DevOps Automator, bei Bedarf Test Automation Engineer für Smoke-Tests | Projekt, Zielumgebung, Commit und beobachteter Deployment-Status |
| Wissenschaftliche Literatur auswerten | Research Synthesist, Statistician bei methodischen oder quantitativen Fragen | Suchumfang, Quellenbelege, Fundstellen und Grenzen. Statistische Aussagen am Original prüfen |
| Produkt entwickeln oder Versuch planen | Product Manager für Anforderungen, Experiment Tracker für Versuchsplanung, bei Messauswertung Statistician | Überprüfbare Anforderung, Hypothese, Messgröße und Akzeptanzkriterium. Reale Messdaten gesondert ausweisen |

Für „Prüfe, warum das Intro auf dem Handy ruckelt“ übernimmt der Performance Benchmarker die Messung. Deutet der Befund auf Shaderkosten hin, prüft der Technical Artist die Effekte. Bei Problemen im Rendering-Code untersucht der Senior Developer die Implementierung. Der Zusatz „nur prüfen“ begrenzt alle beteiligten Rollen auf Befunde. Für „Bewerte die Belastbarkeit der Ergebnisse dieser Studien“ zieht der Research Synthesist bei statistischen Aussagen den Statistician hinzu. Bei einem mechanischen Prototyp dokumentiert der Experiment Tracker, welche Herstellung, fachliche Beurteilung oder reale Messung für die Abnahme noch erforderlich ist.

## Zusammenarbeit und Abnahme

1. Gib jedem beauftragten Agenten Ziel, relevanten Stand, erlaubte Änderungen, Eingaben und ein überprüfbares Abnahmekriterium. Benenne Grenzen für Zugriff, Veröffentlichung und externe Dienste. Die Projektprofile beschreiben Expertise und Arbeitsweise. Ihre generischen Beispiele erteilen keine zusätzlichen Rechte.
2. Unterstützt die Laufzeit benannte Profile, starte die gewählte Rolle direkt. Bietet sie nur generische Subagenten, finde die TOML-Datei anhand von `name` und weise jeden Subagenten an, vor Arbeitsbeginn die vollständigen `developer_instructions` daraus zu lesen und für seinen Teilauftrag anzuwenden. Vermerke den verwendeten Modus. Dokumentiere nur tatsächlich gestartete Rollen als ausgeführt.
3. Starte unabhängige Teilaufgaben parallel, soweit Kapazität verfügbar ist. Verteile Schreibarbeit auf getrennte Dateien oder Arbeitskopien. Ein Agent integriert überlappende Änderungen. Berücksichtige in der Reihenfolge, welche Ausgaben ein Folgeauftrag erst benötigt.
4. Übergib die fertige Revision samt Anforderung und Testeingaben an eine **andere Agenteninstanz**, die am geprüften Ergebnis nicht mitgeschrieben hat. Sie prüft lesend am gelieferten Stand und berichtet Befunde mit Datei, Fundstelle, Testausgabe oder Screenshot. Bei reinen Prüfaufträgen darf eine zweite Instanz gezielt kritische Befunde reproduzieren. Bei Korrekturen prüft sie den neuen Stand erneut. Getrennte Instanzen nutzen hier gegebenenfalls denselben Arbeitsbereich und Modelltyp.
5. Fehlen native Subagenten, liest der ausführende Agent die vollständigen gewählten Profile selbst. Er bearbeitet Planung, Ausführung und Prüfung nacheinander. Im Ergebnis kennzeichnet er diese Prüfung als Selbstprüfung. Fehlende Browser, GPU, Originalvolltexte, Geräte oder Zugangsdaten nennt er bei der jeweils betroffenen Aussage.
6. Berichte Ergebnis, ausgeführte Rollen und Modus, durchgeführte Prüfungen mit Belegen sowie offene Punkte. Screenshots, Messwerte, Tests, unabhängige Reviews und Deployments zählen erst nach tatsächlicher Ausführung.

## Myvytamin

Prüfe bei Websiteaufträgen die geltenden Next.js-Anweisungen in der Wurzeldatei. Das Projekt verwendet App Router, React, GSAP und vgpu/WGSL. Lies bei einem Grafikauftrag zuerst die vorhandenen Intro-Komponenten, Shader und Abhängigkeiten. Prüfe die mobile und die Desktopansicht, bei Interaktionen auch Sprachversionen und relevante Eingabegeräte. Die vorhandenen Kommandos `npm run lint`, `npm run typecheck` und `npm run build` decken unterschiedliche Fehlerklassen ab. Für Funktionstests nenne den tatsächlich durchlaufenen Nutzerweg und verwende bei Formularen isolierte Testdaten.

Bei einem reinen Agenten-Setup bleibt der Änderungsumfang auf die Teamkonfiguration beschränkt. Ein Auftrag zur Analyse oder zur Codeänderung erteilt keine Freigabe für ein manuelles Vercel-Deployment. Bei einem ausdrücklichen Deployment-Auftrag prüft der DevOps Automator Zielprojekt und Zielumgebung. Produktion benötigt einen eindeutig auf Produktion bezogenen Auftrag. Die Git-Integration kann nach einem Branch-Push selbstständig eine Vorschau erstellen. Berichte den beobachteten Status und verknüpfe ihn mit dem Commit.

## In weiteren Projekten verwenden

Übernimm `.agency/`, die ausgewählten Dateien aus `.codex/agents/` sowie den markierten Block `agency-team` aus der Wurzeldatei in das Zielrepository. Erhalte dort vorhandene Projektregeln, Lizenzhinweise und bestehende Rollenprofile. Passe den Abschnitt „Myvytamin“ an die vorhandenen Werkzeuge, Eingaben, Tests und Freigabewege des Zielprojekts an. Öffne die Projektwurzel im verwendeten Client und prüfe als ersten Auftrag etwa „Prüfe nur lesend die Testmöglichkeiten und lasse die Befunde unabhängig kontrollieren.“ Die Antwort soll die tatsächlichen Instanzen und Belege erkennen lassen.

Kopiere für wissenschaftliche und interne Entwicklungsprojekte ausschließlich die Teamkonfiguration in ihren jeweiligen Arbeitsbereich. Verwende für Volltexte, personenbezogene Daten, unveröffentlichte Entwürfe und Versuchsdaten einen dafür freigegebenen Speicherort. Dieses öffentliche Website-Repository ist kein Ablageort für derartige Projektinhalte. Halte Nachweise bei ihrer jeweiligen Quelle und kennzeichne den Umfang des Zugriffs auf Volltext, Abstract oder Messdaten.
