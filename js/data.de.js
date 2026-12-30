/*
 * Wortrelais – Inhalte
 * Wörter: [Artikel, Wort, Plural, Português, Notiz?]
 * Artikel "" = Verb / Adjektiv. Plural "–" = ohne gebräuchlichen Plural.
 * Sätze:  [Deutsch, Português]
 */
window.DATA_DE = {
  vocab: [
    {
      id: "v1", code: "F01", title: "Grundgrößen", pt: "Grandezas elétricas",
      words: [
        ["der", "Strom", "Ströme", "corrente elétrica"],
        ["die", "Spannung", "Spannungen", "tensão"],
        ["die", "Leistung", "Leistungen", "potência"],
        ["die", "Wirkleistung", "Wirkleistungen", "potência ativa", "Einheit: Watt (W)"],
        ["die", "Blindleistung", "–", "potência reativa", "Einheit: var"],
        ["die", "Scheinleistung", "–", "potência aparente", "Einheit: VA"],
        ["die", "Frequenz", "Frequenzen", "frequência"],
        ["der", "Widerstand", "Widerstände", "resistência"],
        ["die", "Impedanz", "Impedanzen", "impedância"],
        ["die", "Reaktanz", "Reaktanzen", "reatância"],
        ["der", "Leistungsfaktor", "Leistungsfaktoren", "fator de potência"],
        ["der", "Effektivwert", "Effektivwerte", "valor eficaz (RMS)"],
        ["der", "Scheitelwert", "Scheitelwerte", "valor de pico"],
        ["der", "Nennwert", "Nennwerte", "valor nominal"],
        ["der", "Drehstrom", "–", "corrente trifásica"]
      ]
    },
    {
      id: "v2", code: "F02", title: "Betriebsmittel", pt: "Equipamentos de potência",
      words: [
        ["der", "Transformator", "Transformatoren", "transformador"],
        ["der", "Leistungsschalter", "Leistungsschalter", "disjuntor"],
        ["der", "Trennschalter", "Trennschalter", "seccionadora"],
        ["der", "Erdungsschalter", "Erdungsschalter", "chave de aterramento"],
        ["die", "Sammelschiene", "Sammelschienen", "barramento"],
        ["der", "Generator", "Generatoren", "gerador"],
        ["der", "Stromwandler", "Stromwandler", "transformador de corrente (TC)"],
        ["der", "Spannungswandler", "Spannungswandler", "transformador de potencial (TP)"],
        ["der", "Überspannungsableiter", "Überspannungsableiter", "para-raios"],
        ["die", "Drossel", "Drosseln", "reator"],
        ["der", "Kondensator", "Kondensatoren", "capacitor"],
        ["die", "Freileitung", "Freileitungen", "linha aérea"],
        ["das", "Kabel", "Kabel", "cabo"],
        ["das", "Umspannwerk", "Umspannwerke", "subestação"],
        ["die", "Schaltanlage", "Schaltanlagen", "instalação de manobra (switchgear)"]
      ]
    },
    {
      id: "v3", code: "F03", title: "Fehler & Störungen", pt: "Faltas e perturbações",
      words: [
        ["der", "Kurzschluss", "Kurzschlüsse", "curto-circuito"],
        ["der", "Erdschluss", "Erdschlüsse", "falta à terra"],
        ["der", "Doppelerdschluss", "Doppelerdschlüsse", "dupla falta à terra"],
        ["die", "Überlast", "Überlasten", "sobrecarga"],
        ["der", "Überstrom", "Überströme", "sobrecorrente"],
        ["die", "Überspannung", "Überspannungen", "sobretensão"],
        ["die", "Unterspannung", "Unterspannungen", "subtensão"],
        ["der", "Lichtbogen", "Lichtbögen", "arco elétrico"],
        ["der", "Fehlerstrom", "Fehlerströme", "corrente de falta"],
        ["der", "Fehlerort", "Fehlerorte", "local da falta"],
        ["die", "Störung", "Störungen", "perturbação / falha"],
        ["der", "Netzausfall", "Netzausfälle", "queda de energia na rede"],
        ["die", "Unterbrechung", "Unterbrechungen", "interrupção"],
        ["die", "Pendelung", "Pendelungen", "oscilação de potência"],
        ["der", "Spannungseinbruch", "Spannungseinbrüche", "afundamento de tensão"],
        ["der", "Isolationsfehler", "Isolationsfehler", "falha de isolamento"]
      ]
    },
    {
      id: "v4", code: "F04", title: "Schutztechnik", pt: "Proteção – conceitos",
      words: [
        ["das", "Schutzrelais", "Schutzrelais", "relé de proteção"],
        ["die", "Auslösung", "Auslösungen", "atuação / disparo (trip)"],
        ["", "auslösen", "–", "atuar / disparar (trip)", "Perfekt: hat ausgelöst"],
        ["die", "Anregung", "Anregungen", "partida (pickup)"],
        ["der", "Rückfall", "Rückfälle", "reposição (dropout)"],
        ["der", "Einstellwert", "Einstellwerte", "valor de ajuste"],
        ["die", "Auslösezeit", "Auslösezeiten", "tempo de atuação"],
        ["die", "Selektivität", "–", "seletividade"],
        ["die", "Staffelzeit", "Staffelzeiten", "tempo de coordenação (degrau)"],
        ["der", "Hauptschutz", "–", "proteção principal"],
        ["der", "Reserveschutz", "–", "proteção de retaguarda"],
        ["die", "Schutzzone", "Schutzzonen", "zona de proteção"],
        ["das", "Buchholzrelais", "Buchholzrelais", "relé Buchholz"],
        ["der", "Schalterversagerschutz", "–", "proteção contra falha de disjuntor", "ANSI 50BF"],
        ["die", "Sicherung", "Sicherungen", "fusível"]
      ]
    },
    {
      id: "v5", code: "F05", title: "Schutzfunktionen", pt: "Funções de proteção (ANSI)",
      words: [
        ["der", "Überstromzeitschutz", "–", "proteção de sobrecorrente temporizada", "ANSI 51"],
        ["die", "Hochstromstufe", "Hochstromstufen", "estágio instantâneo (I>>)", "ANSI 50"],
        ["der", "Distanzschutz", "–", "proteção de distância", "ANSI 21"],
        ["der", "Differentialschutz", "–", "proteção diferencial", "ANSI 87"],
        ["der", "Überspannungsschutz", "–", "proteção de sobretensão", "ANSI 59"],
        ["der", "Unterspannungsschutz", "–", "proteção de subtensão", "ANSI 27"],
        ["der", "Frequenzschutz", "–", "proteção de frequência", "ANSI 81"],
        ["der", "Richtungsschutz", "–", "proteção direcional", "ANSI 67"],
        ["der", "Erdschlussschutz", "–", "proteção contra falta à terra", "ANSI 64"],
        ["der", "Überlastschutz", "–", "proteção de sobrecarga térmica", "ANSI 49"],
        ["der", "Sammelschienenschutz", "–", "proteção de barramento", "ANSI 87B"],
        ["der", "Leitungsschutz", "–", "proteção de linha"],
        ["der", "Transformatorschutz", "–", "proteção de transformador", "ANSI 87T"],
        ["die", "Wiedereinschaltung", "Wiedereinschaltungen", "religamento", "AWE = automatische Wiedereinschaltung · ANSI 79"],
        ["das", "Sperrrelais", "Sperrrelais", "relé de bloqueio", "ANSI 86"]
      ]
    },
    {
      id: "v6", code: "F06", title: "Messen & Prüfen", pt: "Medição, ensaios e comissionamento",
      words: [
        ["der", "Messwert", "Messwerte", "valor medido"],
        ["die", "Messung", "Messungen", "medição"],
        ["das", "Messgerät", "Messgeräte", "instrumento de medição"],
        ["die", "Prüfung", "Prüfungen", "teste / ensaio"],
        ["die", "Sekundärprüfung", "Sekundärprüfungen", "teste secundário"],
        ["der", "Prüfkoffer", "Prüfkoffer", "maleta de teste"],
        ["die", "Inbetriebnahme", "Inbetriebnahmen", "comissionamento"],
        ["die", "Wartung", "Wartungen", "manutenção"],
        ["die", "Bürde", "Bürden", "carga do secundário (burden)"],
        ["die", "Sättigung", "Sättigungen", "saturação"],
        ["das", "Übersetzungsverhältnis", "Übersetzungsverhältnisse", "relação de transformação"],
        ["die", "Genauigkeitsklasse", "Genauigkeitsklassen", "classe de exatidão"],
        ["der", "Phasenwinkel", "Phasenwinkel", "ângulo de fase"],
        ["die", "Oberschwingung", "Oberschwingungen", "harmônica"],
        ["die", "Polarität", "Polaritäten", "polaridade"],
        ["der", "Störschrieb", "Störschriebe", "registro de perturbação (oscilografia)"]
      ]
    },
    {
      id: "v7", code: "F07", title: "Leittechnik & Betrieb", pt: "Automação e operação do sistema",
      words: [
        ["die", "Leitstelle", "Leitstellen", "centro de controle"],
        ["die", "Schaltwarte", "Schaltwarten", "sala de comando"],
        ["das", "Schaltfeld", "Schaltfelder", "vão / painel de manobra (bay)"],
        ["der", "Abgang", "Abgänge", "saída / alimentador"],
        ["die", "Einspeisung", "Einspeisungen", "alimentação / injeção"],
        ["der", "Befehl", "Befehle", "comando"],
        ["die", "Meldung", "Meldungen", "sinalização / mensagem"],
        ["die", "Fernwirktechnik", "–", "telecontrole"],
        ["die", "Stationsleittechnik", "–", "automação de subestação"],
        ["die", "Verriegelung", "Verriegelungen", "intertravamento"],
        ["die", "Schalthandlung", "Schalthandlungen", "manobra"],
        ["der", "Sternpunkt", "Sternpunkte", "ponto neutro"],
        ["die", "Sternpunktbehandlung", "–", "tratamento do neutro"],
        ["der", "Lastfluss", "Lastflüsse", "fluxo de carga"],
        ["das", "Inselnetz", "Inselnetze", "rede ilhada"],
        ["der", "Netzbetreiber", "Netzbetreiber", "operador da rede"]
      ]
    },
    {
      id: "v8", code: "F08", title: "Sicherheit", pt: "Segurança e trabalho em instalações",
      words: [
        ["die", "Elektrofachkraft", "Elektrofachkräfte", "profissional habilitado"],
        ["die", "Schutzausrüstung", "Schutzausrüstungen", "EPI"],
        ["die", "Sicherheitsregel", "Sicherheitsregeln", "regra de segurança"],
        ["", "freischalten", "–", "desenergizar / isolar", "1. Sicherheitsregel"],
        ["", "erden", "–", "aterrar"],
        ["", "abdecken", "–", "cobrir / isolar (partes vizinhas)", "5. Sicherheitsregel"],
        ["die", "Spannungsfreiheit", "–", "ausência de tensão"],
        ["die", "Erdung", "Erdungen", "aterramento"],
        ["die", "Berührungsspannung", "Berührungsspannungen", "tensão de toque"],
        ["die", "Schrittspannung", "Schrittspannungen", "tensão de passo"],
        ["die", "Gefährdung", "Gefährdungen", "perigo / risco"],
        ["die", "Isolierung", "Isolierungen", "isolamento"],
        ["die", "Arbeitserlaubnis", "Arbeitserlaubnisse", "permissão de trabalho"],
        ["der", "Sicherheitsabstand", "Sicherheitsabstände", "distância de segurança"],
        ["das", "Warnschild", "Warnschilder", "placa de aviso"]
      ]
    }
  ],

  phrases: [
    {
      id: "p1", code: "S01", needs: "v1", title: "Grundgrößen im Satz", pt: "Grandezas em frases",
      items: [
        ["Die Spannung beträgt 110 Kilovolt.", "A tensão é de 110 quilovolts."],
        ["Der Strom fließt vom Generator zur Last.", "A corrente flui do gerador para a carga."],
        ["Die Netzfrequenz liegt bei 50 Hertz.", "A frequência da rede é de 50 hertz."],
        ["Der Leistungsfaktor ist zu niedrig.", "O fator de potência está baixo demais."],
        ["Die Blindleistung muss kompensiert werden.", "A potência reativa precisa ser compensada."],
        ["Wie hoch ist der Effektivwert des Stroms?", "Qual é o valor eficaz da corrente?"]
      ]
    },
    {
      id: "p2", code: "S02", needs: "v2", title: "Anlage beschreiben", pt: "Descrever a instalação",
      items: [
        ["Der Leistungsschalter ist geöffnet.", "O disjuntor está aberto."],
        ["Der Transformator wird über die Sammelschiene gespeist.", "O transformador é alimentado pelo barramento."],
        ["Der Trennschalter darf nicht unter Last geschaltet werden.", "A seccionadora não pode ser manobrada sob carga."],
        ["Der Stromwandler hat ein Übersetzungsverhältnis von 600 zu 1.", "O TC tem relação de transformação de 600 para 1."],
        ["Der Überspannungsableiter schützt das Kabel vor Blitzeinschlag.", "O para-raios protege o cabo contra descargas atmosféricas."],
        ["Das Umspannwerk wird von zwei Freileitungen versorgt.", "A subestação é abastecida por duas linhas aéreas."]
      ]
    },
    {
      id: "p3", code: "S03", needs: "v3", title: "Fehler melden", pt: "Relatar faltas",
      items: [
        ["Auf der Leitung ist ein Kurzschluss aufgetreten.", "Ocorreu um curto-circuito na linha."],
        ["Der Fehlerstrom beträgt zwölf Kiloampere.", "A corrente de falta é de doze quiloampères."],
        ["Der Fehlerort wurde mit dem Distanzschutz bestimmt.", "O local da falta foi determinado pela proteção de distância."],
        ["Ein Erdschluss führt im gelöschten Netz nicht sofort zur Abschaltung.", "Uma falta à terra em rede compensada não leva ao desligamento imediato."],
        ["Der Lichtbogen hat die Isolierung beschädigt.", "O arco elétrico danificou o isolamento."],
        ["Durch den Spannungseinbruch fiel die Anlage aus.", "Devido ao afundamento de tensão, a instalação saiu de operação."]
      ]
    },
    {
      id: "p4", code: "S04", needs: "v4", title: "Schutz erklären", pt: "Explicar a proteção",
      items: [
        ["Das Schutzrelais hat ausgelöst.", "O relé de proteção atuou."],
        ["Die Anregung erfolgt bei dem 1,2-fachen Nennstrom.", "A partida ocorre com 1,2 vez a corrente nominal."],
        ["Die Staffelzeit beträgt 300 Millisekunden.", "O tempo de coordenação é de 300 milissegundos."],
        ["Der Hauptschutz hat versagt, der Reserveschutz hat abgeschaltet.", "A proteção principal falhou, a retaguarda desligou."],
        ["Der Einstellwert muss im Einstellblatt dokumentiert werden.", "O valor de ajuste deve ser documentado na folha de ajustes."],
        ["Selektivität bedeutet: Nur der fehlerbehaftete Netzabschnitt wird abgeschaltet.", "Seletividade significa: apenas o trecho da rede com falta é desligado."]
      ]
    },
    {
      id: "p5", code: "S05", needs: "v5", title: "Funktionen im Satz", pt: "Funções de proteção em frases",
      items: [
        ["Der Differentialschutz vergleicht die Ströme an beiden Leitungsenden.", "A proteção diferencial compara as correntes nas duas extremidades da linha."],
        ["Der Distanzschutz misst die Impedanz bis zum Fehlerort.", "A proteção de distância mede a impedância até o local da falta."],
        ["Die Hochstromstufe löst ohne Verzögerung aus.", "O estágio instantâneo atua sem retardo."],
        ["Der Überstromzeitschutz arbeitet mit einer inversen Kennlinie.", "A sobrecorrente temporizada trabalha com curva inversa."],
        ["Die automatische Wiedereinschaltung war erfolgreich.", "O religamento automático foi bem-sucedido."],
        ["Das Sperrrelais verhindert das Wiedereinschalten des Leistungsschalters.", "O relé de bloqueio impede o religamento do disjuntor."]
      ]
    },
    {
      id: "p6", code: "S06", needs: "v6", title: "Prüfen & Messen", pt: "Testar e medir",
      items: [
        ["Die Sekundärprüfung wurde mit dem Prüfkoffer durchgeführt.", "O teste secundário foi realizado com a maleta de teste."],
        ["Bei hohem Fehlerstrom geht der Stromwandler in die Sättigung.", "Com corrente de falta elevada, o TC entra em saturação."],
        ["Die Bürde darf den Nennwert nicht überschreiten.", "A carga do secundário não pode exceder o valor nominal."],
        ["Bitte die Polarität der Wandler prüfen.", "Por favor, verifique a polaridade dos transformadores de instrumentos."],
        ["Der Störschrieb zeigt den Verlauf des Fehlers.", "O registro de perturbação mostra a evolução da falta."],
        ["Die Inbetriebnahme ist nach der Prüfung abgeschlossen.", "O comissionamento está concluído após o teste."]
      ]
    },
    {
      id: "p7", code: "S07", needs: "v7", title: "Betrieb & Leittechnik", pt: "Operação e automação",
      items: [
        ["Die Leitstelle sendet den Schaltbefehl an die Station.", "O centro de controle envia o comando de manobra para a subestação."],
        ["Die Meldung Schutz angeregt erscheint in der Ereignisliste.", "A mensagem \"proteção partiu\" aparece na lista de eventos."],
        ["Die Verriegelung verhindert eine falsche Schalthandlung.", "O intertravamento impede uma manobra incorreta."],
        ["Der Abgang ist freigeschaltet und geerdet.", "O alimentador está desenergizado e aterrado."],
        ["Der Netzbetreiber überwacht den Lastfluss in Echtzeit.", "O operador da rede monitora o fluxo de carga em tempo real."],
        ["Das Inselnetz wird von einem Generator versorgt.", "A rede ilhada é alimentada por um gerador."]
      ]
    },
    {
      id: "p8", code: "S08", needs: "v8", title: "Die fünf Sicherheitsregeln", pt: "As cinco regras de segurança",
      items: [
        ["Erstens: Freischalten.", "Primeiro: desenergizar."],
        ["Zweitens: Gegen Wiedereinschalten sichern.", "Segundo: bloquear contra religamento."],
        ["Drittens: Spannungsfreiheit allpolig feststellen.", "Terceiro: verificar a ausência de tensão em todos os polos."],
        ["Viertens: Erden und kurzschließen.", "Quarto: aterrar e curto-circuitar."],
        ["Fünftens: Benachbarte unter Spannung stehende Teile abdecken.", "Quinto: cobrir as partes vizinhas energizadas."],
        ["Nur eine Elektrofachkraft darf die Arbeiten durchführen.", "Somente um profissional habilitado pode realizar os trabalhos."]
      ]
    }
  ]
};
