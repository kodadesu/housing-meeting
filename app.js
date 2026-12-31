const data = [
["価格交渉",[
["6,400万円で購入申込みをした場合、売主様に正式に価格交渉をしていただけますか？","希望価格が単なる口頭相談で終わらず、売主に正式提示されるか確認する。","売主への提示可否、回答予定日、回答者が明確。口頭の感触だけなら正式回答を依頼する。"],
["現在の販売価格と、今回の値引き後の正式な販売価格はいくらですか？","対象住戸の最新価格と値引き額を確定する。","住戸番号・価格・値引き額が書面や見積書で確認できる。"],
["6,400万円が難しい場合、売主様が受け入れ可能な価格はいくらでしょうか？","こちらから上限を先に開示せず、売主側の着地点を探る。","売主側の具体的な対案を確認する。担当者の推測と売主回答を区別する。"]
]],
["3月引き渡し条件",[
["3月引き渡しとは、具体的に何月何日までに何を完了する必要がありますか？","値引き条件の期限と「引き渡し」の定義を明確にする。","契約・残代金決済・鍵の受領のどれを指すか、日付まで明確。"],
["住宅ローン審査や売主側の事情で遅れた場合も、値引きは取り消されますか？","自分たちで制御できない遅延のリスクを確認する。","原因別の扱いが契約書・合意書に明記される。"],
["3月引き渡しが条件となる理由を教えてください。","決算都合など、売主側の事情と交渉余地を把握する。","理由が具体的。説明が曖昧なら書面で条件を確認する。"]
]],
["契約・手付金",[
["手付金はいくらで、いつ支払い、売買代金にどう充当されますか？","契約時に必要な現金と支払時期を把握する。","金額・期限・振込先・充当方法が明確。"],
["住宅ローン特約の対象金融機関・借入額・審査期限を確認できますか？","本審査が通らない場合に手付金を守れる条件か確認する。","夫婦それぞれのローンが対象で、期限・解除方法・返金条件が明記される。"],
["ローン審査が否決・減額となった場合、手付金は全額返金されますか？","ペアローンの片方だけ否決された場合も含めて確認する。","片方のみ否決・希望額未承認の場合の扱いも明確。"]
]],
["購入諸費用",[
["物件価格以外に必要な費用を、項目別に一覧でいただけますか？","総額と見落としやすい費用を把握する。","登記・ローン手数料・保険・修繕積立基金等が項目別に記載。"],
["それぞれの費用は、いつ・いくら支払う必要がありますか？","契約時・融資実行時・引き渡し時の資金繰りを確認する。","支払時期と金額が一覧化されている。"]
]],
["住宅ローン・ペアローン",[
["48年ローンの本審査から融資実行まで、必要な日数と手順を教えてください。","3月引き渡しに間に合うか確認する。","必要書類・審査期間・融資実行日が具体的。"],
["夫婦それぞれの団信は、死亡・高度障害時にどこまで保障されますか？","片方に万一のことがあった場合、もう片方の債務がどうなるか確認する。","各自の債務の保障範囲と、連生団信の有無が明確。"],
["登記上の持分割合は、実際の資金負担割合とどう合わせればよいですか？","夫婦間の負担と所有権割合の整合性を確認する。","頭金・借入・実際の負担を踏まえ、司法書士等から説明を受ける。"]
]],
["物件・管理・保証",[
["この住戸の設備・仕様・オプション内容を一覧で確認できますか？","広告やモデルルームとの違いを防ぐ。","対象住戸の標準仕様・追加仕様が書面で確認できる。"],
["引き渡し前の内覧・不具合確認と、補修対応の流れを教えてください。","入居前に不具合を確認し、補修を依頼できるか把握する。","確認日・指摘方法・補修期限・再確認方法が明確。"],
["管理費・修繕積立金の現在額と、将来の増額計画を確認できますか？","購入後の継続負担と将来の上昇リスクを把握する。","長期修繕計画と段階増額の予定が確認できる。"]
]]
];
const key="housing-meeting-notes-v1";let saved={};try{saved=JSON.parse(localStorage.getItem(key)||"{}")}catch(e){}
const root=document.getElementById("sections");let total=0;
data.forEach(([section,questions],si)=>{const heading=document.createElement("h2");heading.className="section-title";heading.textContent=`${String(si+1).padStart(2,"0")}｜${section}`;root.appendChild(heading);
questions.forEach(([q,intent,ideal],qi)=>{const id=`${si}-${qi}`;total++;const item=saved[id]||{answer:"",decision:"未確認",memo:""};const card=document.createElement("section");card.className="question";
const h=document.createElement("h3");h.textContent=q;card.appendChild(h);
const p1=document.createElement("p");p1.className="meta";p1.innerHTML="<b>質問の意図：</b>";p1.append(document.createTextNode(intent));card.appendChild(p1);
const p2=document.createElement("p");p2.className="meta";p2.innerHTML="<b>望ましい回答・注意点：</b>";p2.append(document.createTextNode(ideal));card.appendChild(p2);
const la=document.createElement("label");la.textContent="実際にもらった回答";card.appendChild(la);const a=document.createElement("textarea");a.value=item.answer; a.placeholder="相手の回答をそのまま記録...";card.appendChild(a);
const row=document.createElement("div");row.className="row";const ld=document.createElement("label");ld.textContent="確認状況";row.appendChild(ld);const d=document.createElement("select");["未確認","確認済み","要確認","懸念あり"].forEach(v=>{const o=document.createElement("option");o.textContent=v;d.appendChild(o)});d.value=item.decision;row.appendChild(d);card.appendChild(row);
const lm=document.createElement("label");lm.textContent="自分のメモ・次のアクション";card.appendChild(lm);const m=document.createElement("textarea");m.value=item.memo;m.placeholder="追加資料をもらう／再質問することなど...";card.appendChild(m);root.appendChild(card);
function save(){saved[id]={answer:a.value,decision:d.value,memo:m.value};localStorage.setItem(key,JSON.stringify(saved));updateProgress()}[a,d,m].forEach(el=>el.addEventListener("input",save));d.addEventListener("change",save);
})});
function updateProgress(){const done=Object.values(saved).filter(v=>v.decision==="確認済み").length;document.getElementById("progress").textContent=`${done} / ${total} 件確認済み`;document.getElementById("bar").style.width=`${done/total*100}%`}updateProgress();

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
  }
});

