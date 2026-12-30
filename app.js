const sections = [
 {id:"price",name:"価格交渉",items:[
  ["売主が承認できる価格","今回の目標価格6,400万円で、売主への正式な価格交渉をお願いできますか？","6,400万円の購入申込として売主に正式に提示してもらえるか確認する。","担当者が売主に正式提示すると明言し、回答予定日・回答方法が分かる。","「たぶん難しい」「このくらいなら」だけで、売主に確認していない。"],
  ["値引き額の根拠","以前お話しいただいた約1,000万円の値引きは、売主の承認済み条件でしょうか？それとも現時点の見込みでしょうか？","営業担当者の感触と、売主が承認した条件を区別する。","売主承認済みか未承認か、条件付きかを明確に説明する。","「いけると思う」など曖昧で、承認状況が分からない。"],
  ["6,400万円が難しい場合","6,400万円が難しい場合、売主として検討可能な価格はいくらでしょうか？","こちらから先に上限を提示せず、売主側の対案を引き出す。","売主の具体的な対案と、その条件・回答期限が示される。","その場でこちらに予算上限を聞き出そうとする。"],
  ["価格以外の条件","価格以外に、諸費用・オプション・引き渡し条件などで調整できる余地はありますか？","値引きが難しい場合の代替条件を確認する。","対象項目と金額、売主負担の範囲が明確になる。","口頭のサービス約束だけで書面に残らない。"]
 ]},
 {id:"handover",name:"引き渡し条件",items:[
  ["3月引き渡しの期限","3月引き渡しが値引きの条件とのことですが、具体的に何月何日までの引き渡しが必要ですか？","「3月中」の意味と値引き条件の期限を特定する。","日付と、引き渡し完了の定義が明確。","「3月くらい」「できれば3月」など曖昧。"],
  ["遅延した場合の扱い","住宅ローン審査や売主側の都合で3月に間に合わない場合、値引きはどうなりますか？","自分たちで制御できない遅延で値引きが消えるリスクを確認する。","買主・金融機関・売主それぞれの遅延時の扱いが明確で、書面化できる。","理由を問わず値引きがなくなる可能性があるのに説明がない。"],
  ["現実的なスケジュール","契約、ローン本審査、金銭消費貸借契約、残代金決済、引き渡しまでの具体的な日程を教えてください。","期限までに実行可能な工程か確認する。","各工程の日付・担当・必要書類が示される。","審査期間を考慮せず、急いで契約だけ求められる。"],
  ["即入居・引き渡し条件の整合","物件の引き渡し可能時期と、今回の値引き条件で3月引き渡しが必要な理由を教えてください。","物件側の状況と値引き条件の関係を理解する。","売主側の事情と条件の理由が具体的に説明される。","理由が説明されず、条件だけ急かされる。"]
 ]},
 {id:"contract",name:"契約・手付金",items:[
  ["手付金の金額と支払日","手付金はいくらで、いつまでに、どの口座へ支払いますか？売買代金には充当されますか？","契約時に必要な現金と支払期限を把握する。","金額・期限・振込先・代金への充当が書面で明確。","契約前に急な入金を求められる、説明と契約書が異なる。"],
  ["手付解除","買主側から手付解除できる期限と、手付金が戻らない条件を教えてください。","契約後に撤回できる範囲と損失を把握する。","解除期限・方法・手付金の扱いが契約書で明確。","「通常こうです」とだけ説明され、契約条文を示さない。"],
  ["ローン特約","夫婦それぞれのローンについて、金融機関・借入額・期間・承認期限はどのようにローン特約に記載されますか？","どちらか一方の審査が通らない場合も含め、白紙解除と手付金返還の条件を確認する。","夫婦それぞれの融資条件と期限、解除時の返金が契約書に反映される。","片方の審査否決時の扱いが不明確。"],
  ["契約前に確認できる書類","売買契約書・重要事項説明書・ローン特約の案を、契約前に確認できますか？","当日その場で初めて読む状況を避ける。","事前に受領し、持ち帰って確認できる。","十分な確認時間を与えず当日署名を促される。"]
 ]},
 {id:"cost",name:"購入諸費用",items:[
  ["総額と内訳","物件価格以外に必要な費用を、項目別・支払時期別に一覧でいただけますか？","購入時に必要な現金総額と支払タイミングを把握する。","登記、ローン、保険、税金、管理関連費用などの明細がある。","概算総額だけで内訳がない。"],
  ["契約から引き渡しまでの支払い","申込金、手付金、諸費用、残代金は、それぞれいつ・いくら必要ですか？","資金繰りと期限を把握する。","支払日と金額が工程表で示される。","支払期限が直前まで分からない。"],
  ["入居時の一時金","修繕積立基金、管理準備金など、引き渡し時に必要な一時金はいくらですか？","物件価格以外の初期負担を漏れなく確認する。","費目ごとの金額と支払時期が明確。","後から追加費用が出てくる。"]
 ]},
 {id:"loan",name:"住宅ローン",items:[
  ["本審査の進め方","本審査はどの金融機関に、いつ申し込み、結果はいつ頃出る想定ですか？","3月引き渡しに間に合うか、具体的な審査工程を確認する。","申込先・必要書類・審査期間・期限が明確。","審査日程が未定なのに契約を急がれる。"],
  ["金利の確定時期","提示されている変動金利はいつの金利で、適用金利はいつ確定しますか？","事前審査時の金利と実行時金利の違いを確認する。","金利決定時期・条件・優遇条件が説明される。","事前審査の金利がそのまま確定すると誤認させる。"],
  ["ペアローンの団信","夫婦それぞれの団信の保障内容と、片方に万一のことがあった場合にもう片方のローンがどうなるか教えてください。","各自の債務がどこまで保障されるか確認する。","各人の保障範囲・免責・連生保障の有無が明確。","「ペアローンだから両方なくなる」など根拠のない説明。"],
  ["持分割合と負担割合","夫婦の借入・頭金・実際の負担に対して、登記持分をどのように設定する想定ですか？","資金負担と登記持分の整合を確認する。","借入・自己資金・持分の計算根拠が示される。","実際の負担と持分がずれているのに説明がない。"]
 ]},
 {id:"property",name:"物件・管理",items:[
  ["住戸の仕様","Bタイプ7階の設備・仕様・オプション・標準装備を一覧で確認できますか？","広告やモデルルームと実際の住戸の違いを確認する。","対象住戸の仕様書・設備表で確認できる。","別住戸やモデルルームの仕様を前提に説明される。"],
  ["傷・不具合の確認","引き渡し前の内覧・確認はいつ行い、不具合があった場合はいつまでに補修されますか？","引き渡し前に状態を確認し、補修責任と期限を明確にする。","確認日・補修方法・完了確認の手順がある。","口頭で「問題ない」とされ、記録が残らない。"],
  ["管理費・修繕積立金","現在の管理費・修繕積立金と、将来の増額計画・長期修繕計画を確認できますか？","月々の負担と将来の上昇可能性を把握する。","金額、改定予定、長期修繕計画の資料が提示される。","現在額だけで将来計画の説明がない。"],
  ["保証・アフターサービス","引き渡し後の保証期間、対象範囲、問い合わせ先、定期点検の内容を教えてください。","不具合発生時の対応範囲を確認する。","保証書・アフターサービス基準で確認できる。","口頭説明だけで保証範囲が不明確。"]
 ]}
];

const storeKey = "housingMeetingChecklist_v1";
let state = {answers:{}, summary:"", actions:"", active:"all"};
try { const saved=JSON.parse(localStorage.getItem(storeKey)); if(saved) state={...state,...saved}; } catch(e){}
const tabs=document.getElementById("tabs"), list=document.getElementById("questionList");
const allItems=sections.flatMap(s=>s.items.map((q,i)=>({section:s,index:i,id:s.id+"-"+i,q})));
function getAnswer(id){return state.answers[id]||{status:"未確認",actual:"",judgement:"",next:""}}
function save(){localStorage.setItem(storeKey,JSON.stringify(state));document.getElementById("saveStatus").textContent="✓ このブラウザに保存しました";}
function buildTabs(){
 const defs=[{id:"all",name:"すべて"},...sections.map(s=>({id:s.id,name:s.name}))];
 tabs.innerHTML=defs.map(t=>`<button class="tab ${state.active===t.id?"active":""}" data-id="${t.id}">${t.name}</button>`).join("");
 tabs.querySelectorAll("button").forEach(b=>b.onclick=()=>{state.active=b.dataset.id;buildTabs();render();});
}
function render(){
 const term=document.getElementById("searchInput").value.trim().toLowerCase();
 const filtered=allItems.filter(x=>(state.active==="all"||x.section.id===state.active)&&(!term||(x.q.join(" ")+" "+x.section.name).toLowerCase().includes(term)));
 if(!filtered.length){list.innerHTML='<div class="empty">該当する質問がありません。</div>';updateProgress();return;}
 list.innerHTML=filtered.map((x,n)=>{const a=getAnswer(x.id);const statusClass=a.status==="確認済み"?"done":a.status==="要確認"?"review":"";return `
 <article class="q-card" id="${x.id}">
  <div class="q-head"><span class="q-num">${String(n+1).padStart(2,"0")}</span><span class="q-title">${x.q[0]}</span><span class="status ${statusClass}">${a.status}</span><span class="chev">⌄</span></div>
  <div class="q-body">
   <div class="question">${x.q[1]}</div>
   <div class="info-grid">
    <div class="info"><b>質問する意図</b>${x.q[2]}</div>
    <div class="info"><b>望ましい回答</b>${x.q[3]}</div>
    <div class="info warning" style="grid-column:1/-1"><b>注意したい回答</b>${x.q[4]}</div>
   </div>
   <label class="field-label">実際にもらった回答</label>
   <textarea data-field="actual" data-id="${x.id}" placeholder="不動産会社の回答をできるだけ具体的に記録…">${escapeHtml(a.actual)}</textarea>
   <div class="q-controls"><label>確認状況</label><select class="status-select" data-field="status" data-id="${x.id}">${["未確認","確認済み","要確認"].map(v=>`<option ${a.status===v?"selected":""}>${v}</option>`).join("")}</select></div>
   <label class="field-label">自分の判断・気になった点</label><textarea data-field="judgement" data-id="${x.id}" rows="2" placeholder="回答を聞いてどう感じたか、曖昧だった点など…">${escapeHtml(a.judgement)}</textarea>
   <label class="field-label">次のアクション</label><textarea data-field="next" data-id="${x.id}" rows="2" placeholder="追加資料をもらう、再質問する、専門家に確認する…">${escapeHtml(a.next)}</textarea>
  </div>
 </article>`}).join("");
 list.querySelectorAll(".q-head").forEach(h=>h.onclick=()=>h.parentElement.classList.toggle("open"));
 list.querySelectorAll("[data-field]").forEach(el=>el.addEventListener("input",e=>{const id=e.target.dataset.id,field=e.target.dataset.field;state.answers[id]=getAnswer(id);state.answers[id][field]=e.target.value;save();updateProgress();if(field==="status"){const card=e.target.closest(".q-card"),badge=card.querySelector(".status");badge.textContent=e.target.value;badge.className="status "+(e.target.value==="確認済み"?"done":e.target.value==="要確認"?"review":"");}}));
 updateProgress();
}
function updateProgress(){const done=allItems.filter(x=>getAnswer(x.id).status==="確認済み").length, total=allItems.length,p=Math.round(done/total*100);document.getElementById("progressText").textContent=`${done} / ${total} 件確認済み`;document.getElementById("progressPercent").textContent=p+"%";document.getElementById("progressBar").style.width=p+"%";}
function escapeHtml(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
document.getElementById("searchInput").addEventListener("input",render);
document.getElementById("meetingSummary").value=state.summary||"";
document.getElementById("nextActions").value=state.actions||"";
["meetingSummary","nextActions"].forEach(id=>document.getElementById(id).addEventListener("input",e=>{state[id==="meetingSummary"?"summary":"actions"]=e.target.value;save();}));
document.getElementById("exportBtn").onclick=()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="housing-meeting-backup.json";a.click();URL.revokeObjectURL(a.href);};
document.getElementById("importFile").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const data=JSON.parse(await f.text());if(!data.answers)throw Error();state={...state,...data};save();location.reload();}catch(err){alert("バックアップファイルを読み込めませんでした。");}};
buildTabs();render();
