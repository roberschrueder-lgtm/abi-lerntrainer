// Probeklausuren, mündliche Probeprüfungen und Klausurtraining.
// Alle Texte und Materialien sind eigens für Übungszwecke geschrieben (keine Original-Abituraufgaben).
// Struktur: {id, s (Fach), kind: "klausur" | "muendlich" | "training", title, meta, min (Minuten), note, sections:[{title, material:[{t, body, audio}], tasks:[{op, text, pts, sol}]}]}
// IDs nicht ändern: daran hängen Notizen und Punkte der Nutzer.
const EX = [

// ===================== ERDKUNDE LK =====================
{id:"ek-k1", s:"ek", kind:"klausur", min:300, title:"Strukturwandel im Ruhrgebiet", meta:"Leistungskurs · Inhaltsfeld 4 · 100 Punkte",
note:"Übungsmaterial: Zahlen sind gerundet und für Übungszwecke vereinfacht. Nicht als Quelle zitieren. Im echten Abitur bekommst du drei Aufgaben zur Auswahl; diese Probeklausur entspricht einer solchen Aufgabe. Atlas bereitlegen. Punkteverteilung zur Orientierung, nicht amtlich.",
sections:[{title:"Material", material:[
{t:"M1 · Das Ruhrgebiet im Überblick", body:`Das Ruhrgebiet liegt im Westen Nordrhein-Westfalens zwischen den Flüssen Ruhr im Süden und Lippe im Norden, im Westen begrenzt durch den Rhein. Mit gut 5 Millionen Einwohnern in 53 Kommunen ist es einer der größten Ballungsräume Europas. Es gibt kein einzelnes Zentrum, sondern mehrere Großstädte wie Dortmund, Essen, Duisburg, Bochum und Gelsenkirchen.
Ab Mitte des 19. Jahrhunderts entwickelte sich die Region auf Grundlage der Steinkohle zum wichtigsten Montanrevier Deutschlands. Kohle und Stahl prägten Wirtschaft, Siedlungsstruktur und Gesellschaft über mehr als 100 Jahre. 2018 schloss mit Prosper-Haniel in Bottrop die letzte Steinkohlenzeche.`},
{t:"M2 · Beschäftigte im deutschen Steinkohlenbergbau (gerundet; der größte Teil arbeitete im Ruhrgebiet)", body:`1960: ca. 500.000
1970: ca. 240.000
1990: ca. 130.000
2000: ca. 58.000
2018: Ende des Steinkohlenbergbaus in Deutschland`},
{t:"M3 · Anteile der Wirtschaftssektoren an den Beschäftigten im Ruhrgebiet (gerundet)", body:`              1970     heute
Primär:        2 %      < 1 %
Sekundär:     58 %      ca. 20 %
Tertiär:      40 %      ca. 80 %

Zum Vergleich: Die Arbeitslosenquote liegt im Ruhrgebiet seit Jahrzehnten über dem Landesdurchschnitt von NRW, in einzelnen Städten des nördlichen Ruhrgebiets wie Gelsenkirchen besonders deutlich.`},
{t:"M4 · Neue Säulen: Logistik, Wissen, Digitalisierung (Zeitungsbericht, gekürzt)", body:`Wo früher Fördertürme standen, stehen heute oft Hallen: Auf ehemaligen Zechen- und Stahlflächen haben sich zahlreiche Logistikzentren angesiedelt, darunter große Versandlager von Onlinehändlern. Die Lage ist ideal: dichtes Autobahnnetz, Rhein und Kanäle, Bahnanschluss und rund 30 Millionen Menschen in wenigen Stunden Lkw-Fahrt. Der Duisburger Hafen gilt als größter Binnenhafen Europas und ist Endpunkt von Güterzügen aus China.
Kritiker bemängeln, dass Logistikjobs oft schlecht bezahlt, körperlich belastend und zunehmend automatisiert seien. Zudem verbrauchen die Hallen viel Fläche und erzeugen Lkw-Verkehr.
Gleichzeitig wächst der Wissenssektor: Über 20 Hochschulen mit einer sechsstelligen Zahl von Studierenden machen die Region zu einer der dichtesten Hochschullandschaften Europas. Städte bauen Glasfasernetze aus, Gründerzentren entstehen in alten Industriegebäuden. Viele Absolventen ziehen allerdings nach dem Studium in andere Regionen, etwa nach Düsseldorf, Köln oder München.`}
], tasks:[
{op:"Lokalisieren, beschreiben", text:"Lokalisieren Sie das Ruhrgebiet und beschreiben Sie die Entwicklung der Beschäftigung im Bergbau sowie die Veränderung der Wirtschaftsstruktur (M1–M3).", pts:22, sol:`Lokalisierung (Atlas): Westen von NRW, zwischen Ruhr (S) und Lippe (N), Rhein im W; Großstädte Duisburg, Essen, Bochum, Dortmund, Gelsenkirchen; polyzentrischer Ballungsraum, gut 5 Mio. Einwohner.
Bergbau (M2): Rückgang von ca. 500.000 (1960) bis zum Ende 2018, also vollständiger Verlust; schon 1960–1970 etwa Halbierung, danach fortgesetzter Abbau (2000 nur noch ca. 58.000). Hinweis: M2 zeigt Deutschland, das Ruhrgebiet war das mit Abstand größte Revier.
Wirtschaftsstruktur (M3): Anteil des sekundären Sektors fällt von 58 % auf ca. 20 %, tertiärer Sektor steigt von 40 % auf ca. 80 % → Tertiärisierung. Primärsektor unbedeutend.
Arbeitslosigkeit dauerhaft über Landesschnitt, besonders im Norden (Gelsenkirchen) → Strukturwandel ist nicht vollständig gelungen.
Für volle Punkte: Zahlen korrekt verwenden, Entwicklung beschreiben (nicht erklären), Fachbegriffe (Tertiärisierung, Montanrevier).`},
{op:"Erläutern", text:"Erläutern Sie die Ursachen des Strukturwandels im Ruhrgebiet sowie die Bedeutung neuer Standortfaktoren, insbesondere im Zuge der Digitalisierung, für die Entwicklung der Region (M1–M4).", pts:36, sol:`Ursachen des Niedergangs:
– Kohlekrise ab 1958: Importkohle billiger, Erdöl und Erdgas als Konkurrenz, steigende Förderkosten durch große Tiefe
– Stahlkrise ab den 1970ern: weltweite Überkapazitäten, Konkurrenz aus Asien, Rationalisierung
– Monostruktur: Abhängigkeit von Kohle und Stahl → Krise trifft Zulieferer, Handel, Kommunen (Steuern)
Bedeutungswandel der Standortfaktoren:
– Früher: Rohstoff Kohle vor Ort (harter, rohstofforientierter Standortfaktor)
– Heute: Lage im Absatzmarkt (Zentrum Europas, Bevölkerung im Umkreis), Verkehrsinfrastruktur (Autobahnen, Rhein, Kanäle, Bahn, Hafen Duisburg), verfügbare Brachflächen → Logistik (M4)
– Weiche Faktoren und Wissen: Hochschulen, Fachkräfte, Gründerzentren, Industriekultur als Image
Digitalisierung:
– Onlinehandel braucht Verteilzentren nahe der Kunden → Ruhrgebiet profitiert von Lage und Flächen
– Digitale Infrastruktur (Glasfaser) als neuer Standortfaktor für IT, Start-ups, Homeoffice
– Automatisierung reduziert aber Arbeitsplätze in der Logistik
Wichtig: Ursachen und Folgen verknüpfen, Material einbinden (M1–M4 zitieren), Fachbegriffe (harte/weiche Standortfaktoren, Monostruktur, Tertiärisierung, Flächenrecycling).`},
{op:"Beurteilen", text:"Beurteilen Sie, inwieweit Logistik und Onlinehandel eine nachhaltige Zukunftsperspektive für das Ruhrgebiet darstellen (M4 und eigene Kenntnisse).", pts:32, sol:`Kriterien nennen und auf beide Seiten anwenden, z. B. ökonomisch, sozial, ökologisch (Nachhaltigkeitsdreieck).
Pro:
– Viele Arbeitsplätze auch für Geringqualifizierte, die durch den Bergbau-Abbau besonders betroffen waren
– Nutzung von Industriebrachen (Flächenrecycling statt neuer Flächen)
– Lagevorteile bleiben langfristig bestehen, Wachstumsbranche durch Onlinehandel
– Hafen Duisburg als internationaler Knoten
Contra:
– Niedrige Löhne, belastende Arbeit, Automatisierung bedroht Jobs → erneute Abhängigkeit von einer Branche (Gefahr neuer Monostruktur)
– Flächenverbrauch, Versiegelung, Lkw-Verkehr, Emissionen
– Geringe Wertschöpfung im Vergleich zu wissensintensiven Branchen; Abwanderung von Hochqualifizierten löst Logistik nicht
Fazit (Beispiel): Logistik ist ein wichtiger Baustein, aber allein keine nachhaltige Perspektive; Zukunft liegt in Diversifizierung: Logistik + Wissenschaft + Gesundheitswirtschaft + Digitalwirtschaft, Fachkräfte in der Region halten.
Bewertet wird: klare Kriterien, Abwägung, begründetes eigenes Urteil, Bezug zum Raum.`},
{op:"Darstellung", text:"Darstellungsleistung: Gliederung, Fachsprache, Materialbezug, sprachliche Richtigkeit.", pts:10, sol:`Klare Gliederung mit Einleitung, Bezug auf die Materialien mit Angabe (M1, M2 …), korrekte Fachsprache, Operatoren beachtet (Teil 1 nur beschreiben, Teil 2 erläutern, Teil 3 beurteilen), sprachlich korrekt.`}
]}]},

// ===================== ENGLISCH LK =====================
{id:"en-k1", s:"en", kind:"klausur", min:315, title:"Identity and expectations", meta:"Leistungskurs · Hörverstehen, Sprachmittlung, Schreiben",
note:"Alle Texte sind eigens für diese Übung geschrieben. Ablauf wie im Abitur: erst Hörverstehen (30 Min.), dann Sprachmittlung (max. 60 Min.), dann Schreiben. Wörterbuch ist erlaubt. Die Punkte sind zur Orientierung auf 100 verteilt, nicht amtlich. Das Vorlesen nutzt die Stimme deines Handys; sie klingt künstlicher als eine echte Aufnahme.",
sections:[
{title:"Teil A · Listening", material:[
{t:"Radio feature: Leaving Lagos", audio:true, body:`Presenter: Across Nigeria, young people have a new word on their lips: japa. It comes from Yoruba and means to run away, or to flee. Today it describes a whole generation of young, educated Nigerians who are leaving the country. We spoke to Tolu, a twenty-six-year-old software developer from Lagos.
Tolu: Most of my university friends are gone. Two are in Manchester, one in Toronto, one in Berlin. When we finished our degrees, we expected to build careers here. But salaries lost so much value because of inflation that my rent now eats more than half of what I earn.
Presenter: Tolu has accepted a job offer from a company in Leeds. He leaves next month.
Tolu: It is not that I do not love Nigeria. Lagos is loud and chaotic, but it is full of energy and ideas. I will miss my mother's jollof rice and Sunday church with my family. But I want a stable future, reliable electricity and a fair chance.
Presenter: Not everyone sees the trend as entirely negative. Economists point out that Nigerians abroad send billions of dollars home every year, more than many foreign investors bring in. Others warn that hospitals and universities are losing the very people they need most. For Tolu, the decision is personal.
Tolu: Maybe I will come back in ten years and start my own company here. Many people say that. I really hope I will be one of those who actually do it.`}
], tasks:[
{op:"Listening", text:"1. What does the word japa originally mean, and what does it describe today?\n2. Name two places where Tolu's friends now live.\n3. Why has Tolu's financial situation become difficult? Give one reason.\n4. Name two things Tolu says he will miss.\n5. Which positive economic effect of emigration do economists mention?\n6. What concern do others raise?\n7. What does Tolu hope for the future?", pts:15, sol:`1. Yoruba for to run away / to flee; today: young, educated Nigerians emigrating.
2. Any two: Manchester, Toronto, Berlin.
3. Inflation reduced the value of salaries; rent takes more than half of his income.
4. Any two: his mother's jollof rice, Sunday church with his family, Lagos's energy.
5. Nigerians abroad send billions of dollars home (remittances), more than many foreign investors bring in.
6. Hospitals and universities lose the people they need most (brain drain).
7. To come back in about ten years and start his own company in Nigeria.
Im Abitur zählen kurze, präzise Antworten; ganze Sätze sind nicht nötig.`}
]},
{title:"Teil B · Mediation", material:[
{t:"Zeitungskommentar: Handyverbot an Schulen? (eigens für diese Übung geschrieben)", body:`Kaum ein Thema wird an deutschen Schulen derzeit so heftig diskutiert wie das Smartphone. Mehrere Bundesländer haben die private Handynutzung im Unterricht und teils auch in den Pausen eingeschränkt, viele Schulen regeln es über ihre Hausordnung.
Befürworter strenger Regeln verweisen auf Studien, nach denen Schülerinnen und Schüler sich ohne Handy besser konzentrieren und in den Pausen wieder mehr miteinander reden. Auch Cybermobbing, das oft über Gruppenchats läuft, lasse sich so eindämmen. Lehrkräfte berichten, dass sie ständig gegen das Vibrieren und heimliche Blicke aufs Display ankämpfen müssten.
Kritiker halten pauschale Verbote für weltfremd. Das Smartphone sei für Jugendliche Werkzeug für Organisation, Recherche und Kommunikation. Statt es zu verbannen, müsse die Schule einen verantwortungsvollen Umgang vermitteln, also Medienkompetenz. Zudem sei es widersprüchlich, digitale Bildung zu fordern und gleichzeitig das wichtigste digitale Gerät der Jugendlichen auszusperren.
Einen Mittelweg gehen Schulen, die Handys im Unterricht nur auf Anweisung der Lehrkraft erlauben und handyfreie Zonen in den Pausen einrichten. Ob das funktioniert, hängt wie so oft davon ab, ob Regeln gemeinsam mit den Schülern entwickelt werden.`}
], tasks:[
{op:"Mediation", text:"Your school takes part in an international online forum on the topic 'Smartphones in schools: ban them or teach how to use them?'. Write a contribution for the forum in which you present the German debate as described in the article. (about 250–300 words)", pts:25, sol:`Inhaltlich erwartet (aufgabenbezogen ausgewählt, nicht übersetzt):
– Kontext: hot debate in Germany; several federal states (Bundesländer = states) have restricted private phone use in lessons, sometimes also during breaks; many schools have their own rules
– Pro restrictions: better concentration, more face-to-face contact in breaks, less cyberbullying via group chats, teachers struggle with distraction
– Contra blanket bans: phones as tools for organisation, research, communication; schools should teach responsible use / media literacy; contradiction between demanding digital education and banning devices
– Compromise: phones in lessons only when the teacher allows it, phone-free zones in breaks; success depends on involving students in making rules
Form: forum post: greeting/address of the forum, clear intro on the topic, neutral and structured presentation, possibly short personal closing, appropriate register (semi-formal).
Typische Fehler: wörtliches Übersetzen, eigene Meinung dominiert, Details ohne Bezug zur Aufgabe, deutsche Begriffe unerklärt.
Kurzer Musteranfang: Hi everyone, here in Germany the question of whether smartphones belong in schools is one of the most heated debates in education at the moment ...`}
]},
{title:"Teil C · Reading and writing", material:[
{t:"Short story excerpt: The Application (eigens für diese Übung geschrieben)", body:`The envelope from the university lay on the kitchen table between the salt and the pepper, as if it had always belonged there. Adaeze had placed it carefully, the logo facing up, before her father came home.
He saw it at once. Of course he did. Chukwuemeka Okafor noticed everything: an unpaid bill, a scratch on the car, a B where there should have been an A.
"Medicine?" he asked, already smiling, already reaching for his reading glasses.
"Read it, Daddy."
He read. The smile stayed on his face a second too long, like a guest who has not understood that the party is over. "Fine Art," he said. Not a question. He put the letter down and smoothed it flat with his palm, again and again, as though he could press the words back into the paper.
"They gave me a scholarship. Full fees." She heard her own voice, thin and too fast. "Only twelve people got one."
"Do you know," he said quietly, "what I was doing when I was your age? I was selling phone cards at a bus stop in Enugu. At night I studied by the light of a petrol station. I came to this country with one suitcase and a promise to my mother." He looked at her for the first time. "I did not cross an ocean so that my daughter could paint pictures."
In the next room, the television laughed at something.
Adaeze looked at her hands. There was still a line of blue paint under one fingernail. She had scrubbed for ten minutes before he came home, and still it was there.
"You always say this is the land of opportunity," she said. "Maybe this is my opportunity."
Her father stood up. For a moment she thought he would shout, but he only pushed his chair back under the table, the way he did every evening, neatly, exactly in line.
"Your mother will be home at seven," he said. "We will talk then."
He left the letter on the table. Adaeze did not touch it. She listened to his footsteps on the stairs, slow and heavy, and wondered which of them was more afraid.`}
], tasks:[
{op:"Summarise", text:"1. Summarise the excerpt.", pts:10, sol:`Introductory sentence: In the excerpt from the short story "The Application", which deals with the conflict between parental expectations and personal ambition, ...
Content: Adaeze leaves a university letter for her father; he assumes she has been accepted for medicine; it is actually an offer to study Fine Art with a full scholarship; the father reacts with quiet disappointment and tells her about his hard past as an immigrant and his sacrifices; Adaeze argues that this is her opportunity; he postpones the discussion until her mother comes home and leaves; Adaeze stays behind, unsure and wondering who is more afraid.
Present tense, own words, no quotations, no interpretation, roughly a third of the length or less.`},
{op:"Analyse", text:"2. Analyse how the conflict between Adaeze and her father is presented. Focus on narrative perspective and the use of language.", pts:20, sol:`Narrative perspective: third-person limited narrator, mostly Adaeze's point of view (her nervousness, her thoughts at the end) → reader sympathises with her, but father's behaviour is shown from outside, which makes him harder to read, yet humanised by his story.
Characterisation: father: controlling and perfectionist (notices everything, a B where there should have been an A), proud, defined by his sacrifices (bus stop, petrol station, one suitcase); Adaeze: nervous ("thin and too fast" voice), determined but insecure.
Language and imagery:
– Simile: smile like a guest who has not understood the party is over → shows his disappointment/denial
– Repeated smoothing of the letter: helplessness, wish to undo reality
– Contrast: medicine vs. fine art; "cross an ocean" vs. "paint pictures" → hierarchy of values, migrant expectations
– Symbol: blue paint under her fingernail → her identity cannot be scrubbed away
– Silence and gestures instead of shouting (chair pushed in neatly) → suppressed emotions, control
– Ending: open question "which of them was more afraid" → both are vulnerable; conflict unresolved
Every device needs: quotation/line reference + effect.`},
{op:"Comment or re-create (choose one)", text:"3a. 'Parents who have sacrificed everything for their children have a right to influence their career choices.' Comment on this statement.\n\nOR\n\n3b. Write Adaeze's diary entry on the evening after the conversation with both parents.", pts:30, sol:`3a Comment: Introduction with reference to the topic (e.g. immigrant families, the American / British Dream); arguments for (gratitude, parents' experience, financial security, cultural values) and against (self-determination, motivation and success depend on passion, changing job market, parents' dreams vs. children's lives); weigh them up, examples (also from the story or the course), clear conclusion. Structure and linking words matter.
3b Diary entry: first person, date, informal but reflective register; consistent with the story (scholarship, father's past, mother's role, blue paint); shows Adaeze's inner conflict (guilt, anger, love, fear); possible decision or open ending; credible voice, no new facts that contradict the excerpt.
Darstellung: varied vocabulary, correct grammar, coherent text, appropriate register.`}
]}
]},

// ===================== BIOLOGIE GK =====================
{id:"bi-k1", s:"bi", kind:"klausur", min:85, title:"Gifte und Wirkstoffe an Nervenzellen", meta:"Grundkurs · Neurobiologie · eine von drei Aufgaben",
note:"Im echten Abitur wählst du 3 von 4 Aufgaben in 255 Minuten, also gut 80 Minuten pro Aufgabe. Messwerte sind vereinfacht und für Übungszwecke erstellt.",
sections:[{title:"Material", material:[
{t:"M1 · Messung am Riesenaxon des Tintenfischs", body:`Mit einer Mikroelektrode im Axon und einer Bezugselektrode außen wird nach einem überschwelligen Reiz (Zeitpunkt 0 ms) folgender Verlauf gemessen:
Zeit (ms):      0     0,5     1,0     1,5     2,5     4,0
Spannung (mV): −70    −40     +30     −20     −80     −70`},
{t:"M2 · Wirkung von Tetrodotoxin (TTX)", body:`TTX ist das Gift des Kugelfischs. Nach Zugabe von TTX in die Außenlösung wird derselbe Reiz gesetzt. Gemessen wird nur noch eine kurze Spannungsänderung von −70 mV auf −60 mV, die sich nach etwa 1 ms zurückbildet. Ein Aktionspotenzial entsteht nicht. Das Ruhepotenzial bleibt bei −70 mV.`},
{t:"M3 · Lokalanästhetika beim Zahnarzt", body:`Lidocain wird bei Zahnbehandlungen in das Gewebe nahe einem Nerv gespritzt. Es gelangt durch die Membran ins Axoninnere und blockiert dort spannungsgesteuerte Natriumkanäle. Dünne, schwach oder nicht myelinisierte Schmerzfasern werden schon bei geringeren Konzentrationen blockiert als dicke, myelinisierte motorische Fasern.`},
{t:"M4 · Curare und Neostigmin", body:`Curare, ein Pfeilgift südamerikanischer Völker, bindet an die Acetylcholin-Rezeptoren der motorischen Endplatte, ohne die Ionenkanäle zu öffnen. Bei Narkosen wurden curareähnliche Stoffe zur Muskelentspannung eingesetzt. Um die Wirkung danach aufzuheben, kann Neostigmin gegeben werden. Neostigmin hemmt die Acetylcholinesterase.`}
], tasks:[
{op:"Beschreiben, erläutern", text:"1. Beschreiben Sie den in M1 dargestellten Spannungsverlauf und erläutern Sie die zugrunde liegenden Ionenbewegungen an der Axonmembran.", pts:30, sol:`Beschreibung: Ruhepotenzial −70 mV; nach Reiz schneller Anstieg (Depolarisation) über 0 bis auf +30 mV nach 1 ms (Overshoot); dann schneller Abfall (Repolarisation) unter das Ruhepotenzial auf −80 mV nach 2,5 ms (Hyperpolarisation); Rückkehr zu −70 mV nach 4 ms. Dauer insgesamt wenige Millisekunden.
Erläuterung:
– Ruhe: K⁺-Leckströme, ungleiche Ionenverteilung, Na⁺/K⁺-Pumpe
– Reiz depolarisiert bis zum Schwellenwert (ca. −50 mV) → spannungsgesteuerte Na⁺-Kanäle öffnen → Na⁺-Einstrom (positive Rückkopplung) → Overshoot
– Na⁺-Kanäle inaktivieren; spannungsgesteuerte K⁺-Kanäle öffnen verzögert → K⁺-Ausstrom → Repolarisation
– K⁺-Kanäle schließen langsam → Hyperpolarisation; Refraktärzeit
– Na⁺/K⁺-Pumpe stellt Konzentrationen langfristig wieder her
Fachbegriffe korrekt und Bezug auf die Messwerte.`},
{op:"Erklären, ableiten", text:"2. Erklären Sie die Messergebnisse nach TTX-Gabe (M2) und leiten Sie ab, warum Lidocain bei einer Zahnbehandlung zwar Schmerzen ausschaltet, die Bewegung der Gesichtsmuskulatur aber oft nur gering beeinträchtigt ist (M3).", pts:40, sol:`TTX: blockiert die spannungsgesteuerten Na⁺-Kanäle von außen → kein Na⁺-Einstrom → kein Aktionspotenzial. Die kleine Depolarisation auf −60 mV ist eine passive, lokale Potenzialänderung durch den Reizstrom selbst (elektrotonisch), sie erreicht nicht die Wirkung von Na⁺-Kanälen und bildet sich zurück. Ruhepotenzial unverändert, weil es v. a. auf K⁺-Leckkanälen und der Na⁺/K⁺-Pumpe beruht, nicht auf spannungsgesteuerten Na⁺-Kanälen.
Lidocain: gleiche Wirkung (Na⁺-Kanäle blockiert, von innen) → in betroffenen Fasern keine Weiterleitung von Aktionspotenzialen → Schmerzsignal erreicht das Gehirn nicht.
Unterschiedliche Empfindlichkeit: dünne, schwach oder nicht myelinisierte Schmerzfasern werden bei niedrigerer Konzentration blockiert; dicke, myelinisierte motorische Fasern brauchen höhere Konzentrationen (u. a. weil bei saltatorischer Leitung mehrere Schnürringe hintereinander blockiert sein müssen und dickere Fasern mehr Sicherheitsreserve haben). Bei passender Dosierung: Schmerz aus, Motorik weitgehend erhalten.
Wichtig: Material auswerten und mit Fachwissen verknüpfen.`},
{op:"Erläutern, beurteilen", text:"3. Erläutern Sie die Wirkung von Curare an der motorischen Endplatte und beurteilen Sie, ob Neostigmin als Gegenmittel geeignet ist (M4).", pts:30, sol:`Curare: kompetitiver Hemmstoff (Antagonist) am ACh-Rezeptor; besetzt Bindungsstellen, Kanäle bleiben geschlossen → kein Endplattenpotenzial → kein Muskelaktionspotenzial → schlaffe Lähmung (auch Atemmuskulatur).
Neostigmin: hemmt Acetylcholinesterase → ACh wird langsamer abgebaut → Konzentration von ACh im synaptischen Spalt steigt → ACh verdrängt Curare kompetitiv von den Rezeptoren → Übertragung wieder möglich.
Beurteilung: geeignet, weil kompetitive Hemmung durch höhere Substratkonzentration (hier ACh) aufhebbar ist. Einschränkungen: Dosierung kritisch; zu viel ACh kann zu Dauererregung, Krämpfen und Wirkungen an anderen Synapsen führen; wirkt nicht, wenn Curare in sehr hoher Dosis vorliegt. Fazit begründet formulieren.`}
]}]},

// ===================== MATHE MÜNDLICH =====================
{id:"ma-m1", s:"ma", kind:"muendlich", min:30, title:"Analysis: Einlass ins Stadion", meta:"Probe-Prüfung · 30 Min. Vorbereitung · 20–30 Min. Prüfung",
note:"So läuft es ab: 30 Minuten vorbereiten (Taschenrechner und Formelsammlung nach Vorgabe deiner Schule), dann die Lösung frei vortragen. Danach folgen Fragen im Prüfungsgespräch. Üb das Vortragen laut, am besten vor jemandem.",
sections:[{title:"Aufgabe", material:[
{t:"Situation", body:`Die Funktion f mit f(t) = 20·t·e^(−0,5t) beschreibt modellhaft die Zuflussrate von Zuschauern in ein Stadion in Tausend Personen pro Stunde, t Stunden nach Öffnung der Tore (0 ≤ t ≤ 8).
Gegeben ist außerdem F(t) = −(40t + 80)·e^(−0,5t).`}
], tasks:[
{op:"Berechnen, interpretieren", text:"a) Berechnen Sie f(0) und den Zeitpunkt, zu dem die Zuflussrate maximal ist. Geben Sie die maximale Zuflussrate an.", pts:0, sol:`f(0) = 0: beim Öffnen kommen noch keine Zuschauer herein.
f'(t) = 20·e^(−0,5t) + 20t·(−0,5)·e^(−0,5t) = 20·e^(−0,5t)·(1 − 0,5t)  (Produktregel, Kettenregel)
f'(t) = 0 ⇔ 1 − 0,5t = 0 ⇔ t = 2 (e-Funktion nie 0)
Vorzeichenwechsel von + nach − bzw. f''(2) < 0 → Hochpunkt
f(2) = 40·e^(−1) ≈ 14,7
Nach 2 Stunden ist die Zuflussrate maximal, etwa 14.700 Personen pro Stunde.`},
{op:"Zeigen, berechnen", text:"b) Zeigen Sie, dass F eine Stammfunktion von f ist, und berechnen Sie, wie viele Zuschauer in den ersten 4 Stunden ins Stadion kommen.", pts:0, sol:`F'(t) = −40·e^(−0,5t) + (−(40t + 80))·(−0,5)·e^(−0,5t) = e^(−0,5t)·(−40 + 20t + 40) = 20t·e^(−0,5t) = f(t) ✓
∫ von 0 bis 4 f(t) dt = F(4) − F(0) = −240·e^(−2) − (−80) = 80 − 240·e^(−2) ≈ 47,5
In den ersten 4 Stunden kommen etwa 47.500 Zuschauer.
Deutung: Integral der Änderungsrate = Änderung des Bestands.`},
{op:"Bestimmen, deuten", text:"c) Bestimmen Sie die Wendestelle von f und deuten Sie sie im Sachzusammenhang.", pts:0, sol:`f''(t) = 20·e^(−0,5t)·(0,25t − 1)
f''(t) = 0 ⇔ t = 4; f'' wechselt dort das Vorzeichen (von − nach +) → Wendestelle
Bei t = 4 nimmt die Zuflussrate am stärksten ab; danach flacht der Rückgang ab.
f(4) = 80·e^(−2) ≈ 10,8 Tausend Personen pro Stunde.`}
]},
{title:"Prüfungsgespräch", material:[], tasks:[
{op:"Gespräch", text:"Typische Anschlussfragen. Beantworte sie laut, bevor du die Lösung aufdeckst:\n1. Wie verhält sich f für sehr große t, und ist das Modell dafür sinnvoll?\n2. Was ist der Unterschied zwischen Stammfunktion und Integralfunktion?\n3. Wie würden Sie ohne Stammfunktion abschätzen, wie viele Zuschauer kommen?\n4. Wann ist eine notwendige Bedingung nicht hinreichend? Nennen Sie ein Beispiel.", pts:0, sol:`1. f(t) → 0 für t → ∞, weil e^(−0,5t) schneller gegen 0 geht als t wächst. Sinnvoll: irgendwann kommt niemand mehr; Modell gilt aber nur bis Anpfiff bzw. 0 ≤ t ≤ 8.
2. Stammfunktion: jede Funktion F mit F' = f. Integralfunktion: I(x) = ∫ von a bis x f(t) dt, eine spezielle Stammfunktion mit I(a) = 0.
3. Produktsummen bzw. Rechtecke: Rate × Zeitintervall aufsummieren (Ober-/Untersumme).
4. f'(x) = 0 reicht nicht: f(x) = x³ hat bei 0 waagerechte Tangente, aber Sattelpunkt, kein Extremum.`}
]}]},

{id:"ma-m2", s:"ma", kind:"muendlich", min:30, title:"Stochastik: Qualitätskontrolle", meta:"Probe-Prüfung · 30 Min. Vorbereitung · 20–30 Min. Prüfung",
note:"Rechne mit dem Taschenrechner und begründe jeden Ansatz. Im Gespräch wird oft gefragt, warum ein Modell passt.",
sections:[{title:"Aufgabe", material:[
{t:"Situation", body:`Ein Zulieferer stellt Bremsscheiben für Motorräder her. Erfahrungsgemäß sind 4 % der Scheiben fehlerhaft. Die Fehler treten unabhängig voneinander auf.`}
], tasks:[
{op:"Begründen, berechnen", text:"a) Einer Lieferung werden 50 Scheiben zufällig entnommen. Begründen Sie, dass die Anzahl X fehlerhafter Scheiben als binomialverteilt angenommen werden kann. Berechnen Sie P(X = 0), P(X ≤ 2) und P(X ≥ 3) sowie Erwartungswert und Standardabweichung.", pts:0, sol:`Bernoulli-Kette: nur zwei Ausgänge (fehlerhaft / in Ordnung), p = 0,04 konstant, Unabhängigkeit vorausgesetzt (große Lieferung, Ziehen ohne Zurücklegen näherungsweise wie mit Zurücklegen). n = 50.
P(X = 0) = 0,96^50 ≈ 0,1299
P(X ≤ 2) ≈ 0,6767 (kumulierte Binomialverteilung)
P(X ≥ 3) = 1 − P(X ≤ 2) ≈ 0,3233
μ = n·p = 2;  σ = √(50·0,04·0,96) ≈ 1,39`},
{op:"Bestimmen", text:"b) Wie viele Scheiben muss man mindestens prüfen, um mit mindestens 99 % Wahrscheinlichkeit mindestens eine fehlerhafte Scheibe zu finden?", pts:0, sol:`P(mindestens eine fehlerhaft) = 1 − 0,96^n ≥ 0,99
⇔ 0,96^n ≤ 0,01
⇔ n ≥ ln(0,01) / ln(0,96) ≈ 112,8  (Ungleichheitszeichen dreht sich, da ln(0,96) < 0)
Mindestens 113 Scheiben.`},
{op:"Berechnen, beurteilen", text:"c) Ein Prüfgerät gibt bei einer fehlerhaften Scheibe mit 95 % Wahrscheinlichkeit Alarm, bei einer einwandfreien Scheibe fälschlich mit 2 %. Berechnen Sie die Wahrscheinlichkeit, dass eine Scheibe tatsächlich fehlerhaft ist, wenn das Gerät Alarm gibt, und beurteilen Sie das Ergebnis.", pts:0, sol:`Vierfeldertafel oder Baumdiagramm:
P(F ∩ A) = 0,04·0,95 = 0,038
P(F̄ ∩ A) = 0,96·0,02 = 0,0192
P(A) = 0,0572
P_A(F) = 0,038 / 0,0572 ≈ 0,664
Nur etwa zwei Drittel der Alarme betreffen wirklich fehlerhafte Scheiben. Grund: Es gibt viel mehr einwandfreie Scheiben, daher fallen die 2 % Fehlalarme stark ins Gewicht. Für den Betrieb: Alarmierte Scheiben nachprüfen statt direkt aussortieren.`}
]},
{title:"Prüfungsgespräch", material:[], tasks:[
{op:"Gespräch", text:"1. Was ändert sich, wenn man aus einer kleinen Kiste mit 20 Scheiben ohne Zurücklegen zieht?\n2. Wie verändert sich das Histogramm der Binomialverteilung, wenn n größer wird?\n3. Wann sind zwei Ereignisse stochastisch unabhängig? Sind Fehler und Alarm hier unabhängig?", pts:0, sol:`1. Wahrscheinlichkeiten ändern sich von Zug zu Zug → keine Bernoulli-Kette mehr, Binomialverteilung nur noch Näherung (exakt: Baumdiagramm / hypergeometrisch).
2. Das Maximum wandert nach rechts (μ = np), die Verteilung wird breiter (σ wächst) und symmetrischer, glockenförmig.
3. Unabhängig, wenn P(A ∩ B) = P(A)·P(B). Hier: P(F)·P(A) = 0,04·0,0572 ≈ 0,0023 ≠ 0,038 → abhängig (zum Glück, sonst wäre das Gerät nutzlos).`}
]}]},

{id:"ma-m3", s:"ma", kind:"muendlich", min:30, title:"Geometrie: Pyramidendach", meta:"Probe-Prüfung · 30 Min. Vorbereitung · 20–30 Min. Prüfung",
note:"Skizze anfertigen hilft im Vortrag enorm. Koordinaten in Metern.",
sections:[{title:"Aufgabe", material:[
{t:"Situation", body:`Ein Pavillon hat ein Pyramidendach mit quadratischer Grundfläche ABCD und Spitze S:
A(4|0|0), B(4|4|0), C(0|4|0), D(0|0|0), S(2|2|6).
Ein Lichtstrahl verläuft entlang der Geraden g: x = (2|−3|10) + r·(0|1|−1).`}
], tasks:[
{op:"Bestimmen", text:"a) Bestimmen Sie eine Gleichung der Ebene E, in der die Dachfläche BCS liegt, in Koordinatenform.", pts:0, sol:`Spannvektoren: BC = (−4|0|0), BS = (−2|−2|6)
Normalenvektor n mit n·BC = 0 und n·BS = 0 → z. B. n = (0|3|1) (oder Kreuzprodukt BC × BS = (0|24|8))
E: 3y + z = d; Punkt B einsetzen: 12 + 0 = 12
E: 3y + z = 12   (Probe mit S: 6 + 6 = 12 ✓, C: 12 ✓)`},
{op:"Berechnen", text:"b) Berechnen Sie den Neigungswinkel der Dachfläche BCS gegenüber dem Boden.", pts:0, sol:`Boden: x₁x₂-Ebene mit Normalenvektor (0|0|1)
cos α = |(0|3|1)·(0|0|1)| / (√10·1) = 1/√10
α ≈ 71,6°`},
{op:"Berechnen", text:"c) Berechnen Sie den Punkt, in dem der Lichtstrahl auf die Ebene E trifft, sowie den Schnittwinkel zwischen Strahl und Dachfläche. Prüfen Sie, ob der Punkt auf der Dachfläche liegt.", pts:0, sol:`Gerade einsetzen: y = −3 + r, z = 10 − r
3(−3 + r) + (10 − r) = 12 ⇔ 2r + 1 = 12 ⇔ r = 5,5
Schnittpunkt P(2 | 2,5 | 4,5)
Winkel Gerade–Ebene: sin β = |(0|1|−1)·(0|3|1)| / (√2·√10) = 2/√20 ≈ 0,447 → β ≈ 26,6°
Liegt P auf dem Dreieck BCS? Höhe 4,5 von 6 → in dieser Höhe ist die Dachfläche nur noch ein kurzes Stück um x = 2 breit (x zwischen 1,5 und 2,5); P hat x = 2 → P liegt auf der Dachfläche.`}
]},
{title:"Prüfungsgespräch", material:[], tasks:[
{op:"Gespräch", text:"1. Wie können zwei Geraden im Raum zueinander liegen und wie prüfen Sie das?\n2. Warum steht im Winkel zwischen Gerade und Ebene ein Sinus?\n3. Was bedeutet es geometrisch, wenn das Skalarprodukt zweier Vektoren 0 ist?", pts:0, sol:`1. Identisch, parallel, schneidend, windschief. Erst Richtungsvektoren auf Kollinearität prüfen, dann Punktprobe bzw. Gleichsetzen (LGS).
2. Der Normalenvektor steht senkrecht auf der Ebene; der Winkel zwischen Richtungs- und Normalenvektor ist 90° − β, und cos(90° − β) = sin β.
3. Die Vektoren stehen senkrecht (orthogonal) zueinander.`}
]}]},

// ===================== KLAUSURTRAINING =====================
{id:"ek-t1", s:"ek", kind:"training", min:20, title:"Klimadiagramm auswerten", meta:"Operator: auswerten · AFB I–II",
sections:[{title:"Aufgabe", material:[
{t:"Material: Klimastation (vereinfachte Übungswerte)", body:`Station in den inneren Tropen, 30 m ü. NN
Temperatur: alle Monate zwischen 26 und 28 °C, Jahresmittel 27 °C
Niederschlag: jeder Monat über 150 mm, Jahressumme ca. 2.500 mm`}
], tasks:[
{op:"Auswerten", text:"Werten Sie die Klimadaten aus und erläutern Sie die Folgen für die landwirtschaftliche Nutzung.", pts:0, sol:`Auswertung: sehr geringe Jahresamplitude (ca. 2 K) → Tageszeitenklima; alle Monate humid (N > 2T); hohe Niederschläge, ganzjährig warm → immerfeuchte innere Tropen, tropischer Regenwald.
Folgen: ganzjährige Vegetationsperiode, aber nährstoffarme, stark ausgewaschene Böden (Kaolinit, geringe Austauschkapazität), Nährstoffe in Biomasse; nach Rodung schnelle Degradation; angepasste Nutzung: Agroforst, Shifting Cultivation bei geringer Bevölkerungsdichte, Dauerkulturen auf Plantagen mit Düngung.`}
]}]},
{id:"ek-t2", s:"ek", kind:"training", min:25, title:"Gentrifizierung beurteilen", meta:"Operator: beurteilen · AFB III",
sections:[{title:"Aufgabe", material:[], tasks:[
{op:"Beurteilen", text:"Beurteilen Sie, ob Gentrifizierung für ein Stadtviertel eher eine Chance oder eine Gefahr ist.", pts:0, sol:`Kriterien festlegen (z. B. Bausubstanz, Wirtschaft, soziale Mischung, Wohnkosten).
Chancen: Sanierung, Aufwertung, neue Geschäfte, Sicherheit, Steuereinnahmen, Image.
Gefahren: steigende Mieten, Verdrängung einkommensschwacher und älterer Bewohner, Verlust gewachsener Nachbarschaften, Homogenisierung, Segregation verschiebt sich nur.
Raumbeispiel einbinden (z. B. Berlin Prenzlauer Berg).
Abgewogenes Urteil, z. B.: Chance für die Bausubstanz, Gefahr für die soziale Mischung, steuerbar durch Milieuschutz, Mietpreisbremse, sozialen Wohnungsbau.`}
]}]},
{id:"ek-t3", s:"ek", kind:"training", min:25, title:"Demografischer Übergang anwenden", meta:"Operator: erklären, einordnen · AFB II",
sections:[{title:"Aufgabe", material:[
{t:"Material: Land X (vereinfachte Übungswerte)", body:`Geburtenrate: 1980: 45 ‰ · heute: 28 ‰
Sterberate:  1980: 18 ‰ · heute: 7 ‰
Anteil unter 15-Jähriger heute: 40 %`}
], tasks:[
{op:"Einordnen, erklären", text:"Ordnen Sie Land X in das Modell des demografischen Übergangs ein und erklären Sie die Entwicklung.", pts:0, sol:`Natürliche Wachstumsrate 1980: 2,7 %, heute: 2,1 % → weiterhin starkes Wachstum, Geburtenrate beginnt zu sinken → Übergang von Phase 2 zu Phase 3.
Sterberate stark gesunken (Medizin, Hygiene, Ernährung), Geburtenrate bleibt verzögert hoch (Kinder als Altersvorsorge, Arbeitskraft, Bildungsstand, Stellung der Frau), sinkt erst mit Urbanisierung, Bildung, Familienplanung.
Hoher Anteil Junger → Bevölkerungspyramide, Momentum: Bevölkerung wächst noch lange weiter. Herausforderungen: Schulen, Arbeitsplätze, Tragfähigkeit; Chance: demografische Dividende.`}
]}]},
{id:"en-t1", s:"en", kind:"training", min:30, title:"Analysing a political speech", meta:"Operator: analyse · AFB II",
sections:[{title:"Task", material:[
{t:"Speech excerpt (written for this exercise)", body:`"They told us to wait. They told us that change takes time, that we should be patient, that the system would fix itself. My friends, we have waited long enough. We waited while our schools crumbled. We waited while our rents doubled. We waited while those in power made promises they never meant to keep. Today, we stop waiting. Today, we start building – not for them, not for the next election, but for our children and for their children. Because this is our town, our country, our future."`}
], tasks:[
{op:"Analyse", text:"Analyse the rhetorical devices used in the excerpt and their effect on the audience.", pts:0, sol:`Anaphora / repetition: "They told us", "We waited while", "Today" → rhythm, builds frustration and then momentum, memorable.
Climax / turning point: from waiting to "Today, we stop waiting" → shift from complaint to action.
Inclusive language: "we", "our", "my friends" → solidarity, speaker as part of the people.
Contrast us vs. them ("those in power") → creates a common opponent, populist tone.
Tricolon: "our town, our country, our future"; "not for them, not for the next election, but for our children" → emphasis, completeness.
Emotional appeal (pathos): children, schools, rent → personal concerns.
Effect: mobilises the audience, creates urgency and unity; critically: simplifies complex problems.`}
]}]},
{id:"en-t2", s:"en", kind:"training", min:30, title:"Comment: social media and democracy", meta:"Operator: comment · AFB III",
sections:[{title:"Task", material:[], tasks:[
{op:"Comment", text:"'Social media does more harm than good to democracy.' Comment on this statement.", pts:0, sol:`Introduction: topic, relevance (elections, polarisation, young voters).
For harm: disinformation and deepfakes, echo chambers and polarisation, algorithms reward outrage, foreign interference, harassment of politicians and journalists.
Against: access to information, participation and activism (e.g. #BlackLivesMatter, Fridays for Future), voices outside mainstream media, transparency and direct communication, mobilising young voters.
Weigh up: problem lies in business models and lack of regulation, not in the technology itself; media literacy.
Conclusion with clear opinion, e.g. potential for both, harm dominates without regulation and education.
Language: linking words, varied vocabulary (polarisation, accountability, to undermine, to empower).`}
]}]},
{id:"bi-t1", s:"bi", kind:"training", min:20, title:"Fotosyntheserate und limitierende Faktoren", meta:"Operator: auswerten, erklären · AFB II",
sections:[{title:"Aufgabe", material:[
{t:"Material: Versuch mit Wasserpest (vereinfachte Übungswerte)", body:`Gezählt werden O₂-Bläschen pro Minute bei 20 °C.
Lichtstärke (relativ):     1    2    4    8    16
Normale CO₂-Konzentration: 5   10   18   22   22
Erhöhte CO₂-Konzentration: 5   10   20   32   38`}
], tasks:[
{op:"Auswerten, erklären", text:"Werten Sie die Messwerte aus und erklären Sie den Kurvenverlauf mit dem Prinzip der limitierenden Faktoren.", pts:0, sol:`Bei geringer Lichtstärke steigt die Rate in beiden Ansätzen gleich und linear → Licht ist limitierend (Lichtreaktion liefert zu wenig ATP/NADPH).
Bei normaler CO₂-Konzentration Sättigung ab Lichtstärke 8 bei 22 Bläschen → CO₂ wird limitierend (Calvin-Zyklus, CO₂-Fixierung durch Rubisco begrenzt).
Mit mehr CO₂ steigt die Rate weiter → Sättigung verschiebt sich nach oben, CO₂ war der begrenzende Faktor.
Prinzip: Der Faktor im Minimum bestimmt die Rate; Temperatur konstant gehalten.
Fehlerquellen: Bläschenzählung ungenau, Bläschengröße variiert.`}
]}]},
{id:"bi-t2", s:"bi", kind:"training", min:20, title:"Stammbaumanalyse", meta:"Operator: analysieren, begründen · AFB II",
sections:[{title:"Aufgabe", material:[
{t:"Material: Familie (beschrieben)", body:`Generation I: Mann gesund, Frau gesund.
Generation II: drei Kinder: Sohn krank, Tochter gesund, Sohn gesund.
Die gesunde Tochter bekommt mit einem gesunden Mann zwei Kinder: einen kranken Sohn und eine gesunde Tochter.
In der ganzen Familie ist nie eine Frau erkrankt.`}
], tasks:[
{op:"Analysieren, begründen", text:"Ermitteln Sie den wahrscheinlichsten Erbgang, begründen Sie und schließen Sie andere Erbgänge aus.", pts:0, sol:`Gesunde Eltern haben ein krankes Kind → rezessiv.
Nur Männer betroffen, Vererbung über gesunde Mütter (Konduktorinnen) → wahrscheinlich X-chromosomal-rezessiv.
Genotypen: Mutter in I: XᴬXᵃ; kranker Sohn: XᵃY; Tochter in II: Konduktorin XᴬXᵃ (da sie einen kranken Sohn hat).
Autosomal-dominant ausgeschlossen (gesunde Eltern, krankes Kind). Autosomal-rezessiv nicht sicher ausschließbar, aber weniger wahrscheinlich, weil beide Väter dann heterozygote Träger sein müssten und nur Männer betroffen sind.`}
]}]},
{id:"bi-t3", s:"bi", kind:"training", min:20, title:"Evolution: Selektion erklären", meta:"Operator: erklären · AFB II",
sections:[{title:"Aufgabe", material:[
{t:"Material", body:`Auf einer Insel lebt eine Mäuseart mit hellem und dunklem Fell. Nach einem Vulkanausbruch ist der Boden über Jahre dunkel. Nach 30 Generationen sind über 90 % der Mäuse dunkel.`}
], tasks:[
{op:"Erklären", text:"Erklären Sie die Veränderung mithilfe der synthetischen Evolutionstheorie und benennen Sie die Selektionsform.", pts:0, sol:`Variation durch Mutation und Rekombination: helle und dunkle Allele schon vorhanden.
Selektionsfaktor: Fressfeinde (z. B. Greifvögel) erkennen helle Mäuse auf dunklem Boden besser → helle Mäuse haben geringere Überlebens- und Fortpflanzungschancen.
Dunkle Mäuse: höhere reproduktive Fitness → Allel für dunkles Fell nimmt im Genpool zu.
Gerichtete (transformierende) Selektion: Mittelwert verschiebt sich zu dunkel.
Wichtig: nicht lamarckistisch formulieren („Mäuse passen sich an“), sondern populationsbezogen.`}
]}]}
];

// Notenpunkte NRW (Richtwert): Mindestprozent → Notenpunkte
const GRADE = [[95,15],[90,14],[85,13],[80,12],[75,11],[70,10],[65,9],[60,8],[55,7],[50,6],[45,5],[39,4],[33,3],[27,2],[20,1],[0,0]];
