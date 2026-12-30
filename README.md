# Wortrelais

**Alemão técnico para proteção, sistemas elétricos de potência (SEP) e engenharia elétrica.**
*Fachdeutsch für Netzschutz und Energietechnik.*

[**▶ Abrir o app**](https://nilberthsouza.github.io/wortrelais/) · sem instalação, sem conta, sem build. Roda direto no navegador.

![Schaltwarte – tela inicial](docs/home.png)

---

## A ideia

O nome vem de *Wort* (palavra) + *Relais* (relé). A interface é um **painel de sala de comando**, não uma trilha de lições: cada módulo é um *Schaltfeld* (vão/bay) ligado a uma **barra coletora** (*Sammelschiene*). Um módulo que você já estudou "fecha o disjuntor" e acende. As respostas certas fazem o relé **anregen** (partir); as erradas causam uma **Auslösung** (disparo). No fim de cada prova você recebe um **Prüfprotokoll**, como num relatório de comissionamento.

O estudo tem duas fases, nesta ordem:

| Fase | Barra | Conteúdo | Como destrava |
|------|-------|----------|---------------|
| **1 · Vokabeln** | Sammelschiene A | 8 módulos, **123 palavras** com artigo, plural e tradução | sempre aberto |
| **2 · Sätze** | Sammelschiene B | 8 módulos, **48 frases** técnicas | cada módulo abre quando o vocabulário correspondente está 60 % firme |

Primeiro o vocabulário, depois as frases que usam esse vocabulário. É possível liberar tudo em *Einstellungen* se você quiser pular a regra.

## Conteúdo

**Vokabeln**

| Módulo | Tema | Exemplos |
|--------|------|----------|
| F01 Grundgrößen | Grandezas elétricas | *die Blindleistung*, *der Effektivwert*, *der Leistungsfaktor* |
| F02 Betriebsmittel | Equipamentos de potência | *der Leistungsschalter*, *der Stromwandler*, *die Sammelschiene* |
| F03 Fehler & Störungen | Faltas e perturbações | *der Erdschluss*, *der Lichtbogen*, *der Spannungseinbruch* |
| F04 Schutztechnik | Conceitos de proteção | *die Anregung*, *die Staffelzeit*, *die Selektivität* |
| F05 Schutzfunktionen | Funções ANSI | *der Distanzschutz* (21), *der Differentialschutz* (87), *das Sperrrelais* (86) |
| F06 Messen & Prüfen | Ensaios e comissionamento | *die Bürde*, *die Sättigung*, *der Störschrieb* |
| F07 Leittechnik & Betrieb | Automação e operação | *die Schaltwarte*, *die Verriegelung*, *die Sternpunktbehandlung* |
| F08 Sicherheit | Segurança | *die Spannungsfreiheit*, *die Schrittspannung*, *die Elektrofachkraft* |

**Sätze:** S08 traz as **cinco regras de segurança** (*Freischalten · Gegen Wiedereinschalten sichern · Spannungsfreiheit feststellen · Erden und kurzschließen · Benachbarte Teile abdecken*) em frases, na ordem correta.

## Telas

### Lista de vocabulário
Artigos coloridos (**der** azul · **die** rosa · **das** verde), plural, notas ANSI, pronúncia e o nível de domínio de cada palavra.

![Lista de vocabulário](docs/unit.png)

### Karteikarten
Cartões para o primeiro contato com as palavras. Dá para virar, ouvir a pronúncia e marcar *Nochmal* ou *Sitzt*.

![Karteikarten](docs/flashcard.png)

### Prüfung
Perguntas que mudam conforme o nível da palavra: tradução DE→PT, PT→DE, **escolha do artigo** e, nos níveis mais altos, **digitação** (aceita `ae/oe/ue/ss` no lugar de `ä/ö/ü/ß`).

![Prüfung](docs/quiz.png)

### Prüfprotokoll
No fim de cada prova, um protocolo com número, data, resultado e carimbo.

![Prüfprotokoll](docs/protocol.png)

### Frases: Satzbau e Lückentext
Monte a frase em alemão a partir da tradução, ou complete a palavra que falta.

![Satzbau](docs/build.png)
![Lückentext](docs/cloze.png)

### Celular

<img src="docs/mobile.png" alt="Versão mobile" width="280">

## Como a repetição funciona

Cada palavra (e cada frase) tem um nível de 0 a 4, uma caixa de Leitner simples:

- acertou → sobe um nível; errou → desce um;
- níveis baixos aparecem com mais frequência nas provas (sorteio ponderado);
- o tipo de pergunta acompanha o nível: reconhecer → escolher o artigo → produzir/digitar;
- "Wiederholung" reúne as palavras que já foram vistas e ainda não estão firmes.

O progresso fica em `localStorage`, só no seu navegador. Nada é enviado para lugar nenhum.

## Rodar localmente

Não há dependências nem etapa de build.

```bash
git clone https://github.com/nilberthsouza/wortrelais.git
cd wortrelais
python -m http.server 8000   # ou qualquer servidor estático
# abra http://localhost:8000
```

Abrir o `index.html` direto no navegador também funciona.

## Estrutura

```
index.html        casca da página
css/style.css     tema "painel de relé"
js/data.js        todo o conteúdo (palavras e frases)
js/app.js         roteador, estudo, provas e persistência
docs/             imagens do README
```

## Adicionar vocabulário

Tudo está em [`js/data.js`](js/data.js). Cada palavra é uma linha:

```js
//  artigo   palavra             plural               português                       nota (opcional)
["der", "Stromwandler", "Stromwandler", "transformador de corrente (TC)"],
["", "auslösen", "–", "atuar / disparar (trip)", "Perfekt: hat ausgelöst"],  // verbo: artigo vazio
```

Frases ficam em `phrases[].items` como `["frase em alemão", "tradução em português"]`. Cada módulo de frases aponta para o módulo de vocabulário que o destrava (`needs`).

Correções de tradução ou de terminologia são bem-vindas, principalmente de quem trabalha com proteção em ambiente alemão. As equivalências em português seguem o uso comum em SEP no Brasil.

## Aviso

O conteúdo é material de estudo de idioma. Ele não substitui normas (DIN/VDE/IEC), manuais de fabricantes ou treinamento de segurança em instalações elétricas.

## Licença

[MIT](LICENSE)
