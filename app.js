// ========================================
// 住宅購入｜面談チェックシート
// ========================================

const data = [
  // ----------------------------------------
  // 01｜価格交渉・値引き条件
  // ----------------------------------------
  [
    "価格交渉・値引き条件",
    [
      [
        "今回、6,400万円で購入させていただくことはできないでしょうか。一度、売主様に正式にご相談いただきたいです。",
        "希望価格を売主に正式に提示し、交渉してもらう。",
        "売主への提示可否、回答予定日、回答者が明確。"
      ],
      [
        "値引き後の正式な販売価格と値引き条件が記載された書面をいただけますか？",
        "口頭での値引き約束ではなく、正式な合意内容を記録に残す。",
        "対象住戸、値引き前後の価格、値引き額、適用条件が書面で確認できる。"
      ],
      [
        "今回の値引きは3月中の引き渡しが条件とのことですが、具体的に何月何日までに何を完了する必要がありますか？",
        "値引きが適用される期限と「引き渡し」の定義を明確にする。",
        "契約・残代金決済・鍵の受領のどれを指すか、期限が具体的に分かる。"
      ],
      [
        "住宅ローン審査や売主側の事情など、自分たちで制御できない理由で引き渡しが遅れた場合、値引きは取り消されますか？また、値引き適用にほかの条件はありますか？",
        "引き渡し遅延時の値引きへの影響と、追加条件の有無を確認する。",
        "遅延原因別の扱いと、値引きの取消条件が書面で確認できる。"
      ]
    ]
  ],

  // ----------------------------------------
  // 02｜契約・手付金・契約解除
  // ----------------------------------------
  [
    "契約・手付金・契約解除",
    [
      [
        "売買契約を結ぶ前に、売買契約書の案文を事前にいただけますか？",
        "契約前に売買条件や解除条件を確認する。",
        "手付金、残代金、ローン特約、契約解除・違約金、引き渡し日、値引き条件などを事前に確認できる。"
      ],
      [
        "重要事項説明書の案文も、契約前にいただけますか？",
        "権利関係、法令上の制限、管理状況、物件に関するリスクを確認する。",
        "権利関係、法令上の制限、ハザード情報、管理費・修繕積立金などを事前に確認できる。"
      ],
      [
        "手付金はいくら必要で、いつまでに支払う必要がありますか？また、最終的に物件価格の一部として充当されますか？",
        "契約時に必要な現金と、手付金の扱いを確認する。",
        "金額、支払先、支払日、残代金への充当方法が明確。"
      ],
      [
        "住宅ローンの本審査が否決・減額となった場合、ローン特約によって契約解除でき、手付金は全額返金されますか？",
        "住宅ローンが予定どおり承認されなかった場合のリスクを確認する。",
        "解除可能な期限、対象となる金融機関、否決・減額時の扱い、返金条件が契約書に明記されている。"
      ],
      [
        "ペアローンで夫婦のどちらか一方だけが審査に通らなかった場合や、希望額が承認されなかった場合も、ローン特約による契約解除はできますか？",
        "ペアローン特有の片方のみ否決・減額となるケースを確認する。",
        "夫婦それぞれの審査結果が異なる場合の扱いが契約書に明記されている。"
      ],
      [
        "自己都合で契約を解除する場合、手付金や違約金はどのようになりますか？",
        "買主都合で契約解除する場合の金銭的な負担を把握する。",
        "手付解除が可能な期限、手付金の扱い、違約金が発生する条件・金額が明確。"
      ]
    ]
  ],

  // ----------------------------------------
  // 03｜購入諸費用・支払いスケジュール
  // ----------------------------------------
  [
    "購入諸費用・支払いスケジュール",
    [
      [
        "値引き後の価格を前提とした購入時の諸費用明細・資金計画書をいただけますか？",
        "物件価格以外に必要な費用を含め、購入総額を把握する。",
        "登記費用、ローン手数料、保険、修繕積立基金、管理準備金、税金精算などが項目別に記載されている。"
      ],
      [
        "諸費用のうち、住宅ローンに組み込める費用と現金で支払う必要がある費用を分けて教えていただけますか？",
        "自己資金として必要な金額を把握する。",
        "費用ごとにローン組み込みの可否と、金融機関による条件の違いが分かる。"
      ],
      [
        "契約時と引き渡し時に、それぞれ現金でいくら必要になりますか？",
        "手元資金をいつまでにいくら用意すべきか確認する。",
        "契約時・引き渡し時の必要現金額と支払期限が明確。"
      ],
      [
        "契約から引き渡しまでの支払いスケジュールを教えてください。住宅ローンの融資実行日と残代金の支払日はどのような関係になりますか？",
        "支払いのタイミングと融資実行のタイミングが合っているか確認する。",
        "支払項目、金額、支払先、期限、融資実行日が時系列で整理されている。"
      ],
      [
        "現時点で見積もられていない追加費用や、金額が変動する可能性のある費用はありますか？",
        "資金計画に含まれていない費用や、後から増える可能性を確認する。",
        "未確定項目、概算項目、金額が変動する条件が明示されている。"
      ]
    ]
  ],

  // ----------------------------------------
  // 04｜住宅ローン・ペアローン・団信
  // ----------------------------------------
  [
    "住宅ローン・ペアローン・団信",
    [
      [
        "48年ローンの本審査から融資実行まで、必要な日数と手順を教えてください。",
        "3月中の引き渡しに間に合うか確認する。",
        "必要書類、審査期間、契約手続き、融資実行日までの流れが具体的。"
      ],
      [
        "本審査を申し込む金融機関は、こちらで選択・指定できますか？",
        "希望する金融機関で審査を進められるか確認する。",
        "申込可能な金融機関、提携ローンの条件、申込先を決める期限が明確。"
      ],
      [
        "一般団信・がん団信・疾病保障など、選択できる団信の種類と金利上乗せ幅を教えてください。",
        "保障内容と追加コストを比較する。",
        "保障対象、支払条件、免責・対象外条件、金利上乗せ幅が商品ごとに分かる。"
      ],
      [
        "ペアローン連生団信は利用できますか？利用できる場合、保障条件や金利上乗せについて教えてください。",
        "一方に万が一のことがあった場合に、もう一方のローンも保障される選択肢を確認する。",
        "利用可能な商品、保障発動条件、金利上乗せ、対象外条件が明確。"
      ],
      [
        "現在提示されている金利は優遇金利適用後の金利ですか？優遇が適用される条件は何ですか？",
        "提示金利の前提と、優遇が継続する条件を把握する。",
        "基準金利、優遇幅、適用条件、優遇が見直される条件が明確。"
      ],
      [
        "金利の見直しはいつ、どのような基準で行われますか？5年ルール・125％ルールは適用されますか？",
        "変動金利の見直し方法と、返済額への影響を把握する。",
        "金利見直し時期、返済額見直し時期、5年・125％ルールの適用有無が確認できる。"
      ],
      [
        "金利が2.0％、2.5％、3.0％になった場合、夫婦それぞれの毎月返済額はいくらになりますか？",
        "金利上昇時の返済負担を具体的に把握する。",
        "夫婦それぞれの借入額・返済期間を前提に、複数の金利シナリオで返済額が提示される。"
      ]
    ]
  ],

  // ----------------------------------------
  // 05｜管理費・修繕積立金・長期修繕計画
  // ----------------------------------------
  [
    "管理費・修繕積立金・長期修繕計画",
    [
      [
        "管理費・修繕積立金・インターネット利用料など、毎月発生する費用をすべて教えてください。",
        "購入後の毎月の住居費を漏れなく把握する。",
        "各費用の現在額と、毎月の合計負担額が分かる。"
      ],
      [
        "修繕積立金は将来的にどのように増額される予定ですか？各段階の時期と金額を教えてください。",
        "将来的な月額負担の増加を把握する。",
        "増額時期と増額後の金額が一覧で確認できる。"
      ],
      [
        "長期修繕計画書をいただけますか？大規模修繕の予定時期・工事内容・費用を確認したいです。",
        "将来の修繕内容・時期・費用を把握する。",
        "計画期間、主な修繕項目、実施時期、概算費用が確認できる。"
      ],
      [
        "現在の修繕積立金の計画で、将来の修繕費用を賄える見込みですか？積立金が不足する可能性はありませんか？",
        "長期修繕計画と積立金のバランスが妥当か確認する。",
        "将来の修繕費用と積立金の収支見込み、不足が予想される場合の対応策が説明される。"
      ],
      [
        "将来、修繕積立金の一時金徴収や、管理費・修繕積立金の臨時増額が発生する可能性はありますか？",
        "毎月の支払い以外に大きな追加負担が発生するリスクを把握する。",
        "一時金徴収・臨時増額の想定や、過去の検討状況が確認できる。"
      ]
    ]
  ],

  // ----------------------------------------
  // 06｜管理規約・使用細則
  // ----------------------------------------
  [
    "管理規約・使用細則",
    [
      [
        "管理規約と使用細則を事前にいただけますか？",
        "入居後の生活や部屋の使い方に関するルールを契約前に確認する。",
        "管理規約、使用細則、駐車場・駐輪場等の関連規則を入手できる。"
      ],
      [
        "ペットの飼育は可能ですか？頭数・サイズ・共用部での移動方法などに制限はありますか？",
        "将来のペット飼育も含め、具体的な制限を把握する。",
        "飼育可能な種類・頭数・大きさ、届出、共用部でのルールが確認できる。"
      ],
      [
        "リフォームや設備交換をする場合、申請や工事内容にどのような制限がありますか？",
        "将来のリフォーム・設備更新の自由度を把握する。",
        "事前申請、工事可能時間、床材・配管・窓などの制限が確認できる。"
      ],
      [
        "将来、部屋を賃貸に出すことは可能ですか？民泊としての利用は禁止されていますか？",
        "転勤などで居住できなくなった場合の利用制限を確認する。",
        "賃貸の可否・届出条件・禁止事項、民泊の扱いが規約で確認できる。"
      ]
    ]
  ],

  // ----------------------------------------
  // 07｜アフターサービス・保証
  // ----------------------------------------
  [
    "アフターサービス・保証",
    [
      [
        "アフターサービス基準と保証関係資料をいただけますか？",
        "引き渡し後の不具合対応について、正式な資料で確認する。",
        "アフターサービス基準、保証書、定期点検案内などを入手できる。"
      ],
      [
        "設備や建物の各箇所について、保証期間と保証対象・対象外の条件を教えてください。",
        "部位ごとの保証期間と、無償修理の範囲をまとめて把握する。",
        "構造、防水、建具、給排水、住宅設備など、対象ごとの期間・対象範囲・免責条件が分かる。"
      ],
      [
        "構造・防水に関する10年間の保証や保険は、どのような内容になっていますか？",
        "構造耐力上主要な部分・雨水の浸入を防止する部分に関する保証を確認する。",
        "保証主体、対象範囲、保険加入の有無、保証書などの根拠資料を確認できる。"
      ],
      [
        "引き渡し前の内覧・不具合確認と、補修対応の流れを教えてください。",
        "入居前に不具合を確認し、補修を依頼できるか把握する。",
        "確認日、指摘方法、補修期限、再確認方法が明確。"
      ],
      [
        "引き渡し後の定期点検は、何か月目・何年目に実施されますか？不具合が発生した場合の連絡窓口も教えてください。",
        "入居後の点検機会と、不具合発生時の対応方法を把握する。",
        "点検時期、点検内容、連絡窓口、受付時間、補修までの流れが分かる。"
      ]
    ]
  ],

  // ----------------------------------------
  // 08｜住宅性能・省エネ性能・住宅ローン控除
  // ----------------------------------------
  [
    "住宅性能・省エネ性能・住宅ローン控除",
    [
      [
        "プレシス立川パークフロントはZEH-M Orientedとのことですが、住宅ローン控除上のどの区分に該当しますか？",
        "ZEH-M Orientedという表示だけで判断せず、住宅ローン控除上の区分を確認する。",
        "住宅ローン控除上の該当区分を、証明資料で確認できる。"
      ],
      [
        "断熱等性能等級と一次エネルギー消費量等級はいくつですか？",
        "省エネ性能の具体的な等級を確認する。",
        "それぞれの等級が資料で確認できる。"
      ],
      [
        "住宅性能評価書は取得していますか？取得している場合、写しをいただけますか？",
        "住宅の性能を第三者評価などの資料で確認する。",
        "設計住宅性能評価書・建設住宅性能評価書の取得状況と評価項目が分かる。"
      ],
      [
        "住宅ローン控除に必要な住宅省エネルギー性能証明書などの証明書は発行してもらえますか？",
        "住宅ローン控除の申告に必要な書類を確保する。",
        "発行可能な証明書の名称、発行者、発行時期、費用、取得方法が明確。"
      ],
      [
        "耐震等級など、省エネ性能以外の住宅性能も確認できる資料はありますか？",
        "耐震性など、住宅の基本性能を把握する。",
        "評価書等で確認できる性能項目と等級が明確。"
      ]
    ]
  ]
];


// ========================================
// 保存・表示処理
// ========================================

const storageKey = "housing-meeting-notes-v3";
const legacyStorageKey = "housing-meeting-notes-v2";

let saved = {};

try {
  const current = localStorage.getItem(storageKey);
  const legacy = localStorage.getItem(legacyStorageKey);

  saved = JSON.parse(current || legacy || "{}") || {};
} catch (error) {
  saved = {};
}

const root = document.getElementById("sections");
const progressElement = document.getElementById("progress");
const barElement = document.getElementById("bar");
const exportButton = document.getElementById("export");

let total = 0;


// ----------------------------------------
// メタ情報表示
// ----------------------------------------

function createMeta(label, value) {
  const p = document.createElement("p");
  p.className = "meta";

  const strong = document.createElement("b");
  strong.textContent = `${label}：`;

  p.appendChild(strong);
  p.appendChild(document.createTextNode(value || "未設定"));

  return p;
}


// ----------------------------------------
// 保存処理
// ----------------------------------------

function saveItem(id, answer, decision, memo) {
  saved[id] = {
    answer,
    decision,
    memo
  };

  try {
    localStorage.setItem(storageKey, JSON.stringify(saved));
  } catch (error) {
    console.error("入力内容を保存できませんでした。", error);
    alert("ブラウザへの保存に失敗しました。");
  }

  updateProgress();
}


// ----------------------------------------
// 進捗更新
// ----------------------------------------

function updateProgress() {
  const done = Object.values(saved).filter(
    (item) => item && item.decision === "確認済み"
  ).length;

  if (progressElement) {
    progressElement.textContent = `${done} / ${total} 件確認済み`;
  }

  if (barElement) {
    const percentage = total === 0 ? 0 : (done / total) * 100;
    barElement.style.width = `${percentage}%`;
  }
}


// ========================================
// 質問カード生成
// ========================================

if (root) {
  data.forEach(([section, questions], sectionIndex) => {
    const heading = document.createElement("h2");

    heading.className = "section-title";
    heading.textContent =
      `${String(sectionIndex + 1).padStart(2, "0")}｜${section}`;

    root.appendChild(heading);

    questions.forEach(([question, intent, ideal], questionIndex) => {
      const id = `${sectionIndex}-${questionIndex}`;

      total += 1;

      const item = saved[id] || {
        answer: "",
        decision: "未確認",
        memo: ""
      };

      const card = document.createElement("section");
      card.className = "question";

      // 質問
      const questionHeading = document.createElement("h3");
      questionHeading.textContent = question;

      card.appendChild(questionHeading);

      // 質問の意図
      card.appendChild(
        createMeta("質問の意図", intent)
      );

      // 望ましい回答・注意点
      card.appendChild(
        createMeta("望ましい回答・注意点", ideal)
      );

      // 回答欄
      const answerLabel = document.createElement("label");
      answerLabel.textContent = "実際にもらった回答";

      const answer = document.createElement("textarea");
      answer.value = item.answer || "";
      answer.placeholder = "相手の回答をそのまま記録...";

      answerLabel.appendChild(answer);
      card.appendChild(answerLabel);

      // 確認状況
      const row = document.createElement("div");
      row.className = "row";

      const decisionLabel = document.createElement("label");
      decisionLabel.textContent = "確認状況";

      const decision = document.createElement("select");

      ["未確認", "確認済み", "要確認", "懸念あり"].forEach((value) => {
        const option = document.createElement("option");

        option.value = value;
        option.textContent = value;

        decision.appendChild(option);
      });

      decision.value = item.decision || "未確認";

      decisionLabel.appendChild(decision);
      row.appendChild(decisionLabel);
      card.appendChild(row);

      // メモ欄
      const memoLabel = document.createElement("label");
      memoLabel.textContent = "自分のメモ・次のアクション";

      const memo = document.createElement("textarea");
      memo.value = item.memo || "";
      memo.placeholder = "追加資料をもらう／再質問することなど...";

      memoLabel.appendChild(memo);
      card.appendChild(memoLabel);

      root.appendChild(card);

      // 入力変更時に保存
      const save = () => {
        saveItem(
          id,
          answer.value,
          decision.value,
          memo.value
        );
      };

      answer.addEventListener("input", save);
      decision.addEventListener("change", save);
      memo.addEventListener("input", save);
    });
  });
}

updateProgress();


// ========================================
// テキスト出力
// ========================================

function buildExportText() {
  const done = Object.values(saved).filter(
    (item) => item && item.decision === "確認済み"
  ).length;

  const lines = [
    "================================",
    "住宅購入 面談記録",
    "プレシス立川パークフロント",
    `出力日：${new Date().toLocaleString("ja-JP")}`,
    "================================",
    "",
    `確認済み：${done} / ${total} 件`,
    ""
  ];

  data.forEach(([section, questions], sectionIndex) => {
    lines.push(
      `【${String(sectionIndex + 1).padStart(2, "0")}｜${section}】`,
      ""
    );

    questions.forEach(([question, intent, ideal], questionIndex) => {
      const item = saved[`${sectionIndex}-${questionIndex}`] || {};

      lines.push(
        "■ 質問",
        question,
        "",
        "■ 質問の意図",
        intent,
        "",
        "■ 望ましい回答・注意点",
        ideal,
        "",
        "■ 実際にもらった回答",
        item.answer || "（未入力）",
        "",
        "■ 確認状況",
        item.decision || "未確認",
        "",
        "■ 自分のメモ・次のアクション",
        item.memo || "（未入力）",
        "",
        "--------------------------------",
        ""
      );
    });
  });

  return lines.join("\n");
}


// ========================================
// ファイル保存
// ========================================

function downloadTextFile(blob, filename) {
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;

  document.body.appendChild(link);
  link.click();
  link.remove();

  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}


// ========================================
// 出力ボタン
// ========================================

if (exportButton) {
  exportButton.addEventListener("click", async () => {
    const text = buildExportText();

    const blob = new Blob(
      ["\uFEFF" + text],
      {
        type: "text/plain;charset=utf-8"
      }
    );

    const filename = "住宅購入_面談記録.txt";

    let file;

    try {
      file = new File(
        [blob],
        filename,
        {
          type: "text/plain;charset=utf-8"
        }
      );
    } catch (error) {
      file = null;
    }

    // 共有機能に対応している場合
    if (
      file &&
      navigator.share &&
      navigator.canShare &&
      navigator.canShare({ files: [file] })
    ) {
      try {
        await navigator.share({
          files: [file],
          title: "住宅購入 面談記録"
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          alert("共有に失敗しました。もう一度お試しください。");
        }
      }

      return;
    }

    // 通常のファイル保存
    downloadTextFile(blob, filename);
  });
}