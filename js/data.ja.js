/*
 * Wortrelais – 日本語コンテンツ (japonês técnico para SEP / proteção)
 * Palavras: [漢字・表記, よみ(かな), português, nota?]   (katakana: よみ = 表記)
 * Frases:   ["文節 を スペース で 区切る", "Português"]   (os espaços só separam os blocos do "Satzbau")
 */
window.DATA_JA = {
  vocab: [
    {
      id: "v1", code: "F01", title: "電気の基本量", pt: "Grandezas elétricas",
      words: [
        ["電流", "でんりゅう", "corrente elétrica"],
        ["電圧", "でんあつ", "tensão"],
        ["電力", "でんりょく", "potência"],
        ["有効電力", "ゆうこうでんりょく", "potência ativa", "単位: W"],
        ["無効電力", "むこうでんりょく", "potência reativa", "単位: var"],
        ["皮相電力", "ひそうでんりょく", "potência aparente", "単位: VA"],
        ["周波数", "しゅうはすう", "frequência", "東日本 50 Hz / 西日本 60 Hz"],
        ["抵抗", "ていこう", "resistência"],
        ["インピーダンス", "インピーダンス", "impedância"],
        ["リアクタンス", "リアクタンス", "reatância"],
        ["力率", "りきりつ", "fator de potência"],
        ["実効値", "じっこうち", "valor eficaz (RMS)"],
        ["波高値", "はこうち", "valor de pico"],
        ["定格値", "ていかくち", "valor nominal"],
        ["三相交流", "さんそうこうりゅう", "corrente alternada trifásica"]
      ]
    },
    {
      id: "v2", code: "F02", title: "電力設備", pt: "Equipamentos de potência",
      words: [
        ["変圧器", "へんあつき", "transformador"],
        ["遮断器", "しゃだんき", "disjuntor", "CB"],
        ["断路器", "だんろき", "seccionadora", "DS"],
        ["接地開閉器", "せっちかいへいき", "chave de aterramento"],
        ["母線", "ぼせん", "barramento"],
        ["発電機", "はつでんき", "gerador"],
        ["変流器", "へんりゅうき", "transformador de corrente (TC)", "CT"],
        ["計器用変圧器", "けいきようへんあつき", "transformador de potencial (TP)", "VT / PT"],
        ["避雷器", "ひらいき", "para-raios"],
        ["リアクトル", "リアクトル", "reator"],
        ["コンデンサ", "コンデンサ", "capacitor"],
        ["架空送電線", "かくうそうでんせん", "linha de transmissão aérea"],
        ["ケーブル", "ケーブル", "cabo"],
        ["変電所", "へんでんしょ", "subestação"],
        ["開閉装置", "かいへいそうち", "instalação de manobra (switchgear)"]
      ]
    },
    {
      id: "v3", code: "F03", title: "故障と異常", pt: "Faltas e perturbações",
      words: [
        ["短絡", "たんらく", "curto-circuito"],
        ["地絡", "ちらく", "falta à terra"],
        ["過負荷", "かふか", "sobrecarga"],
        ["過電流", "かでんりゅう", "sobrecorrente"],
        ["過電圧", "かでんあつ", "sobretensão"],
        ["不足電圧", "ふそくでんあつ", "subtensão"],
        ["アーク", "アーク", "arco elétrico"],
        ["故障", "こしょう", "falha / falta"],
        ["故障電流", "こしょうでんりゅう", "corrente de falta"],
        ["故障点", "こしょうてん", "local da falta"],
        ["事故", "じこ", "acidente / ocorrência (falta no sistema)"],
        ["停電", "ていでん", "queda de energia / desenergização"],
        ["瞬時電圧低下", "しゅんじでんあつていか", "afundamento de tensão", "略: 瞬低 (しゅんてい)"],
        ["電力動揺", "でんりょくどうよう", "oscilação de potência"],
        ["絶縁破壊", "ぜつえんはかい", "ruptura de isolamento"],
        ["断線", "だんせん", "rompimento de condutor"]
      ]
    },
    {
      id: "v4", code: "F04", title: "保護の基本", pt: "Proteção – conceitos",
      words: [
        ["保護リレー", "ほごリレー", "relé de proteção"],
        ["動作", "どうさ", "atuação / operação"],
        ["不動作", "ふどうさ", "não atuação (falha de atuação)"],
        ["起動", "きどう", "partida (pickup)"],
        ["復帰", "ふっき", "reposição (reset / dropout)"],
        ["整定値", "せいていち", "valor de ajuste"],
        ["動作時間", "どうさじかん", "tempo de atuação"],
        ["選択性", "せんたくせい", "seletividade"],
        ["保護協調", "ほごきょうちょう", "coordenação da proteção"],
        ["主保護", "しゅほご", "proteção principal"],
        ["後備保護", "こうびほご", "proteção de retaguarda"],
        ["保護範囲", "ほごはんい", "zona de proteção"],
        ["ブッフホルツリレー", "ブッフホルツリレー", "relé Buchholz"],
        ["遮断器故障保護", "しゃだんきこしょうほご", "proteção contra falha de disjuntor", "ANSI 50BF"],
        ["ヒューズ", "ヒューズ", "fusível"],
        ["トリップ", "トリップ", "disparo (trip)", "動作 とほぼ同義"]
      ]
    },
    {
      id: "v5", code: "F05", title: "保護リレー方式", pt: "Funções de proteção (ANSI)",
      words: [
        ["過電流リレー", "かでんりゅうリレー", "relé de sobrecorrente temporizada", "ANSI 51"],
        ["瞬時要素", "しゅんじようそ", "elemento instantâneo", "ANSI 50"],
        ["距離リレー", "きょりリレー", "relé de distância", "ANSI 21"],
        ["差動リレー", "さどうリレー", "relé diferencial", "ANSI 87"],
        ["過電圧リレー", "かでんあつリレー", "relé de sobretensão", "ANSI 59"],
        ["不足電圧リレー", "ふそくでんあつリレー", "relé de subtensão", "ANSI 27"],
        ["周波数リレー", "しゅうはすうリレー", "relé de frequência", "ANSI 81"],
        ["方向リレー", "ほうこうリレー", "relé direcional", "ANSI 67"],
        ["地絡リレー", "ちらくリレー", "relé de falta à terra", "ANSI 64"],
        ["熱動リレー", "ねつどうリレー", "relé térmico (sobrecarga)", "ANSI 49"],
        ["母線保護", "ぼせんほご", "proteção de barramento", "ANSI 87B"],
        ["送電線保護", "そうでんせんほご", "proteção de linha de transmissão"],
        ["変圧器保護", "へんあつきほご", "proteção de transformador", "ANSI 87T"],
        ["再閉路", "さいへいろ", "religamento automático", "ANSI 79"],
        ["ロックアウトリレー", "ロックアウトリレー", "relé de bloqueio", "ANSI 86"]
      ]
    },
    {
      id: "v6", code: "F06", title: "試験と測定", pt: "Medição, ensaios e comissionamento",
      words: [
        ["測定値", "そくていち", "valor medido"],
        ["測定", "そくてい", "medição"],
        ["計測器", "けいそくき", "instrumento de medição"],
        ["試験", "しけん", "teste / ensaio"],
        ["二次注入試験", "にじちゅうにゅうしけん", "teste de injeção secundária"],
        ["試験器", "しけんき", "equipamento de teste"],
        ["試運転", "しうんてん", "comissionamento / teste de operação"],
        ["保守", "ほしゅ", "manutenção"],
        ["負担", "ふたん", "carga do secundário (burden)"],
        ["飽和", "ほうわ", "saturação"],
        ["変流比", "へんりゅうひ", "relação de transformação do TC"],
        ["精度階級", "せいどかいきゅう", "classe de exatidão"],
        ["位相角", "いそうかく", "ângulo de fase"],
        ["高調波", "こうちょうは", "harmônica"],
        ["極性", "きょくせい", "polaridade"],
        ["波形記録", "はけいきろく", "registro de forma de onda (oscilografia)"]
      ]
    },
    {
      id: "v7", code: "F07", title: "監視制御と運用", pt: "Automação e operação do sistema",
      words: [
        ["給電所", "きゅうでんしょ", "centro de despacho / controle"],
        ["制御室", "せいぎょしつ", "sala de controle"],
        ["回線", "かいせん", "circuito / alimentador"],
        ["受電", "じゅでん", "recebimento de energia (entrada)"],
        ["指令", "しれい", "comando / instrução"],
        ["警報", "けいほう", "alarme"],
        ["監視制御", "かんしせいぎょ", "supervisão e controle (SCADA)"],
        ["遠隔監視制御", "えんかくかんしせいぎょ", "supervisão e controle remoto"],
        ["インターロック", "インターロック", "intertravamento"],
        ["開閉操作", "かいへいそうさ", "manobra (abrir / fechar)"],
        ["中性点", "ちゅうせいてん", "ponto neutro"],
        ["中性点接地方式", "ちゅうせいてんせっちほうしき", "método de aterramento do neutro"],
        ["潮流", "ちょうりゅう", "fluxo de carga"],
        ["単独運転", "たんどくうんてん", "operação ilhada"],
        ["系統", "けいとう", "sistema / rede elétrica"],
        ["系統運用者", "けいとううんようしゃ", "operador do sistema"]
      ]
    },
    {
      id: "v8", code: "F08", title: "安全", pt: "Segurança e trabalho em instalações",
      words: [
        ["電気主任技術者", "でんきしゅにんぎじゅつしゃ", "engenheiro eletricista responsável (profissional habilitado)"],
        ["保護具", "ほごぐ", "EPI"],
        ["検電", "けんでん", "verificação de ausência de tensão"],
        ["無電圧", "むでんあつ", "sem tensão"],
        ["接地", "せっち", "aterramento"],
        ["短絡接地", "たんらくせっち", "aterramento com curto-circuito"],
        ["充電部", "じゅうでんぶ", "parte energizada"],
        ["感電", "かんでん", "choque elétrico"],
        ["接触電圧", "せっしょくでんあつ", "tensão de toque"],
        ["歩幅電圧", "ほはばでんあつ", "tensão de passo"],
        ["危険", "きけん", "perigo"],
        ["絶縁", "ぜつえん", "isolamento"],
        ["作業許可", "さぎょうきょか", "permissão de trabalho"],
        ["離隔距離", "りかくきょり", "distância de segurança"],
        ["警告表示", "けいこくひょうじ", "placa / sinalização de aviso"],
        ["施錠", "せじょう", "travamento (lockout)"]
      ]
    }
  ],

  phrases: [
    {
      id: "p1", code: "S01", needs: "v1", title: "基本量を文で", pt: "Grandezas em frases",
      items: [
        ["電圧は 110キロボルトです。", "A tensão é de 110 quilovolts."],
        ["電流は 発電機から 負荷へ 流れます。", "A corrente flui do gerador para a carga."],
        ["周波数は 東日本で 50ヘルツです。", "A frequência é de 50 hertz no leste do Japão."],
        ["力率が 低すぎます。", "O fator de potência está baixo demais."],
        ["無効電力を 補償する 必要が あります。", "A potência reativa precisa ser compensada."],
        ["電流の 実効値は いくつですか。", "Qual é o valor eficaz da corrente?"]
      ]
    },
    {
      id: "p2", code: "S02", needs: "v2", title: "設備を説明する", pt: "Descrever a instalação",
      items: [
        ["遮断器は 開いています。", "O disjuntor está aberto."],
        ["変圧器は 母線から 給電されています。", "O transformador é alimentado pelo barramento."],
        ["断路器で 負荷電流を 開閉してはいけません。", "Não se deve manobrar corrente de carga com a seccionadora."],
        ["変流器の 変流比は 600対1です。", "A relação de transformação do TC é 600 para 1."],
        ["避雷器が ケーブルを 雷から 保護します。", "O para-raios protege o cabo contra descargas atmosféricas."],
        ["変電所には 二回線の 架空送電線が 接続されています。", "Duas linhas aéreas estão conectadas à subestação."]
      ]
    },
    {
      id: "p3", code: "S03", needs: "v3", title: "故障を報告する", pt: "Relatar faltas",
      items: [
        ["送電線で 短絡が 発生しました。", "Ocorreu um curto-circuito na linha de transmissão."],
        ["故障電流は 12キロアンペアです。", "A corrente de falta é de 12 quiloampères."],
        ["距離リレーで 故障点を 特定しました。", "O local da falta foi identificado pelo relé de distância."],
        ["非接地系統では 地絡が 起きても すぐには 停電しません。", "Em sistemas isolados, uma falta à terra não causa desligamento imediato."],
        ["アークが 絶縁を 損傷しました。", "O arco elétrico danificou o isolamento."],
        ["瞬時電圧低下で 設備が 停止しました。", "A instalação parou devido a um afundamento de tensão."]
      ]
    },
    {
      id: "p4", code: "S04", needs: "v4", title: "保護を説明する", pt: "Explicar a proteção",
      items: [
        ["保護リレーが 動作しました。", "O relé de proteção atuou."],
        ["整定値は 定格電流の 1.2倍です。", "O valor de ajuste é 1,2 vez a corrente nominal."],
        ["保護協調の 時間差は 0.3秒です。", "A diferença de tempo da coordenação é de 0,3 segundo."],
        ["主保護が 不動作となり 後備保護が 遮断しました。", "A proteção principal não atuou e a retaguarda desligou."],
        ["整定値は 整定表に 記録する 必要が あります。", "O valor de ajuste deve ser registrado na folha de ajustes."],
        ["選択性とは 故障区間だけを 遮断することです。", "Seletividade é desligar somente o trecho com falta."]
      ]
    },
    {
      id: "p5", code: "S05", needs: "v5", title: "保護方式を文で", pt: "Funções de proteção em frases",
      items: [
        ["差動リレーは 線路両端の 電流を 比較します。", "O relé diferencial compara as correntes nas duas extremidades da linha."],
        ["距離リレーは 故障点までの インピーダンスを 測定します。", "O relé de distância mede a impedância até o local da falta."],
        ["瞬時要素は 時間遅れなしで 動作します。", "O elemento instantâneo atua sem retardo."],
        ["過電流リレーは 反限時特性で 動作します。", "O relé de sobrecorrente trabalha com curva inversa."],
        ["再閉路は 成功しました。", "O religamento automático foi bem-sucedido."],
        ["ロックアウトリレーは 遮断器の 再投入を 防ぎます。", "O relé de bloqueio impede o religamento do disjuntor."]
      ]
    },
    {
      id: "p6", code: "S06", needs: "v6", title: "試験と測定", pt: "Testar e medir",
      items: [
        ["二次注入試験は 試験器で 実施しました。", "O teste de injeção secundária foi feito com o equipamento de teste."],
        ["大きな 故障電流で 変流器が 飽和します。", "Com corrente de falta elevada, o TC satura."],
        ["負担は 定格値を 超えてはいけません。", "A carga do secundário não pode exceder o valor nominal."],
        ["変流器の 極性を 確認してください。", "Por favor, verifique a polaridade do TC."],
        ["波形記録は 故障の 経過を 示しています。", "O registro de forma de onda mostra a evolução da falta."],
        ["試験の 後に 試運転が 完了します。", "O comissionamento termina após o teste."]
      ]
    },
    {
      id: "p7", code: "S07", needs: "v7", title: "運用と監視制御", pt: "Operação e automação",
      items: [
        ["給電所が 変電所へ 開閉指令を 送ります。", "O centro de despacho envia o comando de manobra para a subestação."],
        ["警報が 事象一覧に 表示されます。", "O alarme aparece na lista de eventos."],
        ["インターロックが 誤った 開閉操作を 防ぎます。", "O intertravamento impede uma manobra incorreta."],
        ["回線は 停電し 接地されています。", "O circuito está desenergizado e aterrado."],
        ["系統運用者が 潮流を 常時 監視しています。", "O operador do sistema monitora o fluxo de carga o tempo todo."],
        ["単独運転系統は 発電機で 給電されます。", "O sistema ilhado é alimentado por um gerador."]
      ]
    },
    {
      id: "p8", code: "S08", needs: "v8", title: "五つの安全ルール", pt: "As cinco regras de segurança",
      items: [
        ["第一に 停電させます。", "Primeiro: desenergizar."],
        ["第二に 再投入を 防ぐため 施錠します。", "Segundo: travar (lockout) para impedir o religamento."],
        ["第三に 検電して 無電圧を 確認します。", "Terceiro: verificar a ausência de tensão com detector."],
        ["第四に 短絡接地を 行います。", "Quarto: realizar o aterramento com curto-circuito."],
        ["第五に 隣接する 充電部を 防護します。", "Quinto: proteger as partes energizadas vizinhas."],
        ["作業は 電気主任技術者の 指示のもとで 行います。", "O trabalho é feito sob a orientação do engenheiro eletricista responsável."]
      ]
    }
  ]
};
