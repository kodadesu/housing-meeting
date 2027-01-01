const data = [
  [
    "価格交渉",
    [
      [
        "今回、○○号の購入をかなり前向きに検討しています。売れ残っている住戸であることや、売主様の決算時期が近いこと、3月中の引き渡しが条件になっていることも理解しています。こちらとしても、条件が合えば早期に契約を進めたいと考えています。そこで価格についてご相談なのですが、6,400万円で購入させていただくことはできないでしょうか。この価格であれば、契約条件や住宅ローンなど必要な確認を進めたうえで、早期に契約する方向で考えています。一度、売主様に正式にご相談いただきたいです。",
        "希望価格が単なる口頭相談で終わらず、売主に正式提示されるか確認する。",
        "売主への提示可否、回答予定日、回答者が明確。口頭の感触だけなら正式回答を住戸番号・価格・値引き額が書面や見積書で確認できるように依頼する。"
      ],
    ]
  ],
  [
    "3月引き渡し条件",
    [
      [
        "3月引き渡しとは、具体的に何月何日までに何を完了する必要がありますか？ 住宅ローン審査や売主側の事情で遅れた場合も、値引きは取り消されますか？",
        "値引き条件の期限と「引き渡し」の定義を明確にする。自分たちで制御できない遅延のリスクを確認する。",
        "契約・残代金決済・鍵の受領のどれを指すか、日付まで明確。原因別の扱いが契約書・合意書に明記される。"
      ],
    ]
  ],
  [
    "契約・手付金",
    [
      [
        "購入を検討するにあたり、値引き後の価格を前提とした購入時の諸費用明細と資金計画書をいただけますでしょうか。",
        "契約時に必要な現金と支払時期を把握する。",
        "費用の項目別金額、支払いが必要になる時期、現金で支払う必要があるもの、住宅ローンに組み込めるもの、夫婦それぞれのペアローンに発生する費用、今後追加で発生する可能性がある費用がわかる状態"
      ],
      [
        "ローン審査が否決・減額となった場合、手付金は全額返金されますか？",
        "ペアローンの片方だけ否決された場合も含めて確認する。",
        "片方のみ否決・希望額未承認の場合の扱いも明確。"
      ],
      ["売買契約を結ぶ前に、売買契約書の案文を事前にいただくことは可能でしょうか",
        "契約内容を事前に確認したいため、特に手付金、ローン特約、契約解除・違約金、3月引き渡し条件、値引き条件について確認するため"
      ],
      ["売買契約を締結する前に、重要事項説明書の案文を事前にいただくことは可能でしょうか？",
       "契約前に内容を確認したいため、特に権利関係、法令上の制限、管理費・修繕積立金、ハザード情報、契約解除条件について確認するため"
      ]

    ]
  ],
  [
    "購入諸費用",
    [
      [
        "物件価格以外に必要な費用を、項目別に一覧でいただけますか？それぞれの費用は、いつ・いくら支払う必要がありますか？",
        "総額と見落としやすい費用を把握する。",
        "登記・ローン手数料・保険・修繕積立基金等が項目別に記載。支払時期と金額が一覧化されている。"
      ],
    ]
  ],
  [
    "住宅ローン・ペアローン",
    [
      [
        "48年ローンの本審査から融資実行まで、必要な日数と手順を教えてください。",
        "3月引き渡しに間に合うか確認する。",
        "必要書類・審査期間・融資実行日が具体的。"
      ],
      [
        "どの銀行に申し込むかは決めることはできないか？",
        "飯能銀行の団信が問題ないかを確認するため",
        "どの銀行でもよい"
      ],
    ]
  ],
  [
    "物件・管理・保証",
    [
      [
        "引き渡し前の内覧・不具合確認と、補修対応の流れを教えてください。",
        "入居前に不具合を確認し、補修を依頼できるか把握する。",
        "確認日・指摘方法・補修期限・再確認方法が明確。"
      ],
      [
        "管理費・修繕積立金の現在額と、将来の増額計画を確認できますか？",
        "購入後の継続負担と将来の上昇リスクを把握する。",
        "長期修繕計画と段階増額の予定が確認できる。"
      ],
      [
        "プレシス立川パークフロントはZEH-M Orientedとのことですが、住宅ローン控除上のZEH水準省エネ住宅に該当しますか？ また、住宅省エネルギー性能証明書など、必要な証明書は発行していただけますか？",
        "住宅ローン控除で適用される住宅区分と、必要な性能証明書の有無を確認する。",
        "ZEH水準省エネ住宅に該当するか、断熱等性能等級・一次エネルギー消費量等級、証明書の発行可否を資料で確認できる。"
      ]
    ]
  ]
];

const key = "housing-meeting-notes-v1";
let saved = {};
try {
  saved = JSON.parse(localStorage.getItem(key) || "{}");
} catch (e) {}

const root = document.getElementById("sections");
let total = 0;

data.forEach(([section, questions], si) => {
  const heading = document.createElement("h2");
  heading.className = "section-title";
  heading.textContent = `${String(si + 1).padStart(2, "0")}｜${section}`;
  root.appendChild(heading);

  questions.forEach(([q, intent, ideal], qi) => {
    const id = `${si}-${qi}`;
    total++;
    const item = saved[id] || {
      answer: "",
      decision: "未確認",
      memo: ""
    };

    const card = document.createElement("section");
    card.className = "question";

    const h = document.createElement("h3");
    h.textContent = q;
    card.appendChild(h);

    const p1 = document.createElement("p");
    p1.className = "meta";
    p1.innerHTML = "<b>質問の意図：</b>";
    p1.append(document.createTextNode(intent));
    card.appendChild(p1);

    const p2 = document.createElement("p");
    p2.className = "meta";
    p2.innerHTML = "<b>望ましい回答・注意点：</b>";
    p2.append(document.createTextNode(ideal));
    card.appendChild(p2);

    const la = document.createElement("label");
    la.textContent = "実際にもらった回答";
    card.appendChild(la);

    const a = document.createElement("textarea");
    a.value = item.answer;
    a.placeholder = "相手の回答をそのまま記録...";
    card.appendChild(a);

    const row = document.createElement("div");
    row.className = "row";

    const ld = document.createElement("label");
    ld.textContent = "確認状況";
    row.appendChild(ld);

    const d = document.createElement("select");
    ["未確認", "確認済み", "要確認", "懸念あり"].forEach((v) => {
      const o = document.createElement("option");
      o.textContent = v;
      d.appendChild(o);
    });
    d.value = item.decision;
    row.appendChild(d);
    card.appendChild(row);

    const lm = document.createElement("label");
    lm.textContent = "自分のメモ・次のアクション";
    card.appendChild(lm);

    const m = document.createElement("textarea");
    m.value = item.memo;
    m.placeholder = "追加資料をもらう／再質問することなど...";
    card.appendChild(m);

    root.appendChild(card);
    // 保存処理
    function save() {
      saved[id] = {
        answer: a.value,
        decision: d.value,
        memo: m.value
      };
      localStorage.setItem(key, JSON.stringify(saved));
      updateProgress();
    }

    [a, d, m].forEach((el) => el.addEventListener("input", save));
    d.addEventListener("change", save);
  });
});

function updateProgress() {
  const done = Object.values(saved).filter((v) => v.decision === "確認済み").length;
  document.getElementById("progress").textContent = `${done} / ${total} 件確認済み`;
  document.getElementById("bar").style.width = `${(done / total) * 100}%`;
}

updateProgress();

document.getElementById("export").addEventListener("click", async () => {
  const lines = [
    "================================",
    "住宅購入 面談記録",
    "プレシス立川パークフロント",
    `出力日：${new Date().toLocaleString("ja-JP")}`,
    "================================",
    ""
  ];

  data.forEach(([section, questions], si) => {
    lines.push(
      `【${String(si + 1).padStart(2, "0")}｜${section}】`,
      ""
    );

    questions.forEach(([q, intent, ideal], qi) => {
      const v = saved[`${si}-${qi}`] || {};

      lines.push(
        "■ 質問",
        q,
        "",
        "■ 質問の意図",
        intent,
        "",
        "■ 望ましい回答・注意点",
        ideal,
        "",
        "■ 実際にもらった回答",
        v.answer || "（未入力）",
        "",
        "■ 確認状況",
        v.decision || "未確認",
        "",
        "■ 自分のメモ・次のアクション",
        v.memo || "（未入力）",
        "",
        "--------------------------------",
        ""
      );
    });
  });

  const blob = new Blob(
    ["\uFEFF" + lines.join("\n")],
    { type: "text/plain;charset=utf-8" }
  );

  const file = new File(
    [blob],
    "住宅購入_面談記録.txt",
    { type: "text/plain;charset=utf-8" }
  );

  // iPhoneなど、ファイル共有に対応している場合
  if (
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

  // 共有に対応していない場合の代替処理
  const url = URL.createObjectURL(blob);
  const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);

  if (isIOS) {
    window.open(url, "_blank");
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  } else {
    const a = document.createElement("a");
    a.href = url;
    a.download = "住宅購入_面談記録.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }});