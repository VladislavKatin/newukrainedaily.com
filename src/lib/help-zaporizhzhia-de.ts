// German version of the "Help Zaporizhzhia" section (/de/hilfe-saporischschja).
// Guides follow the same order as the English ones in help-zaporizhzhia.ts; that
// order links each page to its translation.
import type { HelpCopy, HelpGuide } from "@/lib/help-zaporizhzhia";

export const HELP_BASE_PATH_DE = "/de/hilfe-saporischschja";

const src = {
  fedorov: {
    label: "Mezha / Radio Liberty: Gouverneur von Saporischschja über 700.000 Einwohner und 200.000 Vertriebene",
    url: "https://mezha.net/eng/bukvy/6087c2ab_zaporizhzhia_governor_sees/"
  },
  undp: {
    label: "UNDP Ukraine: Saporischschja, eine Stadt, in der Menschen bleiben wollen (April 2026)",
    url: "https://www.undp.org/ukraine/stories/zaporizhzhia-city-people-want-stay"
  },
  hnrp: {
    label: "UN OCHA: Humanitärer Bedarfs- und Hilfsplan Ukraine 2026",
    url: "https://humanitarianaction.info/document/ukraine-humanitarian-needs-and-response-plan-2026/article/12-humanitarian-needs-and-risks-3"
  },
  unicef: {
    label: "UNICEF Ukraine: Humanitärer Lagebericht Nr. 62 (Januar–September 2026)",
    url: "https://www.unicef.org/ukraine/en/media/60146/file/Ukraine%20Humanitarian%20Situation%20Report%20No.%2062%20-%20January-September%202026.pdf.pdf"
  },
  unHospital: {
    label: "UNDP Ukraine: ein Krankenhaus in Saporischschja, getragen von Personal und Partnern",
    url: "https://www.undp.org/ukraine/the-lights-stay-on/it-is-important-to-know-we-are-not-alone"
  },
  unDisabled: {
    label: "UN Ukraine: humanitäre Hilfe für Binnenvertriebene mit Behinderung",
    url: "https://ukraine.un.org/en/node/304285"
  },
  euDonate: {
    label: "Europäische Kommission: wie Sie für Menschen in der Ukraine spenden können",
    url: "https://commission.europa.eu/topics/eu-solidarity-ukraine/donate_en"
  },
  unNewsEvac: {
    label: "UN News: Flucht von der Front in der Ukraine (November 2025)",
    url: "https://news.un.org/en/story/2025/11/1166410"
  },
  euronewsEvac: {
    label: "Euronews: Evakuierung von Kindern und Eltern aus den Regionen Saporischschja und Dnipropetrowsk (Januar 2026)",
    url: "https://www.euronews.com/2026/01/02/ukraine-orders-evacuation-of-3000-children-and-parents-from-two-regions-as-russian-forces-"
  },
  euromaidanEvac: {
    label: "Euromaidan Press: Zwangsevakuierung von Kindern aus Frontgebieten, Huljajpole (Januar 2026)",
    url: "https://euromaidanpress.com/2026/01/02/ukraine-orders-forced-evacuation-of-children-from-frontline-areas/"
  },
  mezhaEvac: {
    label: "Mezha: Evakuierung aus Frontgemeinden der Region Saporischschja und Hotlines",
    url: "https://mezha.net/eng/?p=641993"
  },
  helpage: {
    label: "HelpAge International: Unterstützung älterer Menschen in der Ukraine",
    url: "https://www.helpage.org/what-we-do/humanitarian-action/supporting-older-people-in-ukraine/"
  },
  helpagePension: {
    label: "HelpAge International: Millionen ältere Ukrainer leiden nach drei Jahren Krieg",
    url: "https://www.helpage.org/news/millions-of-older-ukrainians-continue-to-suffer-after-three-years-of-war/"
  },
  unhcrOlder: {
    label: "UNHCR Ukraine: Schutz älterer Menschen in Krieg und Vertreibung (April 2026)",
    url: "https://www.unhcr.org/sites/ua/files/2026-04/Protection%20of%20Older%20People%20in%20War%20&%20Displacement.pdf"
  },
  wfp: {
    label: "Welternährungsprogramm: Ukraine-Appell, Familien in Frontnähe",
    url: "https://www.wfp.org/support-us/stories/ukraine-appeal"
  },
  cedem: {
    label: "CEDEM: neue Regeln für ausländische Freiwillige in der Ukraine ab 1. Juli 2026",
    url: "https://cedem.org.ua/en/news/new-rules-foreign-volunteers/"
  },
  redCrossVolunteer: {
    label: "Ukrainisches Rotes Kreuz: Freiwilligenarbeit",
    url: "https://redcross.org.ua/en/news/2026/03/142153/"
  }
};

const p = HELP_BASE_PATH_DE;

const guides: HelpGuide[] = [
  {
    slug: "saporischschja-helfen",
    title: "Saporischschja helfen: Praktische Wege, eine Stadt an der Front zu unterstützen",
    metaTitle: "Saporischschja helfen: So unterstützen Sie die Frontstadt",
    description:
      "Saporischschja liegt 20 km von der Front und beherbergt rund 200.000 Vertriebene. So können Sie von überall helfen: mit Geld, Sachspenden oder Ihrem Können.",
    image: "/help/help-zaporizhzhia-hero.svg",
    imageAlt: "Illustration von Saporischschja in der Abenddämmerung mit Fluss und Staudamm",
    keywords: ["Saporischschja helfen", "Spenden Saporischschja", "Hilfe für Saporischschja", "humanitäre Hilfe Saporischschja"],
    lead:
      "Saporischschja ist eine Stadt mit rund 700.000 Einwohnern im Süden der Ukraine, etwa 20 Kilometer von der Frontlinie entfernt. Rund 200.000 Menschen hier sind aus besetzten und frontnahen Orten geflohen. Sie können ihnen von überall auf der Welt helfen.",
    sections: [
      {
        heading: "Warum Saporischschja jetzt Hilfe braucht",
        paragraphs: [
          "Seit 2022 ist die Stadt Zufluchtsort für Familien aus Melitopol, Berdjansk, Polohy, Huljajpole und anderen Orten der Region sowie aus den Regionen Cherson, Donezk und Luhansk und von der Krim. Viele kamen mit einer einzigen Tasche und ohne Arbeit.",
          "Das UN-Entwicklungsprogramm UNDP beschreibt Saporischschja als humanitären und sozialen Knotenpunkt für Gemeinden unter Besatzung oder an der Front. Die Stadt lebt mit regelmäßigen Raketen-, Drohnen- und Gleitbombenangriffen und mit Stromausfällen nach Angriffen auf die Energieversorgung."
        ]
      },
      {
        heading: "Fünf Wege, aus dem Ausland zu helfen",
        bullets: [
          "Geld an eine örtliche Organisation spenden, die die Familien kennt. Geld kauft genau das, was fehlt, vor Ort und ohne Versandkosten.",
          "Einen konkreten Bedarf finanzieren: ein Winterpaket, Schulsachen, Medikamente, eine Powerbank oder einen Heizlüfter für eine Familie.",
          `Sachspenden nur nach Rücksprache schicken. Siehe [Geld oder Sachspenden?](${p}/geld-oder-sachspenden-ukraine).`,
          "Ihr Können anbieten: Übersetzung, Design, IT, rechtliche oder psychologische Beratung online.",
          "Geprüfte Geschichten und Aufrufe mit Freunden, Gemeinde, Schule oder Firma teilen."
        ]
      },
      {
        heading: "Wem wir helfen",
        paragraphs: [
          `Der Fonds zur Entwicklung von Möglichkeiten (Фонд розвитку можливостей) arbeitet in Saporischschja mit [vertriebenen Familien](${p}/binnenvertriebenen-ukraine-helfen), [Kindern](${p}/kindern-in-der-ukraine-helfen) und [Menschen mit Behinderung](${p}/menschen-mit-behinderung-ukraine-helfen). Schreiben Sie uns, und wir sagen Ihnen, was diese Woche gebraucht wird.`
        ]
      },
      {
        heading: "Bevor Sie spenden",
        paragraphs: [
          `Spenden Sie an Organisationen, die Sie überprüfen können. Fragen Sie nach offiziellen Daten, Registrierung und Berichten und lesen Sie, [wie man eine ukrainische Hilfsorganisation prüft](${p}/ukrainische-hilfsorganisation-pruefen). Wer lieber an große Organisationen spendet, findet bei der Europäischen Kommission eine Liste humanitärer Partner in der Ukraine.`
        ]
      }
    ],
    sources: [src.fedorov, src.undp, src.euDonate]
  },
  {
    slug: "binnenvertriebenen-ukraine-helfen",
    title: "Binnenvertriebenen in der Ukraine helfen: Was Familien wirklich brauchen",
    metaTitle: "Binnenvertriebenen in der Ukraine helfen – so geht es",
    description:
      "Rund 3,5 Millionen Ukrainer sind im eigenen Land vertrieben. Was vertriebene Familien am dringendsten brauchen und wie Sie ihnen in Saporischschja helfen.",
    image: "/help/help-displaced-people.svg",
    imageAlt: "Illustration einer vertriebenen Familie mit Koffer auf dem Weg zu einem Haus mit Herz",
    keywords: ["Binnenvertriebene Ukraine helfen", "Vertriebene Ukraine spenden", "Binnenflüchtlinge Ukraine"],
    lead:
      "Nicht alle Ukrainer, die vor dem Krieg geflohen sind, haben das Land verlassen. Rund 3,5 Millionen Menschen sind innerhalb der Ukraine vertrieben, viele von ihnen leben in Frontstädten wie Saporischschja.",
    sections: [
      {
        heading: "Wer Binnenvertriebene sind",
        paragraphs: [
          "Binnenvertriebene mussten ihr Zuhause verlassen, sind aber in der Ukraine geblieben. In Saporischschja kommen die meisten aus dem besetzten Süden der Region sowie aus den Regionen Cherson, Donezk und Luhansk und von der Krim.",
          "Manche haben Arbeit gefunden und ihr Leben neu aufgebaut. Andere, oft ältere Menschen, alleinerziehende Mütter und Menschen mit Behinderung, sind auf Sozialleistungen und Hilfsorganisationen angewiesen."
        ]
      },
      {
        heading: "Was vertriebene Familien am dringendsten brauchen",
        bullets: [
          "Wohnen: Miete, Reparaturen der Unterkunft, Möbel und Bettzeug.",
          "Lebensmittel- und Hygienepakete, besonders für große Familien und ältere Menschen.",
          "Medikamente und ärztliche Versorgung bei chronischen Krankheiten.",
          "Hilfe im Winter: warme Kleidung, Heizlüfter, Powerbanks und Generatoren.",
          "Hilfe bei Arbeitssuche, Umschulung und Kinderbetreuung.",
          "Rechtsberatung zu Dokumenten, Leistungen und zurückgelassenem Eigentum."
        ]
      },
      {
        heading: "Wie Sie helfen können",
        paragraphs: [
          "Am flexibelsten ist Geld für eine örtliche Organisation, die jede Familie kennt. Damit lassen sich eine Monatsmiete, Medikamente oder Schulsachen für ein Kind bezahlen, ohne Versandkosten.",
          "Sie können auch einen konkreten Bedarf finanzieren. Schreiben Sie uns, und wir schlagen Familien und Dinge vor, die zu Ihrer Spende passen."
        ]
      },
      {
        heading: "Vertreibung in Zahlen",
        paragraphs: [
          "Nach Schätzung der Vereinten Nationen brauchen 2026 in der Ukraine 10,8 Millionen Menschen humanitäre Hilfe. Allein in Saporischschja sind laut dem Leiter der Regionalverwaltung rund 200.000 Einwohner Vertriebene."
        ]
      }
    ],
    sources: [src.unicef, src.hnrp, src.fedorov]
  },
  {
    slug: "kindern-in-der-ukraine-helfen",
    title: "Kindern in der Ukraine helfen, die unter dem Krieg leiden",
    metaTitle: "Kindern in der Ukraine helfen: Schule, Wärme und Sicherheit",
    description:
      "2,2 Millionen Kinder in der Ukraine brauchen humanitäre Hilfe. Praktische Wege, Kinder in der Frontstadt Saporischschja zu unterstützen: Schule, Wärme, Sicherheit.",
    image: "/help/help-children.svg",
    imageAlt: "Illustration von Kindern, die an einer Staffelei ein sonniges Bild malen",
    keywords: ["Kindern in der Ukraine helfen", "Spenden für Kinder Ukraine", "Kinder Saporischschja Hilfe"],
    lead:
      "UNICEF zählt in der Ukraine 2,2 Millionen Kinder, die Hilfe brauchen. In Saporischschja wachsen Kinder mit Luftalarm, Unterricht im Schutzraum und Nächten ohne Strom auf.",
    sections: [
      {
        heading: "Kindheit in einer Frontstadt",
        paragraphs: [
          "Viele Schulen in Saporischschja unterrichten online oder in unterirdischen Klassenzimmern. Kinder vertriebener Familien haben oft auf einmal ihr Zuhause, ihre Freunde und ihren Alltag verloren.",
          "Häufige Angriffe und Stromausfälle erschweren Lernen, Schlafen und Spielen. Kinderpsychologen sprechen von Stress, Angst und dem Bedürfnis nach einem sicheren, verlässlichen Ort."
        ]
      },
      {
        heading: "Was Kinder brauchen",
        bullets: [
          "Schulsachen, Rucksäcke und Tablets oder Laptops für den Online-Unterricht.",
          "Warme Kleidung und Schuhe für den Winter.",
          "Sichere Freizeit: Kunst, Sport und Kurse, die Kindern einen normalen Alltag geben.",
          "Psychologische Unterstützung für Kinder und Eltern.",
          "Babynahrung, Windeln und Hygieneartikel für Familien mit kleinen Kindern."
        ]
      },
      {
        heading: "So helfen Sie",
        paragraphs: [
          "Finanzieren Sie über eine örtliche Stiftung ein Schulpaket, eine Winterausstattung oder einen Kurs für ein Halbjahr. Bitten Sie um ein Foto oder einen Beleg; seriöse Organisationen schicken ihn ohne Umstände.",
          "Bitte fragen Sie nicht nach persönlichen Fotos von Kindern für soziale Netzwerke. Viele Familien haben Angst um Angehörige, die noch unter Besatzung leben."
        ]
      }
    ],
    sources: [src.unicef, src.hnrp]
  },
  {
    slug: "menschen-mit-behinderung-ukraine-helfen",
    title: "Menschen mit Behinderung in der Ukraine an der Front unterstützen",
    metaTitle: "Menschen mit Behinderung in der Ukraine helfen",
    description:
      "Menschen mit Behinderung haben die schwierigsten Evakuierungen und die am wenigsten zugänglichen Schutzräume. So helfen Sie Menschen mit Behinderung in Saporischschja.",
    image: "/help/help-people-with-disabilities.svg",
    imageAlt: "Illustration einer Person im Rollstuhl mit Begleitung an einer barrierefreien Rampe",
    keywords: ["Menschen mit Behinderung Ukraine helfen", "Rollstuhl Ukraine spenden", "Behinderung Krieg Ukraine"],
    lead:
      "Für einen Menschen im Rollstuhl bedeutet Luftalarm Treppen in einen Keller und einen Aufzug, der bei Stromausfall stehen bleibt. Menschen mit Behinderung trifft der Krieg besonders hart.",
    sections: [
      {
        heading: "Warum der Krieg für Menschen mit Behinderung schwerer ist",
        paragraphs: [
          "Die Evakuierung aus Frontorten ist für Menschen, die nicht gehen oder sehen können, langsam und kompliziert. Viele kommen ohne ihre gewohnten Hilfsmittel, Medikamente oder Betreuer in Saporischschja an.",
          "Schutzräume, Wohnungen und Verkehrsmittel sind selten barrierefrei. Bei Stromausfall stehen Aufzüge und medizinische Geräte still."
        ]
      },
      {
        heading: "Was am meisten hilft",
        bullets: [
          "Mobilitätshilfen: Rollstühle, Rollatoren, Krücken und deren Reparatur.",
          "Strom für medizinische Geräte: Powerstations und Akkus.",
          "Hygiene- und Pflegeprodukte, auch Inkontinenzartikel für Erwachsene.",
          "Medikamente und Reha-Behandlungen.",
          "Hilfe zu Hause durch Pflegekräfte und Freiwillige sowie Fahrten zum Arzt."
        ]
      },
      {
        heading: "So helfen Sie",
        paragraphs: [
          "Hilfsmittel müssen zur Person passen: die richtige Rollstuhlgröße oder die richtige Akkukapazität. Deshalb ist es besser, eine konkrete Anfrage über eine örtliche Organisation zu finanzieren, als Geräte auf gut Glück zu verschicken.",
          "Schreiben Sie uns, und wir teilen aktuelle Anfragen von Menschen mit Behinderung in Saporischschja."
        ]
      },
      {
        heading: "Bisherige humanitäre Hilfe",
        paragraphs: [
          "Nach Angaben der UN hatten bis Ende August 2025 mehr als 130.000 Binnenvertriebene mit Behinderung in der Ukraine mindestens eine Form humanitärer Hilfe erhalten. Der Bedarf ist weit größer als die verfügbare Hilfe."
        ]
      }
    ],
    sources: [src.unDisabled, src.hnrp]
  },
  {
    slug: "winterhilfe-saporischschja",
    title: "Winter in Saporischschja: Familien durch Stromausfälle und Kälte helfen",
    metaTitle: "Winterhilfe Ukraine: Saporischschja durch Stromausfälle helfen",
    description:
      "Angriffe auf das Stromnetz lassen Saporischschja im Winter ohne Licht und Wärme. Was Familien brauchen, um warm zu bleiben, und wie Sie diesen Winter helfen.",
    image: "/help/help-winter-blackouts.svg",
    imageAlt: "Illustration eines verschneiten Fensters bei Nacht, einer Kerze und eines Generators bei Stromausfall",
    keywords: ["Winterhilfe Ukraine", "Generatoren für die Ukraine", "Ukraine Stromausfall helfen", "Saporischschja Winter"],
    lead:
      "Jeden Winter greift Russland das ukrainische Stromnetz an. In Saporischschja kann ein Angriff Wohnblocks bei Frost stunden- oder tagelang ohne Strom, Wasser und Heizung lassen.",
    sections: [
      {
        heading: "Was ein Stromausfall für eine Familie bedeutet",
        paragraphs: [
          "Fällt der Strom aus, stehen in Hochhäusern Aufzüge und Wasserpumpen still, oft auch die Heizung. Ältere Menschen und Menschen mit Behinderung sitzen dann in kalten Wohnungen in oberen Etagen fest.",
          "Vertriebene Familien mieten meist die günstigsten Wohnungen, und die sind oft am schlechtesten gedämmt."
        ]
      },
      {
        heading: "Was durch den Winter hilft",
        bullets: [
          "Warme Kleidung, Decken und Schlafsäcke.",
          "Powerbanks, Akkulampen und tragbare Powerstations.",
          "Heizgeräte und Brennstoff, wo sie sicher genutzt werden können.",
          "Generatoren für Schutzräume, Gemeindezentren und Häuser mit hilfsbedürftigen Bewohnern.",
          "Fensterreparaturen nach Druckwellenschäden."
        ]
      },
      {
        heading: "So helfen Sie diesen Winter",
        paragraphs: [
          "Winterhilfe ist dringend und saisonal, Tempo zählt. Geld, das im November und Dezember ankommt, wird innerhalb weniger Tage vor Ort zu Decken, Lampen und Powerstations.",
          "Schreiben Sie uns, um ein Winterpaket für eine Familie oder eine Powerstation für einen Menschen zu finanzieren, der auf medizinische Geräte angewiesen ist."
        ]
      }
    ],
    sources: [src.undp, src.unHospital, src.hnrp]
  },
  {
    slug: "geld-oder-sachspenden-ukraine",
    title: "Geld oder Sachspenden? So schicken Sie humanitäre Hilfe in die Ukraine",
    metaTitle: "Geld oder Sachspenden? Hilfsgüter in die Ukraine schicken",
    description:
      "Lieber Geld spenden oder ein Paket mit Hilfsgütern schicken? Vor- und Nachteile beider Wege und wie humanitäre Hilfe richtig nach Saporischschja kommt.",
    image: "/help/help-money-or-supplies.svg",
    imageAlt: "Illustration einer Münze und von Kartons mit Hilfsgütern, zwei Wege der Hilfe",
    keywords: ["Hilfsgüter Ukraine schicken", "Sachspenden Ukraine", "Geld oder Sachspenden Ukraine", "Paket in die Ukraine"],
    lead:
      "Viele Menschen möchten einen Karton mit Kleidung oder Lebensmitteln in die Ukraine schicken. Das ist ein guter Impuls, doch meistens bewirkt Geld mehr. So entscheiden Sie richtig.",
    sections: [
      {
        heading: "Warum Geld meistens mehr bewirkt",
        bullets: [
          "Die meisten Waren gibt es in ukrainischen Geschäften, oft günstiger als im Ausland.",
          "Der Versand aus dem Ausland kann so viel kosten wie die Waren selbst.",
          "Mit Geld wird genau das gekauft, was eine Familie diese Woche braucht, in der richtigen Größe.",
          "Einkäufe vor Ort stützen ukrainische Betriebe und Arbeitsplätze."
        ]
      },
      {
        heading: "Wann Sachspenden sinnvoll sind",
        bullets: [
          "Spezielle Dinge, die in der Ukraine knapp oder teuer sind, etwa manche medizinische Geräte.",
          "Große Spenden von Unternehmen, abgestimmt mit der empfangenden Organisation.",
          "Dinge, um die der Empfänger ausdrücklich gebeten hat."
        ]
      },
      {
        heading: "So schicken Sie Sachspenden richtig",
        paragraphs: [
          "Fragen Sie die empfangende Organisation immer vorher, was gebraucht wird. Unsortierte gebrauchte Kleidung bleibt oft ungenutzt.",
          "Klären Sie Lieferadresse und Papiere im Voraus. Pakete an Privatpersonen können verzollt werden, für humanitäre Fracht an Organisationen gelten eigene Regeln."
        ]
      },
      {
        heading: "Fragen Sie uns zuerst",
        paragraphs: [
          "Schreiben Sie uns per Telegram oder E-Mail, was Sie geben möchten. Wir sagen Ihnen, ob gerade Geld oder ein Paket mehr hilft."
        ]
      }
    ],
    sources: [src.euDonate]
  },
  {
    slug: "ukrainische-hilfsorganisation-pruefen",
    title: "Ukrainische Hilfsorganisation prüfen, bevor Sie spenden",
    metaTitle: "Seriös spenden: Ukrainische Hilfsorganisation prüfen",
    description:
      "Einfache Prüfschritte, ob eine ukrainische Hilfsorganisation echt ist: amtliche Register, Bankdaten, Berichte und Warnzeichen für Betrug.",
    image: "/help/help-check-charity.svg",
    imageAlt: "Illustration einer Lupe mit Häkchen über einem Registrierungsdokument",
    keywords: ["seriöse Ukraine Spenden", "Hilfsorganisation Ukraine prüfen", "Spendenbetrug Ukraine"],
    lead:
      "Die meisten, die um Hilfe für die Ukraine bitten, sind ehrlich. Doch auch Betrüger nutzen den Krieg. Ein paar einfache Prüfschritte schützen Ihr Geld und die Menschen, denen Sie helfen möchten.",
    sections: [
      {
        heading: "Amtliche Register prüfen",
        bullets: [
          "Jede registrierte ukrainische Organisation hat einen achtstelligen EDRPOU-Code. Fragen Sie danach.",
          "Suchen Sie den Code im Einheitlichen Staatsregister oder in kostenlosen Diensten wie Opendatabot oder YouControl: Name, Adresse, Gründungsdatum, Leitung.",
          "Prüfen Sie, ob die Organisation im Register der gemeinnützigen Organisationen der Staatlichen Steuerverwaltung steht."
        ]
      },
      {
        heading: "Bankdaten prüfen",
        bullets: [
          "Spenden sollten auf das Konto der Organisation gehen, nicht auf eine beliebige private Karte.",
          "Der Kontoinhaber muss mit dem registrierten Namen der Organisation übereinstimmen."
        ]
      },
      {
        heading: "Nach Berichten fragen",
        paragraphs: [
          "Gute Organisationen zeigen, was sie gekauft haben und wer es bekommen hat: Belege, Fotos, kurze Berichte. Fragen Sie vor und nach der Spende danach."
        ]
      },
      {
        heading: "Warnzeichen",
        bullets: [
          "Druck, sofort zu spenden, oder emotionale Nachrichten ohne Details.",
          "Zahlung nur in Kryptowährung oder mit Geschenkkarten.",
          "Kein echter Ansprechpartner oder keine Antworten auf Fragen.",
          "Kopierte Fotos von Kindern oder zerstörten Häusern, die auch auf anderen Websites auftauchen."
        ]
      },
      {
        heading: "Uns prüfen",
        paragraphs: [
          "Fragen Sie uns per Telegram oder E-Mail nach den Registrierungsdaten und Berichten des Fonds zur Entwicklung von Möglichkeiten; wir schicken sie Ihnen, bevor Sie spenden."
        ]
      }
    ],
    sources: [src.euDonate]
  },
  {
    slug: "unternehmen-ukraine-helfen",
    title: "Wie Unternehmen der Ukraine und Saporischschja helfen können",
    metaTitle: "Wie Unternehmen der Ukraine helfen: Spenden, Jobs, Know-how",
    description:
      "Firmen können mehr als spenden: Mitarbeiterspenden verdoppeln, Ausstattung finanzieren, Remote-Jobs und Know-how bieten. Praktische Wege für Unternehmen.",
    image: "/help/help-businesses.svg",
    imageAlt: "Illustration eines Bürogebäudes mit Herz, ein Unternehmen unterstützt die Ukraine",
    keywords: ["Unternehmen Ukraine helfen", "Firmenspende Ukraine", "Unternehmen Spende Ukraine"],
    lead:
      "Unternehmen können der Ukraine auf eine Weise helfen, die Einzelnen nicht möglich ist: mit größeren Spenden, Ausstattung, Arbeitsplätzen und Fachwissen.",
    sections: [
      {
        heading: "Wie ein Unternehmen helfen kann",
        bullets: [
          "Firmenspenden oder Verdopplung der Spenden von Mitarbeitenden.",
          "Ausstattung für einen Schutzraum, eine Schule oder ein Gemeindezentrum: Generatoren, Laptops, Möbel.",
          "Eigene Produkte spenden, wo sie wirklich gebraucht werden.",
          "Remote-Jobs oder freie Aufträge für vertriebene Ukrainer.",
          "Pro-bono-Fachwissen: Recht, Buchhaltung, IT, Design, Übersetzung, Marketing."
        ]
      },
      {
        heading: "Ein Projekt statt einer einmaligen Aktion",
        paragraphs: [
          "Am wirksamsten ist Unternehmenshilfe, die mit der empfangenden Organisation geplant wird: ein klares Ziel, ein Budget und am Ende ein Bericht. So können auch die Mitarbeitenden verfolgen, was ihre Hilfe bewirkt.",
          "Schreiben Sie uns, und wir schlagen ein Projekt in Saporischschja vor, das zur Größe und zum Können Ihres Unternehmens passt."
        ]
      }
    ],
    sources: [src.euDonate, src.hnrp]
  },
  {
    slug: "leben-in-saporischschja",
    title: "Leben in Saporischschja: Eine Stadt 20 km von der Front",
    metaTitle: "Leben in Saporischschja heute: eine Frontstadt in der Ukraine",
    description:
      "Wie der Alltag in Saporischschja aussieht, einer Stadt mit 700.000 Einwohnern 20 km von der Front: Angriffe, Stromausfälle, Vertriebene und Menschen, die bleiben.",
    image: "/help/help-life-in-zaporizhzhia.svg",
    imageAlt: "Illustration einer Straßenbahn vor Wohnblocks in Saporischschja mit einer Sonnenblume",
    keywords: ["Leben in Saporischschja", "Saporischschja heute", "Saporischschja Frontstadt"],
    lead:
      "Saporischschja ist eine der großen Industriestädte der Ukraine, am Dnipro im Südosten des Landes. Heute ist sie auch eine Frontstadt: Anfang 2026 lag die Front etwa 20 Kilometer entfernt.",
    sections: [
      {
        heading: "Eine Stadt, die weiterarbeitet",
        paragraphs: [
          "Straßenbahnen fahren, Fabriken arbeiten, Geschäfte und Cafés haben geöffnet. Rettungskräfte, Energietechniker und Ärzte gehen auf denselben Straßen zur Schicht, auf denen ihre Familien leben.",
          "UNDP beschreibt die Stadt als humanitären und sozialen Knotenpunkt für Gemeinden unter Besatzung oder an der Front."
        ]
      },
      {
        heading: "Leben mit Angriffen",
        paragraphs: [
          "Raketen-, Drohnen- und Gleitbombenangriffe gehören zum Alltag. Angriffe auf die Energieversorgung führen zu Stromausfällen, und Luftalarm kann stundenlang dauern.",
          "Krankenhäuser arbeiten unter diesem Druck weiter; mit EU-Mitteln hat UNDP Saporischschja 2025 zwei Kraft-Wärme-Kopplungsanlagen übergeben, damit Strom und Wärme fließen."
        ]
      },
      {
        heading: "Ein Zuhause für Vertriebene",
        paragraphs: [
          "In Saporischschja leben rund 700.000 Menschen, etwa 200.000 von ihnen sind Vertriebene, so Gouverneur Iwan Fedorow. Viele kamen aus Melitopol, Berdjansk und anderen besetzten Orten der Region.",
          `Unsere Redaktion arbeitet in Saporischschja, und der Fonds zur Entwicklung von Möglichkeiten hilft hier vertriebenen Familien, Kindern und Menschen mit Behinderung. [So können Sie helfen](${p}).`
        ]
      }
    ],
    sources: [src.undp, src.unHospital, src.fedorov]
  },
  {
    slug: "aelteren-menschen-ukraine-helfen",
    title: "Älteren Menschen in der Ukraine im Krieg helfen",
    metaTitle: "Älteren Menschen in der Ukraine helfen: Senioren im Krieg",
    description:
      "Ein Viertel der Ukrainer ist über 60, viele blieben in Frontorten zurück. So helfen Sie älteren Menschen in Saporischschja mit Essen, Medikamenten, Wärme und Gesellschaft.",
    image: "/help/help-older-people.svg",
    imageAlt: "Illustration einer Freiwilligen, die einer älteren Frau mit Stock Lebensmittel bringt",
    keywords: ["ältere Menschen Ukraine helfen", "Senioren Ukraine spenden", "Rentner Ukraine Hilfe", "Oma Ukraine Patenschaft"],
    lead:
      "Die Ukraine gilt als älteste humanitäre Krise der Welt: Etwa ein Viertel der Menschen ist über 60. Viele blieben in Frontorten, als jüngere Angehörige gingen, und sind beim Stromausfall oft allein.",
    sections: [
      {
        heading: "Warum ältere Menschen besondere Aufmerksamkeit brauchen",
        paragraphs: [
          "Laut UNHCR entfielen 2025 in Frontgebieten fast die Hälfte der zivilen Todesopfer auf Menschen über 60, obwohl sie ein Viertel der Bevölkerung ausmachen. Die meisten, die in Frontorten bleiben, sind ältere Menschen.",
          "Die Renten sind niedrig. In einer Umfrage von HelpAge sagten 68 % der älteren Ukrainer, dass ihre Rente nicht einmal für Grundbedürfnisse wie Essen oder Heizung reicht; viele lassen Mahlzeiten aus oder bleiben in kalten Wohnungen, um Geld zu sparen."
        ]
      },
      {
        heading: "Was ältere Menschen in Saporischschja brauchen",
        bullets: [
          "Lebensmittelpakete und warme Mahlzeiten, besonders für Alleinlebende.",
          "Medikamente bei chronischen Krankheiten: Herz, Blutdruck, Diabetes.",
          "Warme Kleidung, Decken und Heizgeräte für den Winter.",
          "Lampen und Powerbanks für Stromausfälle sowie Hörgeräte oder Brillen.",
          "Jemanden, der vorbeikommt, anruft und zum Arzt begleitet."
        ]
      },
      {
        heading: "So helfen Sie",
        paragraphs: [
          `Finanzieren Sie ein monatliches Lebensmittel- und Medikamentenpaket für einen älteren Menschen. Manche Spender übernehmen das für ein ganzes Jahr, wie eine Patenschaft für Großeltern; siehe [Patenschaft für eine Familie](${p}/patenschaft-ukrainische-familie).`,
          "Viele ältere Menschen, die aus den Frontdörfern der Region evakuiert wurden, kommen mit sehr wenig in Saporischschja an. Schreiben Sie uns, und wir erzählen Ihnen von einem bestimmten Menschen und davon, was er braucht."
        ]
      }
    ],
    sources: [src.helpage, src.unhcrOlder, src.helpagePension]
  },
  {
    slug: "evakuierten-ukraine-helfen",
    title: "Menschen helfen, die aus Frontorten der Ukraine evakuiert wurden",
    metaTitle: "Evakuierten aus Frontorten der Ukraine helfen",
    description:
      "Aus den Frontdörfern der Region Saporischschja wird weiter evakuiert. Was Evakuierte in den ersten Wochen brauchen und wie Sie ihnen beim Neuanfang helfen.",
    image: "/help/help-evacuees.svg",
    imageAlt: "Illustration eines Evakuierungsbusses mit Koffern, der vom Rauch weg in Sicherheit fährt",
    keywords: ["Evakuierte Ukraine helfen", "Evakuierung Front Ukraine spenden", "Region Saporischschja Evakuierung"],
    lead:
      "Wenn sich die Front verschiebt, werden Menschen aus Dörfern und Kleinstädten der Region Saporischschja evakuiert, oft mit nur wenigen Minuten zum Packen. Viele kommen zuerst in die Stadt Saporischschja.",
    sections: [
      {
        heading: "Evakuierungen aus der Region Saporischschja",
        paragraphs: [
          "Ende 2025 nahmen russische Truppen Huljajpole im Osten der Region ein. Im Januar 2026 ordnete die Ukraine die Evakuierung von mehr als 3.000 Kindern mit ihren Eltern aus Frontorten der Regionen Saporischschja und Dnipropetrowsk an.",
          "Auch Erwachsene werden weiter aus Frontgemeinden evakuiert, oft unter Drohnenangriffen. Polizei und Freiwilligengruppen holen die Menschen heraus, viele von ihnen sind älter oder können nicht gehen."
        ]
      },
      {
        heading: "Was Evakuierte in den ersten Wochen brauchen",
        bullets: [
          "Eine Unterkunft: Miete, ein Bett, Bettzeug und Küchengrundausstattung.",
          "Kleidung und Schuhe, denn viele gehen mit nur einer Tasche.",
          "Medikamente und einen Arzt, oft für unbehandelte chronische Krankheiten.",
          "Bargeld für die ersten Wochen, bis Sozialleistungen fließen.",
          "Hilfe bei Dokumenten, der Registrierung als Vertriebene und Leistungen.",
          "Psychologische Unterstützung nach dem Schock, das Zuhause zu verlassen."
        ]
      },
      {
        heading: "So helfen Sie",
        paragraphs: [
          "UN-Organisationen berichten, dass 46 % der Menschen in Transitzentren älter oder in ihrer Mobilität eingeschränkt sind; Wohnraum gehört zu den größten Lücken. Geld für eine örtliche Organisation kann noch in derselben Woche die erste Monatsmiete oder ein Bett bezahlen.",
          `Schreiben Sie uns, und wir verbinden Ihre Hilfe mit einer Familie, die gerade in Saporischschja angekommen ist. Mehr dazu, wie Sie [Binnenvertriebenen helfen](${p}/binnenvertriebenen-ukraine-helfen).`
        ]
      }
    ],
    sources: [src.euronewsEvac, src.euromaidanEvac, src.unNewsEvac]
  },
  {
    slug: "patenschaft-ukrainische-familie",
    title: "Patenschaft für eine ukrainische Familie mit einer monatlichen Spende",
    metaTitle: "Patenschaft für eine ukrainische Familie: monatlich helfen",
    description:
      "Eine kleine monatliche Spende für eine Familie in Saporischschja deckt Essen, Medikamente oder Miete. Wie eine Familienpatenschaft funktioniert und wie Sie starten.",
    image: "/help/help-sponsor-family.svg",
    imageAlt: "Illustration einer Familie neben einem Kalender mit einem Herz in jedem Monat",
    keywords: ["Patenschaft Ukraine Familie", "monatlich spenden Ukraine", "Familie in der Ukraine unterstützen", "Patenschaft Ukraine"],
    lead:
      "Einmalige Spenden helfen im Notfall. Regelmäßige Unterstützung für eine Familie ermöglicht es ihr zu planen: die Miete zahlen, Medikamente rechtzeitig kaufen und die Kinder in der Schule halten.",
    sections: [
      {
        heading: "Warum monatliche Hilfe wichtig ist",
        paragraphs: [
          "Vertriebene Familien und ältere Menschen in Saporischschja leben von kleinen Sozialleistungen, die selten für Miete, Essen und Medikamente zusammen reichen. Ein fester Betrag jeden Monat schließt diese Lücke.",
          "Die Aufmerksamkeit für den Krieg lässt nach, die Spenden gehen zurück, der Bedarf bleibt. Monatliche Spender sorgen dafür, dass die Hilfe weitergeht."
        ]
      },
      {
        heading: "Was eine Patenschaft abdecken kann",
        bullets: [
          "Lebensmittel und Hygieneartikel für eine Familie jeden Monat.",
          "Medikamente für einen älteren Menschen oder einen Menschen mit Behinderung.",
          "Einen Teil der Miete für eine vertriebene Familie.",
          "Schulsachen, Kurse oder Nachhilfe für ein Kind.",
          "Nebenkosten und Heizung im Winter."
        ]
      },
      {
        heading: "So funktioniert es bei uns",
        bullets: [
          "Schreiben Sie uns per Telegram oder E-Mail, wie viel Sie monatlich geben können.",
          "Wir schlagen eine Familie oder einen Menschen vor, dessen Bedarf zu Ihrem Betrag passt.",
          "Sie bekommen kurze Updates mit Belegen und, wenn die Familie einverstanden ist, Fotos.",
          "Sie können jederzeit aufhören oder den Betrag ändern."
        ]
      },
      {
        heading: "Privatsphäre und Würde",
        paragraphs: [
          "Wir teilen Vornamen und Bedarf, keine Adressen oder vollen Namen. Viele Familien haben Angehörige in besetzten Gebieten, ihre Sicherheit geht vor."
        ]
      }
    ],
    sources: [src.helpagePension, src.hnrp]
  },
  {
    slug: "ehrenamt-ukraine-aus-dem-ausland",
    title: "Ehrenamtlich für die Ukraine helfen – auch aus dem Ausland",
    metaTitle: "Ehrenamt für die Ukraine aus dem Ausland: online und vor Ort",
    description:
      "Um der Ukraine ehrenamtlich zu helfen, müssen Sie nicht an die Front reisen. Aufgaben von zu Hause, die Saporischschja helfen, und was 2026 vor einer Reise wichtig ist.",
    image: "/help/help-volunteer-abroad.svg",
    imageAlt: "Illustration eines Globus und eines Laptops mit Herz, Ehrenamt für die Ukraine aus dem Ausland",
    keywords: ["Ehrenamt Ukraine", "Freiwillige Ukraine aus dem Ausland", "online helfen Ukraine", "Freiwilligenarbeit Ukraine 2026"],
    lead:
      "Tausende Menschen im Ausland möchten nicht nur Geld, sondern auch Zeit geben. Vieles von dem, was der Ukraine am meisten hilft, lässt sich von zu Hause aus erledigen.",
    sections: [
      {
        heading: "Ehrenamt von zu Hause",
        bullets: [
          "Briefe, Berichte und Aufrufe ins Deutsche, Englische und andere Sprachen übersetzen.",
          "Spenden sammeln in Ihrer Stadt, Gemeinde, Schule oder Firma.",
          "Design, Video und Social Media für kleine ukrainische Organisationen.",
          "IT-Hilfe: Websites, Formulare, Tabellen, Online-Sicherheit.",
          "Online-Unterricht und Gesprächsübungen für Kinder und Erwachsene.",
          "Rechtliche, medizinische oder psychologische Beratung, wenn Sie vom Fach sind."
        ]
      },
      {
        heading: "Ehrenamt in der Ukraine",
        paragraphs: [
          "Eine Reise in die Ukraine ist eine ernste Entscheidung. Frontstädte wie Saporischschja werden regelmäßig angegriffen, arbeiten Sie deshalb über eine etablierte Organisation mit Sicherheitsplan und Versicherung.",
          "Seit dem 1. Juli 2026 können ausländische Freiwillige und humanitäre Helfer eine befristete Aufenthaltserlaubnis beantragen, ohne vorher ein Langzeitvisum zu haben. Einzelheiten erfahren Sie beim Staatlichen Migrationsdienst der Ukraine."
        ]
      },
      {
        heading: "Ehrenamtlich bei uns",
        paragraphs: [
          "Wir brauchen besonders Hilfe bei Übersetzungen, beim Spendensammeln im Ausland und dabei, die Geschichten von Familien aus Saporischschja bekannt zu machen. Schreiben Sie uns, was Sie können und wie viele Stunden im Monat Sie haben."
        ]
      }
    ],
    sources: [src.cedem, src.redCrossVolunteer]
  },
  {
    slug: "frontorte-ukraine-helfen",
    title: "Menschen in Frontnähe in der Ukraine helfen",
    metaTitle: "Menschen in Frontorten der Ukraine helfen",
    description:
      "Rund eine Million Menschen leben in der Ukraine nahe der Front, wo Läden, Praxen und Strom oft ausfallen. Was Frontgemeinden brauchen und wie Sie helfen.",
    image: "/help/help-frontline-communities.svg",
    imageAlt: "Illustration eines kleinen Dorfes an der Front mit beschädigtem Dach und einem Hilfstransporter",
    keywords: ["Frontorte Ukraine helfen", "Hilfe Frontgemeinden Ukraine", "Dörfer an der Front Ukraine", "Region Saporischschja Hilfe"],
    lead:
      "Nicht alle können oder wollen gehen. Ältere Menschen, Menschen, die kranke Angehörige pflegen, und alle, die nirgendwohin können, bleiben in Dörfern und Kleinstädten wenige Kilometer von den Kämpfen.",
    sections: [
      {
        heading: "Leben in Frontnähe",
        paragraphs: [
          "Nach Angaben des Welternährungsprogramms fällt es rund einer Million Menschen in Frontnähe jeden Tag schwer, an Lebensmittel zu kommen. Geschäfte schließen oder stehen leer, und Drohnen machen die Straßen gefährlich.",
          "Strom, Wasser und Gas fallen durch Angriffe aus, Praxen und Apotheken schließen. Laut UN leben rund 3,1 Millionen hilfsbedürftige Menschen im Umkreis von 50 km um die Front."
        ]
      },
      {
        heading: "Was am meisten hilft",
        bullets: [
          "Lebensmittelpakete und Trinkwasser, gebracht von Freiwilligen.",
          "Medikamente und Erste-Hilfe-Sets.",
          "Material, um zerstörte Fenster und Dächer abzudichten.",
          "Powerbanks, Lampen und Radios für lange Stromausfälle.",
          "Hilfe bei der Evakuierung für alle, die sich zum Gehen entschließen."
        ]
      },
      {
        heading: "So helfen Sie",
        paragraphs: [
          "Lieferungen in Frontdörfer sind riskant und teuer. Am besten übernehmen sie örtliche Organisationen, die Wege und Menschen kennen. Ihre Spende bezahlt Pakete und Treibstoff.",
          "Wenn Sie Angehörige in einer Frontgemeinde der Region Saporischschja haben, die gehen möchten: Die Behörden veröffentlichen Evakuierungs-Hotlines, darunter das Koordinierende Humanitäre Zentrum unter 0 800 339 291. Schreiben Sie uns, und wir helfen, den richtigen Kontakt zu finden."
        ]
      }
    ],
    sources: [src.wfp, src.hnrp, src.mezhaEvac]
  }
];

export const helpDe: HelpCopy = {
  lang: "de",
  ogLocale: "de_DE",
  dateLocale: "de-DE",
  basePath: HELP_BASE_PATH_DE,
  homePath: "/de",
  sectionName: "Hilfe für Saporischschja",
  fund: {
    name: "Fonds zur Entwicklung von Möglichkeiten",
    localName: "Фонд розвитку можливостей",
    description:
      "Eine gemeinnützige Stiftung in Saporischschja, die vertriebene Familien, Kinder und Menschen mit Behinderung in der Frontstadt unterstützt."
  },
  hub: {
    metaTitle: "Saporischschja helfen: Vertriebene und Kinder unterstützen",
    title: "Hilfe für Saporischschja: Vertriebene Familien, Kinder und Menschen mit Behinderung unterstützen",
    description:
      "So helfen Sie Menschen in Saporischschja: vertriebenen Familien, Kindern und Menschen mit Behinderung in einer Frontstadt der Ukraine. Praktische Ratgeber und direkter Kontakt.",
    keywords: [
      "Saporischschja helfen",
      "Spenden Saporischschja",
      "Ukraine spenden",
      "Binnenvertriebene Ukraine helfen",
      "Kindern in der Ukraine helfen",
      "Menschen mit Behinderung Ukraine helfen"
    ],
    eyebrow: "Hilfe für Saporischschja",
    ctaHelp: "Ich möchte helfen",
    ctaGuides: "Zu den Ratgebern",
    heroAlt: "Illustration von Saporischschja in der Abenddämmerung mit Fluss, Staudamm und einem Herz über der Stadt",
    shareAlt: "Illustration von Saporischschja in der Abenddämmerung mit einem Herz über der Stadt",
    factsLabel: "Saporischschja in Zahlen",
    sourceLabel: "Quelle",
    whoLabel: "Wer wir sind",
    whoParagraphs: [
      "Wir sind eine gemeinnützige Stiftung in Saporischschja, einer Stadt mit rund 700.000 Einwohnern etwa 20 Kilometer von der Front. Rund 200.000 Menschen hier sind aus besetzten und frontnahen Orten geflohen.",
      "Wir helfen drei Gruppen, die der Krieg am härtesten trifft:"
    ],
    whoBullets: [
      `[Binnenvertriebenen Familien](${p}/binnenvertriebenen-ukraine-helfen), die mit fast nichts angekommen sind;`,
      `[Kindern](${p}/kindern-in-der-ukraine-helfen), die mit Sirenen, Schutzräumen und Stromausfällen aufwachsen;`,
      `[Menschen mit Behinderung](${p}/menschen-mit-behinderung-ukraine-helfen), für die jeder Alarm und jeder Stromausfall schwerer ist.`
    ],
    whoOutro:
      "Sie können mit Geld, Sachspenden, Ausstattung oder Ihrem Können helfen, von überall auf der Welt. Schreiben Sie uns, und wir sagen Ihnen, was diese Woche gebraucht wird.",
    guidesLabel: "Ratgeber",
    guidesHeading: "So können Sie helfen",
    faqLabel: "Fragen",
    faqHeading: "Häufige Fragen",
    separateNote:
      "New Ukraine Daily ist die Redaktion; der Fonds zur Entwicklung von Möglichkeiten ist eine eigenständige Stiftung in derselben Stadt. Spenden an die Redaktion auf der [Support-Seite](/donate) finanzieren den Betrieb dieser Website und gehen nicht an die Stiftung.",
    otherLanguage: "This page in English"
  },
  facts: [
    { value: "≈ 200.000", label: "Vertriebene unter den rund 700.000 Einwohnern von Saporischschja", source: src.fedorov },
    { value: "≈ 20 km", label: "von der Stadt bis zur Front, Stand Anfang 2026", source: src.undp },
    { value: "10,8 Mio.", label: "Menschen in der Ukraine brauchen 2026 humanitäre Hilfe", source: src.hnrp }
  ],
  faq: [
    {
      question: "Wem hilft der Fonds zur Entwicklung von Möglichkeiten?",
      answer:
        "Binnenvertriebenen Familien, die aus besetzten und frontnahen Orten nach Saporischschja geflohen sind, Kindern und Menschen mit Behinderung in der Stadt."
    },
    {
      question: "Wie kann ich für Menschen in Saporischschja spenden?",
      answer:
        "Schreiben Sie uns per Telegram oder E-Mail. Wir antworten mit den offiziellen Daten der Stiftung und sagen Ihnen, wofür Ihre Spende gerade eingesetzt wird. Die Bankverbindung veröffentlichen wir auf dieser Seite, sobald sie bereitsteht."
    },
    {
      question: "Kann ich Kleidung, Lebensmittel oder Medikamente aus dem Ausland schicken?",
      answer:
        "Ja, aber fragen Sie uns bitte vorher. Der Bedarf ändert sich von Woche zu Woche, und Geld bewirkt oft mehr, weil vor Ort ohne Versand- und Zollkosten eingekauft werden kann."
    },
    {
      question: "Ist eine Spende hier dasselbe wie die Unterstützung der Redaktion von New Ukraine Daily?",
      answer:
        "Nein. Die PayPal-Seite der Redaktion finanziert den Betrieb der Website. Hilfe für vertriebene Familien, Kinder und Menschen mit Behinderung geht getrennt davon an die Stiftung."
    },
    {
      question: "Woher weiß ich, dass meine Hilfe ankommt?",
      answer:
        "Fragen Sie uns nach Fotos und Belegen für das, was gekauft und übergeben wurde. Vor einer Spende an eine ukrainische Organisation können Sie diese außerdem in den amtlichen Registern prüfen; unser Ratgeber erklärt, wie."
    }
  ],
  guides,
  guide: {
    byline: "Von Vladyslav Kot, Saporischschja",
    updated: "Aktualisiert am",
    sources: "Quellen",
    contactUs: "Kontakt aufnehmen →",
    moreGuides: "Weitere Ratgeber",
    allWays: "Alle Wege zu helfen →",
    otherLanguage: "Read in English →"
  },
  contact: {
    heading: "Sie möchten helfen? Schreiben Sie uns",
    text: "Sagen Sie uns, wie Sie helfen möchten: mit Geld, Sachspenden, Ausstattung oder Ihrem Können. Wir antworten, was in Saporischschja gerade gebraucht wird und wie es ankommt. Wir antworten auf Englisch, Ukrainisch und Russisch.",
    telegram: "Per Telegram schreiben",
    email: "E-Mail schreiben",
    emailSubject: "Hilfe für Saporischschja",
    telegramPrefix: "Telegram",
    emailPrefix: "E-Mail",
    bankNote:
      "Die Bankverbindung der Stiftung veröffentlichen wir hier in Kürze. Bis dahin schreiben Sie uns, und wir schicken Ihnen die offiziellen Daten direkt."
  },
  callout: {
    strong: "Möchten Sie Menschen in Saporischschja helfen?",
    text: "Vertriebene Familien, Kinder und Menschen mit Behinderung hier brauchen Unterstützung.",
    button: "So können Sie helfen →"
  }
};

