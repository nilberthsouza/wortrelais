# Wortrelais

**Alemão e japonês técnicos para proteção, sistemas elétricos de potência (SEP) e engenharia elétrica.**
*Fachdeutsch für Netzschutz und Energietechnik · 電力保護・エネルギー技術の専門日本語*

[**▶ Abrir o app**](https://nilberthsouza.github.io/wortrelais/) · sem instalação, sem conta, sem build. Roda direto no navegador.

![Schaltwarte – tela inicial](docs/home.png)

## Dois idiomas, um painel

O menu no canto superior direito troca o idioma de estudo entre **Deutsch** e **日本語**. Cada idioma tem conteúdo, progresso e tema próprios (o japonês troca o âmbar por rosa-sakura). O progresso de um não mexe no do outro.

![Menu de idioma](docs/langmenu.png)

| | Deutsch | 日本語 |
|---|---|---|
| Palavras | 123 | 125 |
| Frases | 48 | 48 |
| Cada palavra traz | artigo (der/die/das), plural, tradução | kanji com furigana, leitura em kana, romaji, tradução |
| Pergunta de "forma" | escolher o artigo | escolher a leitura (kana) |
| Digitação aceita | `ae/oe/ue/ss` no lugar de `ä/ö/ü/ß` | kanji, hiragana, katakana ou romaji (Hepburn ou Kunrei) |
| Pronúncia | voz `de-DE` do navegador | voz `ja-JP` do navegador |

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

No japonês, os mesmos 8 temas (F01–F08) usam a terminologia de SEP do Japão, por exemplo 遮断器 (disjuntor), 変流器 (TC), 地絡 (falta à terra), 距離リレー (ANSI 21), 差動リレー (ANSI 87) e a sequência de segurança 停電 → 施錠 → 検電 → 短絡接地 → 充電部の防護.

**Sätze / 文:** S08 traz as **cinco regras de segurança** (*Freischalten · Gegen Wiedereinschalten sichern · Spannungsfreiheit feststellen · Erden und kurzschließen · Benachbarte Teile abdecken*) em frases, na ordem correta.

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

### 日本語

![Japonês – tela inicial](docs/ja-home.png)
![Japonês – lista com furigana e romaji](docs/ja-unit.png)
![Japonês – digitação em romaji, kana ou kanji](docs/ja-type.png)
![Japonês – 文づくり](docs/ja-build.png)

### Celular

<img src="docs/mobile.png" alt="Versão mobile (Deutsch)" width="260"> <img src="docs/ja-mobile.png" alt="Versão mobile (日本語)" width="260">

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
index.html        casca da página e menu de idioma
css/style.css     tema "painel de relé" (+ variante japonesa)
js/data.de.js     conteúdo em alemão (palavras e frases)
js/data.ja.js     conteúdo em japonês (palavras e frases)
js/app.js         roteador, estudo, provas, i18n da interface e persistência
docs/             imagens do README
```

## Adicionar vocabulário

O conteúdo fica em [`js/data.de.js`](js/data.de.js) e [`js/data.ja.js`](js/data.ja.js). Cada palavra é uma linha.

Alemão:

```js
//  artigo   palavra             plural               português                       nota (opcional)
["der", "Stromwandler", "Stromwandler", "transformador de corrente (TC)"],
["", "auslösen", "–", "atuar / disparar (trip)", "Perfekt: hat ausgelöst"],  // verbo: artigo vazio
```

Japonês (a leitura em kana é obrigatória; para palavras em katakana repita a própria palavra; o romaji é gerado automaticamente):

```js
//  表記       よみ            português                          nota (opcional)
["変流器", "へんりゅうき", "transformador de corrente (TC)", "CT"],
["インターロック", "インターロック", "intertravamento"],
```

Frases ficam em `phrases[].items` como `["frase", "tradução em português"]`. No japonês, separe os blocos (bunsetsu) com espaço: os espaços só definem as peças do exercício de montar a frase e não aparecem no texto. Cada módulo de frases aponta para o módulo de vocabulário que o destrava (`needs`).

Para adicionar outro idioma, crie `js/data.xx.js`, registre-o em `LANGS` no `app.js` e inclua as strings da interface em `L`.

Correções de tradução ou de terminologia são bem-vindas, principalmente de quem trabalha com proteção em ambiente alemão ou japonês. As equivalências em português seguem o uso comum em SEP no Brasil.

## Aviso

O conteúdo é material de estudo de idioma. Ele não substitui normas (DIN/VDE/IEC), manuais de fabricantes ou treinamento de segurança em instalações elétricas.

## Licença

[MIT](LICENSE)
