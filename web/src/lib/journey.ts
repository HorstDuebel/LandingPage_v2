/** 7-Schritte-Fahrplan + Baustein-Cluster, Single Source of Truth */

export type JourneyClusterId =
  | "prozessanalyse"
  | "prozessoptimierung"
  | "trainings"
  | "special";

export type JourneyStep = {
  n: string;
  id: string;
  title: string;
  offerTitle: string;
  offerDesc: string;
  offerMeta: string;
  cluster: JourneyClusterId;
  recommended?: boolean;
  isNew?: boolean;
};

export const journeySteps: JourneyStep[] = [
  {
    n: "01",
    id: "audit",
    title: "Assessment",
    offerTitle: "AI-ISCA Assessment",
    offerDesc:
      "Eine strukturierte Bestandsaufnahme: Wo wird KI schon genutzt? Wo liegen Datenschutz- und Compliance-Risiken? Ergebnis ist eine dokumentierte Grundlage für Ihre Entscheidungen.",
    offerMeta: "Strukturiert · als Entscheidungsgrundlage",
    cluster: "prozessanalyse",
    recommended: true,
  },
  {
    n: "02",
    id: "ki-leitlinie",
    title: "KI-Leitlinie",
    offerTitle: "KI-Leitlinie",
    offerDesc:
      "Klare Spielregeln für Ihr Team: Was darf genutzt werden, was nicht. Verständlich formuliert und im Alltag anwendbar.",
    offerMeta: "Praxisnah · für das ganze Team",
    cluster: "trainings",
  },
  {
    n: "03",
    id: "sicherer-hafen",
    title: "Sicherer Hafen",
    offerTitle: "Sicherer Hafen",
    offerDesc:
      "Ein geordneter Rahmen für den KI-Einsatz: geprüfte Werkzeuge, klare Regeln, saubere Datenwege. Was bisher im Verborgenen lief, bekommt einen sicheren, offiziellen Platz.",
    offerMeta: "Passend zur Datenschutzklasse",
    cluster: "prozessoptimierung",
  },
  {
    n: "04",
    id: "ai-literacy",
    title: "AI Literacy",
    offerTitle: "AI Literacy Workshop",
    offerDesc:
      "KI-Kompetenz für Ihr Team, wie der EU AI Act sie verlangt. Verstehen, was KI kann und wo ihre Grenzen liegen, an Beispielen aus Ihrem Arbeitsalltag. Mit Unterlagen für Ihre Dokumentation.",
    offerMeta: "Workshop · Module 1–4",
    cluster: "trainings",
  },
  {
    n: "05",
    id: "prozess-erfassung",
    title: "Prozess-Erfassung",
    offerTitle: "Prozess-Erfassung",
    offerDesc:
      "Wir nehmen Ihren Ist-Ablauf auf, mit Swimlane oder SIPOC. Rollen, Übergaben und Reibungspunkte werden sichtbar. Keine Personenbewertung, sondern Verständnis für den Betrieb.",
    offerMeta: "Workshop · Prozessaufnahme",
    cluster: "prozessanalyse",
  },
  {
    n: "06",
    id: "pilotprojekt",
    title: "Pilotprojekt",
    offerTitle: "Pilotprojekt",
    offerDesc:
      "Ein Prozess, ein Ziel, ein messbares Ergebnis. Wir setzen die Optimierung an einer Stelle konkret um, bevor der Betrieb in die Breite geht. Klein anfangen. Sauber wachsen.",
    offerMeta: "Klein starten · sauber ausbauen",
    cluster: "prozessoptimierung",
  },
  {
    n: "07",
    id: "claude-cowork",
    title: "Claude Cowork",
    offerTitle: "Claude Cowork Workshop",
    offerDesc:
      "Sie bringen eine Kopie eines echten Arbeitsordners mit. Daraus bauen wir einen klar abgegrenzten Arbeitsraum.",
    offerMeta: "Workshop · Desktop-Agent · befähigend",
    cluster: "special",
    isNew: true,
  },
];

export type JourneyBackModule = {
  title: string;
  body: string;
  link?: {
    href: string;
    label: string;
  };
};

export type JourneyBuildingBlock = {
  id: Exclude<JourneyClusterId, "special">;
  title: string;
  description: string;
  stepIds: readonly string[];
  backModules: readonly JourneyBackModule[];
};

/** Drei Bausteine der Orientierungs-Section (ohne Sonderformat) */
export const journeyBuildingBlocks: JourneyBuildingBlock[] = [
  {
    id: "prozessanalyse",
    title: "Prozessanalyse",
    description:
      "Prozesse verstehen. Ich höre zu, stelle Fragen und finde den Kern Ihres Betriebs.",
    stepIds: ["audit", "prozess-erfassung"],
    backModules: [
      {
        title: "AI-ISCA Assessment",
        body: "Gemeinsam gehen wir durch Ihren Betrieb, die eingesetzten KI-Systeme und jeden einzelnen Einsatz. AI-ISCA zeigt, wo Datenschutz, EU AI Act und Wirtschaftlichkeit eine Rolle spielen und was noch offen ist. Es schlägt vor, Sie entscheiden. Daraus entsteht ein Fahrplan, mit dem Ihr Betrieb selbst weiterarbeitet. Die Daten bleiben bei Ihnen. Die Struktur orientiert sich an DIN EN ISO/IEC 42001. Das Ergebnis ist eine Grundlage für Ihre Entscheidungen, kein Rechtsgutachten und keine Zertifizierung.",
      },
      {
        title: "Prozess-Erfassung",
        body: "Wir nehmen Ihren Ist-Ablauf auf, mit Swimlane oder SIPOC. Rollen, Übergaben und Reibungspunkte werden sichtbar. Keine Personenbewertung, sondern Verständnis für den Betrieb.",
      },
    ],
  },
  {
    id: "prozessoptimierung",
    title: "Prozessoptimierung mit und ohne KI",
    description:
      "Entlastungspotenziale finden und heben. KI nur dort, wo sie wirklich trägt.",
    stepIds: ["sicherer-hafen", "pilotprojekt"],
    backModules: [
      {
        title: "Sicherer Hafen",
        body: "Ein geordneter Rahmen für den KI-Einsatz: geprüfte Werkzeuge, klare Regeln, saubere Datenwege. Was bisher im Verborgenen lief, bekommt einen sicheren, offiziellen Platz.",
      },
      {
        title: "Pilotprojekt",
        body: "Ein Prozess, ein Ziel, ein messbares Ergebnis. Wir setzen die Optimierung an einer Stelle konkret um, bevor der Betrieb in die Breite geht. Klein anfangen. Sauber wachsen.",
      },
    ],
  },
  {
    id: "trainings",
    title: "Trainings / Workshops",
    description:
      "Sie und Ihr Team bei der Einführung begleiten. Befähigung statt Abhängigkeit.",
    stepIds: ["ki-leitlinie", "ai-literacy"],
    backModules: [
      {
        title: "KI-Leitlinie",
        body: "Klare Spielregeln für Ihr Team: Was darf genutzt werden, was nicht. Verständlich formuliert und im Alltag anwendbar.",
      },
      {
        title: "AI Literacy Workshop",
        body: "Schulung zur KI-Kompetenz Ihres Teams nach Artikel 4 des EU AI Act. Verstehen, was KI kann und wo ihre Grenzen liegen, an Beispielen aus Ihrem Arbeitsalltag. Mit Unterlagen für Ihre Dokumentation.",
        link: {
          href: "/ki-schulung",
          label: "Mehr zur Schulungspflicht",
        },
      },
    ],
  },
];

/** Sonderkachel – Front wie Bausteine, Rückseite mit Detailtext */
export const journeySpecialFormat = {
  id: "special" as const,
  title: "Claude Cowork Workshop",
  description:
    "Wir richten Claude Cowork mit Ihnen ein: welche Dateien Claude sehen und bearbeiten darf und wann es nachfragen muss.",
  lead: "Sie bringen eine Kopie eines echten Arbeitsordners mit. Daraus bauen wir einen klar abgegrenzten Arbeitsraum:",
  bullets: [
    "Welche Dateien darf Claude sehen?",
    "Was darf es bearbeiten?",
    "Wann soll es nachfragen?",
  ],
  afterBullets:
    "Sie entscheiden selbst, welche Rechte und welchen Zugriff Claude bekommt. Und wissen, wie Sie die Arbeit jederzeit stoppen können.",
  paragraphs: [
    {
      label: "Tarife:",
      body: "Für die rein private Nutzung kommen die Claude-Tarife „Pro“ oder „Max“ infrage. Werden Claude Cowork und oder Claude im Betrieb mit personenbezogenen Kunden- oder Beschäftigtendaten eingesetzt, klären wir gemeinsam den passenden geschäftlichen Account und die notwendigen Datenschutzvoraussetzungen. Im geschäftlichen Bereich sind dafür insbesondere die Tarife Team und Enterprise mit AVV/DPA relevant.",
    },
    {
      body: "Genauso wichtig ist, welche Daten Claude überhaupt erhält. Namen, Kundennummern, Adressen oder Steuer-IDs ersetzen wir, wo sinnvoll, mit der Verarbeitung durch Platzhalter. Das reduziert das Risiko, unabhängig vom gewählten Account.",
    },
    {
      body: "Am Ende steht kein Zertifikat, sondern ein funktionierendes Setup für eine echte Aufgabe aus Ihrem Alltag, und Sie wissen, welche Freigaben Sie bewusst erteilt haben.",
    },
  ],
  stepId: "claude-cowork",
};
