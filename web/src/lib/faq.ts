/** FAQ, gemeinsam für Seite und JSON-LD */

export type FaqEntry = {
  question: string;
  answer: string;
  linkLabel?: string;
  linkHref?: string;
};

export const faqEntries: readonly FaqEntry[] = [
  {
    question: "Was passiert im Orientierungsgespräch?",
    answer:
      "Wir schauen gemeinsam auf Ihre Ausgangslage: Was läuft, was fehlt, wo KI heute helfen kann, und was Sie noch lassen sollten. Kein Pitch, keine Agenda.",
  },
  {
    question: "Muss ich mich vorbereiten?",
    answer:
      "Nein. Es hilft, grob zu wissen: Welche Aufgaben kosten gerade Zeit? Wo wird KI schon genutzt, bewusst oder unbewusst? Mehr braucht es nicht.",
  },
  {
    question: "Was ist AI-ISCA?",
    answer:
      "AI-ISCA ist ein Werkzeug, das ich für die KI-Einführung in KMU und Handwerk entwickelt habe. Wir gehen gemeinsam durch Ihren Betrieb, die eingesetzten KI-Systeme und die einzelnen Einsätze. Das Werkzeug zeigt, wo Datenschutz, EU AI Act und Wirtschaftlichkeit eine Rolle spielen und was noch offen ist. Daraus entstehen ein Lagebild und ein Fahrplan, mit dem Ihr Betrieb selbst weiterarbeitet. Die Entscheidungen treffen Sie. Die Struktur orientiert sich an DIN EN ISO/IEC 42001. Das Ergebnis ist eine Grundlage für Ihre Entscheidungen.",
  },
  {
    question: "Was ist die ISO/IEC 42001?",
    answer:
      "Viele Betriebe kennen das: Irgendwann schreibt man auf, wie gearbeitet wird. Wer was prüft, wer was freigibt, was passiert, wenn etwas schiefgeht. Bei der Qualität heißt das oft ISO 9001, bei der Arbeitssicherheit Unterweisung und Gefährdungsbeurteilung. Beliebt ist das nicht immer. Aber es sorgt dafür, dass nicht alles an einem einzigen Kopf hängt.\n\nMit KI ist etwas Neues in die Betriebe gekommen, oft schneller, als jemand hinterherschreiben konnte. Einer probiert ein Werkzeug aus, eine andere nimmt ein zweites, und nach ein paar Monaten weiß niemand mehr genau, wo überall KI mitarbeitet.\n\nFür diese Lage gibt es seit Dezember 2023 die ISO/IEC 42001. Sie ist die erste internationale Norm für ein KI-Managementsystem. Inzwischen gibt es sie auch auf Deutsch, als DIN EN ISO/IEC 42001.\n\nEine Liste erlaubter Programme steht darin nicht. Die Norm fragt nach dem, was im Betrieb geregelt sein sollte: Wer entscheidet, wo KI eingesetzt wird? Wer trägt dafür die Verantwortung? Welche Risiken nimmt man in Kauf und welche nicht? Was müssen die Menschen wissen, die damit arbeiten? Und woran merkt man, ob sich der Einsatz bewährt, und was ändert man, wenn nicht?\n\nAufgebaut ist sie wie die ISO 9001. Wer schon ein Qualitätsmanagement hat, findet sich darin schnell zurecht. Sie gilt für kleine wie große Unternehmen.\n\nWichtig ist auch, was die Norm nicht ist. Sie ist kein Gesetz und ersetzt weder den EU AI Act noch den Datenschutz. Sie gibt einen Rahmen, in dem man diese Pflichten geordnet angehen kann. Ein Unternehmen kann sich danach zertifizieren lassen, muss es aber nicht. Man kann sie auch einfach als Orientierung nutzen.\n\nAn dieser Struktur orientiert sich auch AI-ISCA. Am Ende geht es um eine einfache Frage: nicht nur, was KI kann, sondern ob der Betrieb weiß, was er mit ihr tut.",
  },
  {
    question: "Was ist Prozess-Erfassung?",
    answer:
      "Die Aufnahme Ihres Ist-Ablaufs, mit SIPOC oder Swimlane-Diagramm. Ziel: Rollen, Übergaben und Reibungspunkte sichtbar machen, bevor automatisiert oder KI eingesetzt wird. Keine Personenbewertung, sondern Verständnis für den Betrieb.",
  },
  {
    question: "Was ist der Claude Praxis-Workshop?",
    answer:
      "Ein praxisnaher Workshop, in dem Ihr Team Claude Cowork sicher einrichtet und nutzt, vom ersten Word-Dokument bis zu wiederkehrenden Workflows. Technisch und inhaltlich befähigend, mit klaren Sicherheitsregeln.",
  },
  {
    question: "Welcher Claude-Tarif passt für meinen Betrieb?",
    answer:
      "Für die rein private Nutzung kommen die Claude-Tarife „Pro“ oder „Max“ infrage. Werden Claude Cowork oder Claude im Betrieb mit personenbezogenen Kunden- oder Beschäftigtendaten eingesetzt, klären wir gemeinsam den passenden geschäftlichen Account und die notwendigen Datenschutzvoraussetzungen. Im geschäftlichen Bereich sind dafür insbesondere die Tarife Team und Enterprise mit AVV/DPA relevant.",
  },
  {
    question: "Wie halte ich es mit Datenschutz und EU AI Act?",
    answer:
      "Pragmatisch: klare Regeln, passende Schutzstufe, kein Bürokratie-Overkill. Fachbegriffe erkläre ich so, dass sie im Betrieb ankommen.",
  },
  {
    question: "Für wen ist das nichts?",
    answer:
      "Wenn Sie eine Tool-Demo wollen oder Berater*innen suchen, die Ihnen sagen, was trendy ist. Hier geht es um echte, umsetzbare Entlastung im Betriebsalltag.",
  },
  {
    question: "Was kommt nach dem Orientierungsgespräch?",
    answer:
      "Je nach Situation: ein Lagebild mit AI-ISCA, Prozess-Erfassung, ein KI-Kompetenz-Workshop, ein Pilotprojekt oder der Claude Praxis-Workshop. Viele starten mit einem Potenzial-Scan, ich empfehle das, was zu Ihrem Betrieb passt, kein Standardpaket.",
  },
];

export const faqBetriebEntries: readonly FaqEntry[] = [
  {
    question: "Muss ich meine Mitarbeiter in KI schulen?",
    answer:
      "Ja, wenn in Ihrem Betrieb KI genutzt wird, auch Werkzeuge wie ChatGPT oder Copilot. Artikel 4 der KI-Verordnung verlangt, dass Sie Maßnahmen ergreifen, um die KI-Kompetenz Ihres Personals zu fördern. Seit Juli 2026 ist diese Pflicht entschärft, aber nicht abgeschafft. Was genau gilt, steht auf der Seite „KI-Schulung für Mitarbeiter“.",
    linkLabel: "KI-Schulung für Mitarbeiter",
    linkHref: "/ki-schulung",
  },
  {
    question: "Unsere Mitarbeiter wurden schon geschult. Reicht das?",
    answer:
      "Oft nicht. Wenn nach einer Schulung einer dem nächsten zeigt, wie es geht, wird das Wissen mit jeder Weitergabe dünner. Entscheidend ist, wie tief es heute im Betrieb sitzt und bei wem. Mein Grundsatz: Jeder darf damit arbeiten. Einer muss es beherrschen.",
  },
  {
    question: "Was kostet eine KI-Beratung?",
    answer:
      "Das hängt davon ab, wo Sie stehen und was Sie vorhaben. Das Orientierungsgespräch ist kostenfrei. Danach bekommen Sie ein festes Angebot, meist für einen kleinen, klar umrissenen ersten Schritt statt für ein großes Paket.",
  },
  {
    question: "Gibt es eine Förderung für KI-Schulungen?",
    answer:
      "Für kurze Schulungen kaum. Die Weiterbildungsförderung der Agentur für Arbeit setzt mindestens 120 Unterrichtsstunden voraus, der DIGI-Zuschuss Hessen fördert Software und Technik, keine Schulungen. Mehr dazu auf der Seite „KI-Schulung für Mitarbeiter“.",
    linkLabel: "KI-Schulung für Mitarbeiter",
    linkHref: "/ki-schulung",
  },
  {
    question: "Wie führe ich KI im Unternehmen ein?",
    answer:
      "Erst der Betrieb, dann die KI. Zuerst klären wir, wo KI bei Ihnen schon genutzt wird, oft mehr als gedacht. Dann folgen klare Regeln für Ihr Team und eine Schulung. Danach setzen wir KI an einer einzigen Stelle um, mit einem messbaren Ergebnis, bevor es in die Breite geht. Klein anfangen, sauber wachsen.",
  },
  {
    question: "Was bringt KI einem Handwerksbetrieb?",
    answer:
      "Vor allem Entlastung im Büro. Typische Einsatzfelder sind Angebote und Schreiben vorbereiten, E-Mails sortieren und beantworten, Dokumentationen erstellen und Informationen schneller finden. KI ersetzt dabei kein Fachwissen. Sie nimmt Routinearbeit ab, und der Mensch prüft und entscheidet.",
  },
  {
    question:
      "Das Mittelstand-Digital Zentrum berät kostenlos. Warum sollte ich Sie bezahlen?",
    answer:
      "Das ist ein gutes Angebot, und es zeigt Ihnen, was möglich ist. Meine Arbeit fängt da an, wo es darum geht, dass es in Ihrem Betrieb auch wirklich passiert. Und dass ich in einem Jahr noch erreichbar bin, wenn etwas klemmt.",
  },
  {
    question: "Arbeiten Sie nur in Darmstadt?",
    answer:
      "Ich sitze in Roßdorf bei Darmstadt und komme zu Ihnen in den Betrieb, in Südhessen und im Rhein-Main-Gebiet, etwa nach Frankfurt, Wiesbaden, Mainz oder Aschaffenburg, gern auch Deutschland und DACH weit.",
  },
];

export const allFaqEntries: readonly FaqEntry[] = [
  ...faqEntries,
  ...faqBetriebEntries,
];
