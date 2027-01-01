const AREAS=[
 {n:1,name:'병원',e:'🩺',adj:[2,6,7],x:11.6,y:17.2,c:'#21503f'},
 {n:2,name:'공항',e:'✈️',adj:[1,3,7],x:37.5,y:.7,c:'#1f4278'},
 {n:3,name:'월스트리트',e:'💰',adj:[2,4,7],x:63.4,y:17.2,c:'#5f3b16'},
 {n:4,name:'도서관',e:'✒️',adj:[3,5,7],x:63.4,y:50.2,c:'#2f4a1c'},
 {n:5,name:'항구',e:'🚢',adj:[4,6,7],x:37.5,y:66.9,c:'#474844'},
 {n:6,name:'브로드웨이',e:'🎭',adj:[1,5,7],x:11.6,y:50.2,c:'#6b3020'},
 {n:7,name:'광장',e:'🏞️',adj:[1,2,3,4,5,6],x:37.5,y:33.7,c:'#3d3187'}
];
const CH=[
 {k:'surgeon',name:'외과의사',en:'Surgeon',sh:'외',pos:'관리자',diff:0.5,san:7,act:3,area:1,
  t:'의료진 — 외과의사가 있는 지역에서는 균열 유무와 관계없이 모든 추적자가 지원 및 휴식을 할 수 있습니다.',
  a:'응급 치료 — ACT를 소모하지 않고 본인 또는 같은 지역 추적자의 SAN을 1 회복시킵니다.',
  p:'헌신 — 휴식으로 SAN을 회복할 수 없습니다.',
  x:'사명감 — 같은 지역 추적자 1명의 SAN을 2 회복시킵니다. 해당 추적자는 다음 턴 ACT가 2 감소합니다.'},
 {k:'actress',name:'영화배우',en:'Actress',sh:'배',pos:'공급가',diff:3.0,san:4,act:3,area:6,
  t:'팬 서비스 — \'스포트라이트\'를 받은 다른 추적자가 다음 판정에서 보통 성공하면 SAN을 1 회복하며, 대성공하면 SAN을 2 회복합니다.',
  a:'스포트라이트 — 영화배우의 턴이 돌아오기 전까지, 같은 지역에 있는 모든 추적자의 다음 판정 1회에 +2 보너스를 제공합니다.',
  p:'백스테이지 — 영화배우의 턴 종료 시 지역에 혼자 있으면 SAN이 1 감소합니다.',
  x:'스크린 속의 나 — 영화배우와 같은 지역에 있는 추적자를 인접 지역으로 강제 이동시킵니다. 해당 추적자는 ACT가 1 감소합니다.'},
 {k:'killer',name:'킬러',en:'Killer',sh:'킬',pos:'해결사',diff:1.0,san:8,act:4,area:5,
  t:'전장 파악 — 균열이 있는 지역으로 이동할 때 필요한 ACT가 1 감소합니다 (최소 0).',
  a:'즉시 제거 — 다음 균열 소멸의 ACT 소모가 1 늘어나는 대신(최소 2) 해당 균열이 판정 없이 즉시 소멸됩니다.',
  p:'임무 완수 — \'즉시 제거\'로 균열을 소멸시키면 SAN이 1 감소합니다.',
  x:'충동 — 균열이 있는 지역으로 즉시 이동하고 \'즉시 제거\'를 사용합니다.'},
 {k:'investor',name:'투자자',en:'Investor',sh:'투',pos:'공급가',diff:1.0,san:8,act:3,area:3,
  t:'공격적인 투자 — \'물자 보급\'을 받은 추적자가 다음 판정에서 대성공하면 본인의 다음 턴 ACT가 1 증가합니다.',
  a:'물자 보급 — 같은 지역과 인접 지역의 모든 추적자의 ACT를 1 증가시킵니다.',
  p:'리스크 분담 — \'물자 보급\'을 받은 추적자가 소멸에 실패하면 본인의 다음 턴 ACT가 1 감소합니다.',
  x:'추심 — 같은 지역의 모든 추적자의 ACT를 2 감소시키며, 인접 지역의 모든 추적자의 ACT를 1 감소시킵니다.'},
 {k:'pilot',name:'파일럿',en:'Pilot',sh:'파',pos:'공급가',diff:2.0,san:6,act:4,area:2,
  t:'없음',
  a:'공중 지원 — 다른 지역의 균열 소멸 판정을 진행하거나 추적자를 지원할 수 있습니다. 인접 지역은 1 ACT, 비인접 지역은 2 ACT가 소모됩니다. 이때 파일럿이 공항에 있어야 AREA 보너스가 적용됩니다.',
  p:'역마살 — 같은 지역에 3라운드 이상 머물면 3라운드부터 판정이 1 감소합니다. 라운드 종료 시 파일럿의 위치를 기준으로 합니다.',
  x:'망상 비행 — 주사위 눈만큼 번호 차이가 나는 지역으로 이동한 뒤, 균열이 있으면 소멸 판정을 1회 진행하고, 균열이 없으면 SAN이 1 감소합니다.'},
 {k:'writer',name:'작가',en:'Writer',sh:'작',pos:'전략가',diff:3.0,san:4,act:2,area:4,
  t:'플롯 비틀기 — 라운드가 시작할 때마다 위기 카드 2장을 공개하며, 그 중 1장을 골라 효과롤 발동시킵니다.',
  a:'데우스 엑스 마키나 — 판정에 실패하면 SAN 감소를 무효화하고 다음 번호 지역으로 즉시 이동합니다.',
  p:'관찰자 — 다른 추적제에게 지원을 하거나 다른 추적자에게서 지원을 받을 때 ACT가 1 추가 소모됩니다.',
  x:'원고 파기 — 즉시 도서관으로 이동하며, 다음 턴까지 위기 카드·균열 확산 피해를 무시합니다. 대신 라운드 종료 시 붕괴도가 추가로 1 증가합니다.'},
 {k:'detective',name:'탐정',en:'Detective',sh:'탐',pos:'해결사',diff:1.5,san:9,act:3,area:null,
  t:'없음',
  a:'탐정의 직감 — 다음 균열 소멸 판정 시 주사위 2개를 굴려 합산한 결과로 판정합니다. 합산한 결과가 10 이상이면 해당 균열뿐만 아니라 탐정이 고른 지역의 균열 1개가 같이 소멸되며, 7 이상 9 이하면 해당 균열만 소멸됩니다. 6 이하면 균열이 약화되며(약화된 균열일 시 약화 상태 유지) 탐정의 SAN이 2 감소합니다.',
  p:'그림자 — 판정 시 협력 보너스를 적용할 수 없으며, 탐정 본인은 협력 보너스의 대상이 되지 않습니다.',
  x:'전장의 환영 — 균열이 있는 지역으로 ACT 소모 없이 즉시 이동한 후 \'탐정의 직감\' 판정을 수행합니다. 균열이 있는 지역이 여러 개면 하나를 무작위로 추첨해 이동합니다.'},
 {k:'stranger',name:'이방인',en:'Stranger',sh:'이',pos:'해결사',diff:1.0,san:6,act:3,area:1,
  t:'지키고 싶은 마음 — 균열 소멸 판정에 실패할 때 감소하는 SAN이 1 줄어듭니다(최소 0). 혼자 있는 지역(판정 시점 기준)에서 판정에 성공하면, 해당 지역에 균열이 발생하거나 확산될 때 그 균열을 1회 무효화합니다(돌림판 발생과 붕괴 단계 확산 모두 해당, 지역당 1번만 적용되며 라운드가 바뀌어도 유지됩니다).',
  a:'금기된 기억 — (ACT 소모 없음) 다음 균열 소멸 판정에서 실패가 나오면 주사위를 한 번 다시 굴려 더 높은 쪽을 적용합니다. 능력을 켠 뒤 판정하지 않고 턴을 끝내면 취소됩니다.',
  p:'침묵 — 다른 추적자에게 지원 행동을 할 수 없으며, 협력 보너스의 대상이 되지 않습니다.',
  x:'귀환 — 균열이 가장 많은 지역(여러 곳이면 무작위)으로 ACT 소모 없이 이동한 뒤 SAN이 2 감소합니다. 이상 상태의 이방인은 다른 추적자의 지원을 받을 수 없으며, 라운드가 끝날 때 같은 지역에 추적자가 한 명 이상 있으면 SAN이 1 회복됩니다.'}
];
const IMGS={
 surgeon:{day:'images/surgeon.png',night:'images/surgeon_night.png',winter:'images/surgeon_winter.png'},
 actress:{day:'images/actress.png',night:'images/actress_night.png',winter:'images/actress_winter.png'},
 killer:{day:'images/killer.png',night:'images/killer_night.png',winter:'images/killer_winter.png'},
 investor:{day:'images/investor.png',night:'images/investor_night.png',winter:'images/investor_winter.png'},
 pilot:{day:'images/pilot.png',night:'images/pilot_night.png',winter:'images/pilot_winter.png'},
 writer:{day:'images/writer.png',night:'images/writer_night.png',winter:'images/writer_winter.png'},
 detective:{day:'images/detective.png',night:'images/detective_night.png',winter:'images/detective_winter.png'},
 stranger:{day:'images/stranger.png',night:'images/stranger_night.png',winter:'images/stranger_winter.png'}
};
function imgOf(k){try{const t=localStorage.getItem('sc-theme')||'auto';const dark=t==='dark'||(t==='auto'&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);return t==='winter'?IMGS[k].winter:dark?IMGS[k].night:IMGS[k].day}catch(e){return IMGS[k].day}}
const SIDE=n=>AREAS[((G&&G.map)?G.map[n-1]:n)-1].name;
const EMO=n=>AREAS[((G&&G.map)?G.map[n-1]:n)-1].e;
const idOf=n=>(G&&G.map)?G.map[n-1]:n;
const slotOf=i=>(G&&G.map)?G.map.indexOf(i)+1:i;
const ab=p=>p.ab||p.k;
const canAbil=p=>G.fx.noAbil!==p.id;
const rem=p=>ab(p)==='pilot'&&canAbil(p)&&!!p.armP;
const aMod=(q,n)=>{if(G.fx.lock)return;q.mod+=n};
const ABN={surgeon:'응급 치료',actress:'스포트라이트',killer:'즉시 제거',investor:'물자 보급',pilot:'공중 지원',writer:'데우스 엑스 마키나',detective:'탐정의 직감',stranger:'금기된 기억'};
const CARDS=[
 {name:'뒤틀린 도로',desc:'이동에 2 ACT가 소모됩니다.',set(){G.fx.moveCost=2}},
 {name:'단절된 공기',desc:'추적자 간 지원이 제한됩니다.',set(){G.fx.noSupport=true}},
 {name:'불안한 밤',desc:'휴식으로 SAN을 회복할 수 없습니다.',set(){G.fx.noRestHeal=true}},
 {name:'혼자서는 안 돼',desc:'지역에 추적자가 2명 이상 있어야 균열 소멸 판정을 시도할 수 있습니다.',set(){G.fx.needTwo=true}},
 {name:'느려진 시간',desc:'모든 추적자의 ACT가 1 감소한 채로 시작합니다.',set(){G.fx.actMinus=1;G.players.forEach(p=>{p.act=Math.max(0,p.act0-1)});log('느려진 시간: 모든 추적자 ACT -1')}},
 {name:'끊어진 길',draw:true,desc:'광장을 제외한 지역 1개를 추첨합니다. 해당 지역과 광장 사이의 이동이 제한됩니다.',set(){const n=rnd(6);G.fx.cut=n;G.fx.note=`${SIDE(n)} ↔ 광장 이동 통제`;log('끊어진 길: '+G.fx.note)}},
 {name:'삼켜진 지역',draw:true,desc:'지역 1개를 추첨합니다. 해당 지역으로의 이동이 제한됩니다.',set(){const n=rnd(7);G.fx.sealed=n;G.fx.note=`${SIDE(n)}(으)로 이동 불가`;log('삼켜진 지역: '+G.fx.note)}},
 {name:'메아리치는 상처',desc:'균열이 있는 지역에 있는 추적자의 SAN이 즉시 1 감소합니다. 이 카드의 영향으로 SAN이 0이 된 추적자는 즉시 이상 상태에 빠집니다.',set(){G.players.forEach(p=>{if(A(p.loc).cracks.length)cardSan(p,1)})}},
 {name:'불안한 군중',desc:'지역에 혼자 있는 추적자의 SAN이 즉시 1 감소합니다. 이 카드의 영향으로 SAN이 0이 된 추적자는 즉시 이상 상태에 빠집니다.',set(){G.players.forEach(p=>{if(G.players.filter(q=>q.loc===p.loc).length===1)cardSan(p,1)})}},
 {name:'시간이 다 됐어',draw:true,desc:'균열이 가장 많은 지역에 일반 균열이 1개 더 발생합니다. 가장 많은 지역이 2개 이상이면 그중 1개를 추첨합니다.',set(){
  let mx=0;G.areas.forEach(a=>{mx=Math.max(mx,a.cracks.length)});
  if(!mx){log('시간이 다 됐어: 균열이 없어 효과 없음');return}
  const c=[];G.areas.forEach((a,i)=>{if(a.cracks.length===mx)c.push(i+1)});
  const n=c[rnd(c.length)-1];log(`시간이 다 됐어: 균열이 가장 많은 지역은 ${SIDE(n)}${c.length>1?' (동률 추첨)':''}`);addCrack(n)}},
 {name:'도시가 숨을 쉰다',desc:'모든 약화된 균열이 즉시 일반 균열로 회복됩니다.',set(){let k=0;G.areas.forEach(a=>a.cracks.forEach(c=>{if(c.weak){c.weak=false;k++}}));log(`도시가 숨을 쉰다: 약화된 균열 ${k}개가 일반 균열로 회복`)}},
 {name:'기억하는 방',desc:'AREA가 있는 추적자는 자신이 AREA 보너스를 받는 지역으로, AREA가 없는 추적자는 광장으로 ACT 소모 없이 즉시 이동합니다.',set(){G.players.forEach(p=>{p.loc=slotOf(p.area||7)});log('기억하는 방: 모든 추적자가 AREA 지역으로 이동')}},
 {name:'불시착',draw:true,desc:'모든 추적자가 지역을 추첨한 뒤 해당 지역으로 ACT 소모 없이 즉시 이동합니다.',set(){G.players.forEach(p=>{const n=rnd(7);p.loc=n;log(`${p.name} → ${SIDE(n)}`)})}},
 {name:'강제 교환',draw:true,desc:'추적자 2명을 추첨합니다. 두 추적자는 ACT 소모 없이 즉시 서로의 위치를 바꿉니다.',set(){
  const a=rnd(G.players.length)-1;let b;do{b=rnd(G.players.length)-1}while(b===a);
  const P=G.players[a],Q=G.players[b],pl=P.loc,ql=Q.loc;P.loc=ql;Q.loc=pl;
  log(`${P.name}: ${SIDE(pl)} → ${SIDE(ql)}`);log(`${Q.name}: ${SIDE(ql)} → ${SIDE(pl)}`)}},
 {name:'뒤바뀐 균열',draw:true,desc:'균열이 있는 지역 중 2곳을 추첨합니다. 약화된 균열을 포함하여 두 지역의 균열 현황이 서로 바뀝니다.',set(){
  const c=[];G.areas.forEach((a,i)=>{if(a.cracks.length)c.push(i+1)});
  if(c.length<2){log('균열이 있는 지역이 2곳 미만이라 효과 없음');return}
  const x=c.splice(rnd(c.length)-1,1)[0],y=c[rnd(c.length)-1],t=A(x).cracks;A(x).cracks=A(y).cracks;A(y).cracks=t;
  log(`${SIDE(x)} ↔ ${SIDE(y)} 균열 현황 교환`)}},
 {name:'거울 속의 남자',desc:'일반 균열의 판정 범위가 4~6 실패 / 2·3 보통 성공 / 1 대성공으로, 약화된 균열의 판정 범위가 5·6 실패 / 1~4 성공으로 바뀝니다. 판정 결과 효과는 그대로이며, AREA 보너스는 더 낮은 수를 적용합니다.',set(){G.fx.mirror=true}},
 {name:'저항하는 균열',draw:true,desc:'균열이 있는 지역 1개를 추첨합니다. 해당 지역에서 균열 소멸을 시도하면 주사위를 두 번 굴려 더 낮은 결과로 판정합니다. 협력 보너스와 AREA 보너스는 주사위를 굴린 뒤 적용합니다.',set(){
  const c=[];G.areas.forEach((a,i)=>{if(a.cracks.length)c.push(i+1)});
  if(!c.length){log('저항하는 균열: 균열이 없어 효과 없음');return}
  const n=c[rnd(c.length)-1];G.fx.resist=n;G.fx.note=`${SIDE(n)}에서 판정 시 주사위 2번, 낮은 값 적용`;log('저항하는 균열: '+G.fx.note)}},
 {name:'잘못된 군중',desc:'모든 지역의 협력 보너스가 본인을 제외하고 지역에 있는 추적자 수에 상관없이 +1로 고정됩니다.',set(){G.fx.crowd=true}},
 {name:'불신의 공기',draw:true,desc:'지역 1개를 추첨합니다. 해당 지역의 협력 보너스가 본인을 제외하고 지역에 함께 있는 추적자 1명당 판정 -1로 바뀝니다.',set(){const n=rnd(7);G.fx.distrust=n;G.fx.note=`${SIDE(n)}: 협력 보너스가 추적자 1명당 -1로 변경`;log('불신의 공기: '+G.fx.note)}},
 {name:'전염되는 광기',desc:'균열 소멸 판정에서 실패할 경우 적용되는 SAN 감소량이 1 증가합니다. 약화된 균열 소멸 판정의 실패 패널티에 SAN 1 감소가 추가됩니다.',set(){G.fx.contagion=true}},
 {name:'공명하는 악몽',desc:'어느 지역에서든 균열 소멸 판정에 실패할 때마다 보드 위의 모든 추적자의 SAN이 1 감소합니다.',set(){G.fx.resonance=true}},
 {name:'동조',draw:true,desc:'추적자 1명을 추첨합니다. 해당 추적자가 SAN을 잃을 때마다 해당 추적자와 같은 지역에 있는 모든 추적자도 SAN이 1 감소합니다.',set(){const q=G.players[rnd(G.players.length)-1];G.fx.sync=q.id;G.fx.note=`대상: ${q.name}`;log('동조: 추첨 대상은 '+q.name)}},
 {name:'불완전한 봉인',desc:'균열을 소멸시킬 때마다(일반 균열은 보통 성공·대성공, 약화된 균열은 성공) 주사위를 한 번 더 굴리며, 1 또는 2가 나오면 다음 번호의 지역에 일반 균열이 1개 발생합니다.',set(){G.fx.seal=true}},
 {name:'빌려온 시간',desc:'라운드가 끝난 후 도시 붕괴도 조정 결과에 2를 추가합니다. 이 카드의 영향으로 도시 붕괴도가 30에 도달하면 즉시 패배합니다.',set(){G.fx.borrow=2}},
 {name:'기록되지 않은 희생',desc:'라운드 종료 시 도시 붕괴도가 상승할 경우, 추적자들이 SAN을 지불해 상승량을 상쇄할 수 있습니다. 추적자 1명당 1 SAN을 지불하며, SAN이 0 이하(이상 상태)인 추적자는 선택할 수 없습니다. 지불하지 않은 상승량은 그대로 적용되고, SAN이 0이 된 추적자는 이상 상태에 빠집니다.',set(){G.fx.sacrifice=true}},
 {name:'잘못된 얼굴',draw:true,desc:'추적자 1명을 추첨합니다. 해당 추적자는 능력을 사용할 수 없습니다.',set(){const q=G.players[rnd(G.players.length)-1];G.fx.noAbil=q.id;G.fx.note=`대상: ${q.name}`;log('잘못된 얼굴: 추첨 대상은 '+q.name+' (능력 사용 불가)')}},
 {name:'정체성 분열',draw:true,desc:'추적자 2명을 추첨합니다. 두 추적자는 능력을 서로 바꿔서 사용해야 합니다.',set(){
  const n=G.players.length,a=rnd(n)-1;let b;do{b=rnd(n)-1}while(b===a);
  const P=G.players[a],Q=G.players[b],ap=ab(P),aq=ab(Q);P.ab=aq;Q.ab=ap;
  G.fx.note=`${P.name} ↔ ${Q.name}`;log(`정체성 분열: ${P.name}과(와) ${Q.name}의 능력 교환`);log(`${P.name}: ${ABN[aq]} 사용`);log(`${Q.name}: ${ABN[ap]} 사용`)}},
 {name:'엇갈린 신호',desc:'다른 추적자의 ACT 수치에 직접 관여하는 모든 추적자 특성·능력·패널티·이상 행동의 효과가 무효화됩니다.',set(){G.fx.lock=true}},
 {name:'뒤바뀐 지도',draw:true,desc:'광장을 제외한 지역 중 2개를 추첨합니다. 두 지역의 위치가 서로 바뀌며, 지역 번호는 그대로 유지된 채 지역 이름·균열·추적자가 함께 이동합니다.',set(){
  const a=rnd(6),b=[1,2,3,4,5,6].filter(x=>x!==a)[rnd(5)-1],na=SIDE(a),nb=SIDE(b);
  swapMap(a,b);G.fx.swapMap=[a,b];G.fx.note=`${na} ${a}번→${b}번, ${nb} ${b}번→${a}번`;log(`뒤바뀐 지도: ${na}(${a}번)과(와) ${nb}(${b}번)의 위치 교환`)}},
 {name:'얼음길',desc:'이동할 때마다 주사위를 굴려 1이 나오면 원래 가려던 지역을 제외한 인접 지역 중 무작위 지역으로 이동합니다. \'능력\'으로 인한 이동에는 적용되지 않습니다.',set(){G.fx.ice=true}},
 {name:'벽난로의 온기',desc:'이번 라운드에서 \'휴식\'과 \'지원\'으로 회복하는 SAN이 1 증가합니다. \'능력\'으로 인한 회복에는 적용되지 않습니다.',set(){G.fx.hearth=true}},
 {name:'환각의 잔영',desc:'균열 소멸 판정을 대성공해도 SAN이 회복되지 않습니다.',set(){G.fx.noGreatHeal=true}}
];
const MODES={
 easy:{name:'이지 모드',tag:'초보자용',desc:'도시는 처음인가요?',start:10,max:20,rounds:'최소 5라운드'},
 normal:{name:'노멀 모드',desc:'도시는 봐주지 않아요',start:15,max:30,rounds:'최소 8라운드'},
 hard:{name:'하드 모드',tag:'숙련자용',desc:'목숨을 걸 준비가 됐나요?',start:15,max:30,rounds:'최소 8라운드'}
};
// 이지 모드에서 제외하는 위기 카드: 규칙 반전·연쇄 처벌·완충 제거 카드
const EASY_OUT=new Set(['혼자서는 안 돼','거울 속의 남자','정체성 분열','뒤바뀐 지도','엇갈린 신호','잘못된 얼굴','빌려온 시간','공명하는 악몽','전염되는 광기','불신의 공기','동조','도시가 숨을 쉰다']);
// 하드 모드 충돌 그룹: 같은 그룹 두 장이 나오면 한 장을 다시 뽑는다
const CARD_GRP={
 '뒤틀린 도로':'이동','끊어진 길':'이동','삼켜진 지역':'이동',
 '기억하는 방':'위치','불시착':'위치','강제 교환':'위치','뒤바뀐 지도':'위치',
 '혼자서는 안 돼':'판정','거울 속의 남자':'판정','저항하는 균열':'판정',
 '잘못된 군중':'협력','불신의 공기':'협력',
 '잘못된 얼굴':'능력','정체성 분열':'능력','엇갈린 신호':'능력',
 '전염되는 광기':'SAN 연쇄','공명하는 악몽':'SAN 연쇄','동조':'SAN 연쇄',
 '도시가 숨을 쉰다':'균열 상태','뒤바뀐 균열':'균열 상태',
 '불안한 밤':'회복','환각의 잔영':'회복',
 '빌려온 시간':'붕괴도','기록되지 않은 희생':'붕괴도','얼음길':'이동','벽난로의 온기':'회복'
};
const grpOf=c=>CARD_GRP[c.name]||null;
const grpClash=(a,b)=>{const g=grpOf(a);return !!g&&g===grpOf(b)};
const WINTER_KEY='sc-winter';
const EVENT_CARDS=new Set(['얼음길','벽난로의 온기']);
function eventActive(){const t=dailyDate();return t>='2027-01-01'&&t<='2027-01-31'}
function eventEnded(){return dailyDate()>'2027-01-31'}
function readWinter(){try{return Object.assign({cards:0,meet:0,judge:0},JSON.parse(localStorage.getItem(WINTER_KEY))||{})}catch(e){return{cards:0,meet:0,judge:0}}}
function bumpWinter(k){if(!eventActive())return;const w=readWinter();w[k]++;try{localStorage.setItem(WINTER_KEY,JSON.stringify(w))}catch(e){}}
function winterMissions(){const w=readWinter();return[
 {id:'winter-cards',name:'도시의 겨울을 견딘 자',desc:"위기 카드 '벽난로의 온기'·'얼음길' 누적 3회 발동하기",v:w.cards,goal:3},
 {id:'winter-meet',name:'파란 균열의 목격자',desc:'특수 균열(🔵) 10회 만나기',v:w.meet,goal:10},
 {id:'winter-judge',name:'파란 균열의 도전자',desc:'특수 균열(🔵) 15회 판정하기',v:w.judge,goal:15}]}
function winterThemeUnlocked(){return winterMissions().every(m=>m.v>=m.goal)}
let MODE='easy';
try{const saved=localStorage.getItem('sc-mode');if(MODES[saved])MODE=saved}catch(e){}
function setMode(m){MODE=m;try{localStorage.setItem('sc-mode',m)}catch(e){}render()}
let START={count:null};
let G=null,SEL=null,cid=0;
function hashSeed(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function seededNext(state){state=(state+0x6D2B79F5)>>>0;let t=state;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return[state,((t^(t>>>14))>>>0)/4294967296]}
function boardRand(){if(G&&G.daily){const r=seededNext(G.rngState);G.rngState=r[0];return r[1]}return Math.random()}
const rnd=n=>1+Math.floor(boardRand()*n);
const diceRnd=n=>1+Math.floor(Math.random()*n);
const A=n=>G.areas[n-1],cur=()=>G.players[Math.min(G.turn,G.players.length-1)],nextNo=n=>n===7?1:n+1;
const adjOf=n=>AREAS[n-1].adj;
const heal=(q,n)=>{q.san=Math.min(q.max,q.san+n)};
function loseS(p,n){
 const b=p.san;p.san=p.abnormal?p.san-n:Math.max(0,p.san-n);
 if(b-p.san>0&&G.fx&&G.fx.sync===p.id&&!G.syncing){
  G.syncing=true;
  const who=G.players.filter(q=>q!==p&&q.loc===p.loc);
  who.forEach(q=>loseS(q,1));
  if(who.length){log(`동조: ${p.name}의 SAN 감소로 ${who.map(q=>q.name).join(', ')} SAN -1`);if(G.nt)G.nt.push(`동조: ${who.map(q=>q.name).join(', ')} SAN -1`)}
  G.syncing=false;
 }
}
const sanH=q=>q.san<=q.max/2?`<span class='low'>${q.san}</span>`:q.san;
function log(t){G.log.unshift(t);if(G.log.length>40)G.log.pop();if(G.col)G.col.push(t)}
function pop(o){G.pop.push(o)}
function applyCard(c){if(c.set)c.set()}
function swapMap(a,b){
 [G.map[a-1],G.map[b-1]]=[G.map[b-1],G.map[a-1]];
 [G.areas[a-1].cracks,G.areas[b-1].cracks]=[G.areas[b-1].cracks,G.areas[a-1].cracks];
 G.players.forEach(q=>{if(q.loc===a)q.loc=b;else if(q.loc===b)q.loc=a});
 {const wa=G.ward[a],wb=G.ward[b];if(wb)G.ward[a]=true;else delete G.ward[a];if(wa)G.ward[b]=true;else delete G.ward[b]}
}
function cardSan(p,n){
 if(p.immune){log(`${p.name}: 원고 파기로 카드 효과를 무시`);return}
 loseS(p,n);log(`${p.name}: SAN -${n} (현재 ${p.san})`);
 if(p.san<=0&&!p.abnormal){p.abnormal=true;if(G.stats)G.stats.abnormal++;log(`${p.name}: 즉시 이상 상태 진입`)}
}
function moveCost(p,n){return Math.max(0,(G.fx.moveCost||1)-(p.k==='killer'&&A(n).cracks.length?1:0))}
function canMove(p,n){
 if(!adjOf(p.loc).includes(n))return false;
 const f=G.fx;
 if(f.sealed===n)return false;
 if(f.cut&&((p.loc===f.cut&&n===7)||(p.loc===7&&n===f.cut)))return false;
 return p.act>=moveCost(p,n);
}
function canJudge(no){return !G.fx.needTwo||G.players.filter(q=>q.loc===no).length>=2}
function dbgHtml(){
 if(typeof location==='undefined'||location.hash!=='#debug')return '';
 return `<select onchange='dbgCard(this.value)'><option value=''>[테스트] 다음 카드 지정</option>${CARDS.map((c,i)=>`<option value='${i}'>${c.name}</option>`).join('')}</select>`;
}
function dbgCard(i){if(i==='')return;const c=CARDS[+i];G.deck=G.deck.filter(x=>x!==c);G.deck.unshift(c);log(`[테스트] 다음 라운드 카드: ${c.name}`);render()}
function crackPop(){
 const E=G.evd;
 pop({k:'ev',note:G.rnote||'',title:`${G.round}라운드 · 사건 단계`,spin:[`개수: ${E.spins.reduce((a,b)=>a+b,0)}개`],
  areas:Object.keys(E.placed).map(Number).sort((a,b)=>a-b).map(n=>`${SIDE(n)}: ${E.placed[n]}`),
  rest:(E.blue?[`${SIDE(E.blue)}에 특수 균열 등장`]:[]).concat(Object.keys(E.rest).map(Number).sort((a,b)=>a-b).map(n=>`${SIDE(n)}: 약화된 균열 회복 ${E.rest[n]}`).concat(Object.keys(E.wd||{}).map(Number).sort((a,b)=>a-b).map(n=>`${SIDE(n)}: 균열 발생 무효화 ${E.wd[n]}`))),
  lost:E.lost});
 G.evd=null;
}
function cardPop(items) {
  pop({
    k:'card',
    title:`${G.round}라운드 · 사건 단계`,
    items
  });
}
function colPop(secs){pop({k:'col',title:`${G.round}라운드 · 붕괴 단계`,gauge:G.collapse,secs})}
const surgeonAt=n=>G.players.some(q=>q.k==='surgeon'&&q.loc===n);
const canSR=n=>!A(n).cracks.length||surgeonAt(n);

function startGame(picks,mode,daily){
 const players=picks.map((k,i)=>{const c=CH.find(x=>x.k===k);
  return {id:i,k,name:c.name,sh:c.sh,max:c.san,san:c.san,act0:c.act,act:c.act,area:c.area,loc:c.area||7,last:c.area||7,stay:0,abnormal:false,mod:0,used:false,arm:false,armD:false,spot:0,spotBy:null,supplied:false}});
 let rngState=daily?hashSeed('sc-daily-'+daily):0;
 G={players,areas:AREAS.map(()=>({cracks:[]})),mode:mode||'normal',daily:daily||null,rngState,maxCollapse:MODES[mode||'normal'].max,collapse:MODES[mode||'normal'].start,round:0,turn:0,card:null,choice:null,pop:[],col:null,fx:{},stats:{judge:0,success:0,great:0,removed:{},abnormal:0,peak:MODES[mode||'normal'].start,ability:0,rest:0,support:0,cardsSeen:[]},map:[1,2,3,4,5,6,7],ward:{},judged:new Set(),log:[],over:null,extra:0,
  deck: (() => {
  const deck = CARDS.filter(c=>(mode!=='easy'||!EASY_OUT.has(c.name))&&(!EVENT_CARDS.has(c.name)||(eventActive()&&!daily)));

  for (let i = deck.length - 1; i > 0; i--) {
    let rv;
    if(daily){const r=seededNext(rngState);rngState=r[0];rv=r[1]}else rv=Math.random();
    const j = Math.floor(rv * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  return deck;
})()};
 G.rngState=rngState;
 startRound();
}
function addCrack(no){
 const cand=[...new Set([no,nextNo(no),...adjOf(no).slice().sort((a,b)=>a-b)])];
 for(const c of cand){
  if(G.ward&&G.ward[c]){delete G.ward[c];if(G.evd)G.evd.wd[c]=(G.evd.wd[c]||0)+1;log(`${SIDE(c)}: 균열 발생이 무효화됨 (지키고 싶은 마음)`);return}
  const a=A(c),w=a.cracks.find(x=>x.weak);
  if(w){w.weak=false;if(G.evd)G.evd.rest[c]=(G.evd.rest[c]||0)+1;log(`${SIDE(c)}: 약화된 균열이 일반 균열로 회복`);return}
  if(a.cracks.length<3){a.cracks.push({id:++cid,weak:false});if(G.evd)G.evd.placed[c]=(G.evd.placed[c]||0)+1;log(`${SIDE(c)}에 균열 발생`+(c!==no?` (${SIDE(no)}에서 분산)`:''));sfx('crack');return}
 }
 G.collapse+=.5;if(G.evd)G.evd.lost++;log(`${SIDE(no)}: 분산할 곳이 없어 균열 소멸, 붕괴도 +0.5`);
}
function startRound(){
 G.round++;G.turn=0;G.rnote='';
 if(G.fx&&G.fx.swapMap){const sw=G.fx.swapMap;swapMap(sw[0],sw[1]);G.rnote=`뒤바뀐 지도: ${SIDE(sw[0])}, ${SIDE(sw[1])}의 위치가 원래대로 돌아왔습니다`;log(G.rnote)}
 G.fx={};G.players.forEach(p=>{p.act=p.act0;p.ab=null});
  const np = G.players.length;

  const spins = {
    2: 1,
    3: 2,
    4: 3,
    5: 3,
    6: 6
  }[np] || 1;
 log(`── ${G.round}라운드 시작 ──`);
 G.col=null;
 G.evd={spins:[],placed:{},rest:{},wd:{},lost:0};
 
  for (let s = 0; s < spins; s++) {
    const r = boardRand() * 100;
    let k;

    if (np === 3) {
    // 3인: 1개 60%, 2개 40%
      k = r < 60 ? 1 : 2;
    } else if (np === 5) {
    // 5인: 1개 17%, 2개 50%, 3개 33%
      if (r < 17) {
        k = 1;
      } else if (r < 67) {
        k = 2;
      } else {
        k = 3;
      }
    } else {
    // 2인, 4인, 6인: 1개 50%, 2개 50%
      k = r < 50 ? 1 : 2;
    }

  G.evd.spins.push(k);
  log(`개수: ${k}개`);

  for (let i = 0; i < k; i++) {
    addCrack(rnd(7));
  }
}
 if(!G.daily&&eventActive()&&Math.random()<0.3){
  let mn=99;G.areas.forEach(a=>{mn=Math.min(mn,a.cracks.length)});
  const cand=[];G.areas.forEach((a,i)=>{if(a.cracks.length===mn&&a.cracks.length<3)cand.push(i+1)});
  if(cand.length){const n=cand[Math.floor(Math.random()*cand.length)];A(n).cracks.push({id:++cid,weak:false,blue:true,tried:[]});if(G.evd)G.evd.blue=n;bumpWinter('meet');log(`🔵 특수 균열이 ${SIDE(n)}에 등장`)}
 }
 crackPop();
 const hard=G.mode==='hard',need=hard?2:1;
 if(G.players.some(p=>p.k==='writer')&&G.deck.length>=2){
  // 작가 플롯 비틀기: 2장 중 1장 고르기를 need번 진행한다 (하드 모드는 두 번)
  G.choice={need,kept:[],cards:[]};G.card=null;G.cards=[];
  openChoice();return;
 }
 const drawn=[];
 while(drawn.length<need){
  const idx=G.deck.findIndex(c=>!drawn.some(d=>grpClash(d,c)));
  const c=G.deck.splice(idx<0?0:idx,1)[0];
  if(idx>0)log(`하드 모드: 충돌 그룹이라 ${G.deck.slice(0,idx).map(x=>x.name).join(', ')} 카드를 건너뜀`);
  drawn.push(c);
 }
 applyCards(drawn);
 finishStart();
 return;
}
function applyCards(cards){sfx('card');
 
 G.cards=cards;G.card=cards[0]||null;
 const notes=[],items=[];
 cards.forEach(c=>{
  const prev=G.fx.note;G.col=[];
  applyCard(c);
  if(G.fx.note&&G.fx.note!==prev)notes.push(G.fx.note);
  if(G.stats&&!G.stats.cardsSeen.includes(c.name))G.stats.cardsSeen.push(c.name);if(EVENT_CARDS.has(c.name))bumpWinter('cards');
  items.push({card:c,lines:c.draw?(G.col||[]):[]});
  log(`위기 카드: ${c.name}${cards.length>1?' 발동':''}`);
  G.deck.push(c);
 });
 G.col=null;
 G.fx.note=notes.join(' · ')||undefined;
 cardPop(items);
}
function finishStart(){checkEnd();if(!G.over)startTurn()}
function openChoice(){
 const ch=G.choice;ch.cards=[];
 while(ch.cards.length<2&&G.deck.length){
  const idx=G.deck.findIndex(c=>!ch.kept.some(d=>grpClash(d,c))&&!ch.cards.includes(c));
  if(idx<0)break;
  if(idx>0)log(`플롯 비틀기: 충돌 그룹이라 ${G.deck.slice(0,idx).map(x=>x.name).join(', ')} 카드를 건너뜀`);
  ch.cards.push(G.deck.splice(idx,1)[0]);
 }
}
function pickCard(i) {
 const ch=G.choice,keep=ch.cards[i];
 ch.cards.forEach((x,j)=>{if(j!==i){G.deck.push(x);log(`플롯 비틀기: ${x.name} 카드는 덱 맨 아래로`)}});
 ch.kept.push(keep);
 if(ch.kept.length<ch.need){openChoice();render();return}
 const cards=ch.kept;G.choice=null;
 applyCards(cards);
 finishStart();
 render();
}

function startTurn(){
 const p=cur();
 p.act=Math.max(0,p.act0+(G.fx.lock?0:p.mod)-(G.fx.actMinus||0));p.mod=0;p.used=false;p.arm=false;p.armD=false;p.armP=false;p.armT=false;p.armM=false;p.immune=false;G.judged=new Set();
 G.players.forEach(q=>{if(q.spotBy===p.id){q.spot=0;q.spotBy=null}});
 if(p.abnormal){abnormal(p);endTurn();return}
 if(p.act<=0){log(`${p.name}: ACT가 0이라 턴을 넘긴다`);endTurn()}
}
function endTurn(){
 const p=cur();
 if(p.k==='actress'&&G.players.filter(q=>q.loc===p.loc).length===1){loseS(p,1);log('백스테이지: 영화배우 SAN -1')}
 p.arm=false;p.armD=false;p.armP=false;p.armT=false;p.armM=false;G.moveMode=false;G.turn++;
 if(G.turn>=G.players.length)collapsePhase();else startTurn();
}
function collapsePhase(){
 G.col=null;
 G.areas.forEach(a=>{a.cracks=a.cracks.filter(c=>!c.blue)});
 const total=G.areas.reduce((s,a)=>s+a.cracks.length,0);
 const d=total===0?-2:total===1?-1:total===2?0:total===3?1:2,ex=G.extra,bw=G.fx.borrow||0;
 G.extra=0;G.cp={total,d,ex,bw};
 const delta=d+ex+bw,el=G.players.filter(q=>!q.abnormal&&q.san>0);
 if(G.fx.sacrifice&&delta>0&&el.length){G.sac={delta,sel:[]};log(`기록되지 않은 희생: 붕괴도 +${delta} 상승 예정, 지불할 추적자 선택 대기`);return}
 collapseApply([]);
}
function toggleSac(i){
 const q=G.players[i],sel=G.sac.sel,k=sel.indexOf(i);
 if(q.abnormal||q.san<=0)return;
 if(k>=0)sel.splice(k,1);else if(sel.length<G.sac.delta)sel.push(i);
 render();
}
function confirmSac(){const sel=G.sac.sel.slice();G.sac=null;collapseApply(sel);render()}
function sacHtml(){
 const S=G.sac;
 return `<div class="over"><div class="card"><h3>${G.round}라운드 · 붕괴 단계</h3><p><b>기록되지 않은 희생</b></p><p class="muted">도시 붕괴도가 ${S.delta} 상승할 예정입니다.<br>SAN 1을 지불해 상승량을 1씩 줄일 추적자를 선택하세요. (최대 ${S.delta}명)</p><div class="row" style="justify-content:center">${G.players.map(q=>{const ok=!q.abnormal&&q.san>0,on=S.sel.includes(q.id);return `<button ${ok&&(on||S.sel.length<S.delta)?'':'disabled'} class="${on?'pri':''}" onclick="toggleSac(${q.id})">${q.name} (SAN ${sanH(q)}/${q.max})${ok?'':' · 선택 불가'}</button>`}).join('')}</div><p>붕괴도 상승량: ${S.delta} → <b>${S.delta-S.sel.length}</b></p><button class="pri" onclick="confirmSac()">확인</button></div></div>`;
}
function collapseApply(payIds){
 const {total,d,ex,bw}=G.cp,S1=[],S2=[],S3=[];
 const payers=payIds.map(i=>G.players[i]);
 payers.forEach(q=>loseS(q,1));
 G.collapse=Math.max(0,G.collapse+d+ex+bw-payers.length);
 let t=`균열 ${total}개 → 붕괴도 ${d>0?'+':''}${d}`;
 if(ex)t+=`, 원고 파기 +${ex}`;
 if(bw)t+=`, 빌려온 시간 +${bw}`;
 if(payers.length)t+=`, 기록되지 않은 희생 -${payers.length} (${payers.map(q=>q.name).join(', ')} SAN -1)`;
 S1.push(`${t} (현재 ${G.collapse})`);
 log(`붕괴 단계: ${S1[0]}`);
 G.players.forEach(p=>{if(p.loc===p.last)p.stay++;else{p.stay=1;p.last=p.loc}});
 if(G.collapse<=0){G.over='win';colPop([['도시 붕괴도 조정',S1]]);return}
 if(G.collapse>=G.maxCollapse){G.over='lose';colPop([['도시 붕괴도 조정',S1]]);return}
 const src=[];G.areas.forEach((a,i)=>{if(a.cracks.length&&!a.cracks.some(c=>c.weak))src.push(i+1)});
 const got=new Set();
 src.forEach(no=>{
  const t=nextNo(no),nm=`${SIDE(no)} → ${SIDE(t)}`;
  if(got.has(t)){S2.push(`${nm}: 이미 확산을 받아 확산 없음`);return}
  if(G.ward[t]){delete G.ward[t];got.add(t);S2.push(`${nm}: 무효화로 확산 없음 (지키고 싶은 마음)`);return}
  const a=A(t),w=a.cracks.find(x=>x.weak);
  if(w){w.weak=false;got.add(t);S2.push(`${nm}: 약화된 균열이 일반 균열로 회복`)}
  else if(a.cracks.length<3){a.cracks.push({id:++cid,weak:false});got.add(t);S2.push(`${nm}: 균열 추가`)}
  else S2.push(`${nm}: 균열이 가득 차 확산 없음`);
 });
 if(!src.length)S2.push('확산할 균열 없음');
 S2.forEach(t=>log('균열 확산: '+t));
 G.players.forEach(p=>{if(p.k==='stranger'&&p.abnormal&&G.players.some(q=>q!==p&&q.loc===p.loc)){heal(p,1);log(`${p.name}: 귀환 — 같은 지역에 추적자가 있어 SAN +1`)}});
 G.players.forEach(p=>{const was=p.abnormal;p.abnormal=p.san<=0;if(p.abnormal&&!was&&G.stats)G.stats.abnormal++;const r=p.abnormal?(was?'이상 상태 유지':'이상 상태 진입'):(was?'이상 상태 해제':'정상');S3.push(`${p.name}: SAN ${sanH(p)} → ${r}`);log(`${p.name}: SAN ${p.san} → ${r}`)});
 colPop([['도시 붕괴도 조정',S1],['균열 확산',S2],['이상 상태 점검',S3]]);
 checkEnd();if(!G.over)startRound();
}
function checkEnd(){
 if(G.collapse>=G.maxCollapse)G.over='lose';
 else if(G.collapse<=0)G.over='win';
 else if(G.players.every(p=>p.abnormal))G.over='lose';
}
function after(){if(!G.over&&cur().act<=0)endTurn();render()}

function abnormal(p){
 const here=G.players.filter(q=>q.loc===p.loc),pre=`⚠ ${p.name} 이상 행동 `;
 if(p.k==='surgeon'){const t=here.slice().sort((a,b)=>a.san-b.san)[0];heal(t,2);aMod(t,-2);log(`${pre}사명감: ${t.name} SAN +2, ${G.fx.lock?'다음 턴 ACT -2는 엇갈린 신호로 무효':'다음 턴 ACT -2'}`)}
 else if(p.k==='actress'){const t=here.find(q=>q!==p);if(!t)log(`${pre}스크린 속의 나: 대상 없음`);else{const ad=adjOf(p.loc),n=ad[rnd(ad.length)-1];t.loc=n;aMod(t,-1);log(`${pre}스크린 속의 나: ${t.name} → ${SIDE(n)}${G.fx.lock?' (ACT -1은 엇갈린 신호로 무효)':', ACT -1'}`)}}
 else if(p.k==='killer'){
  let best=0,tgt=0;G.areas.forEach((a,i)=>{if(a.cracks.length>best){best=a.cracks.length;tgt=i+1}});
  if(!tgt)log(`${pre}충동: 균열이 없어 아무 일도 없다`);
  else{p.loc=tgt;A(tgt).cracks.shift();loseS(p,1);log(`${pre}충동: ${SIDE(tgt)} 이동, 균열 즉시 제거, SAN -1`)}}
 else if(p.k==='investor'){G.players.forEach(q=>{if(q===p)return;if(q.loc===p.loc)aMod(q,-2);else if(adjOf(p.loc).includes(q.loc))aMod(q,-1)});log(`${pre}추심: ${G.fx.lock?'엇갈린 신호로 ACT 변화 무효':'같은 지역 ACT -2, 인접 지역 ACT -1'}`)}
 else if(p.k==='pilot'){
  const d=diceRnd(6),c=[p.loc+d,p.loc-d].filter(n=>n>=1&&n<=7);
  if(!c.length){log(`${pre}망상 비행: 주사위 ${d}, 이동할 곳이 없다`);return}
  p.loc=c[rnd(c.length)-1];log(`${pre}망상 비행: 주사위 ${d} → ${SIDE(p.loc)}`);
  const cr=A(p.loc).cracks[0];
  if(cr)judgeCore(p,p.loc,cr.id,0,true);else{loseS(p,1);log('균열이 없어 SAN -1')}}
 else if(p.k==='writer'){p.loc=slotOf(4);p.immune=true;G.extra++;log(`${pre}원고 파기: 도서관으로 이동, 라운드 종료 시 붕괴도 +1`)}
 else if(p.k==='detective'){
  const c=[];G.areas.forEach((a,i)=>{if(a.cracks.length)c.push(i+1)});
  if(!c.length){log(`${pre}전장의 환영: 균열이 없어 아무 일도 없다`);return}
  const n=c[rnd(c.length)-1];p.loc=n;log(`${pre}전장의 환영: ${SIDE(n)} 이동 후 탐정의 직감 판정`);
  p.armT=true;judgeCore(p,n,A(n).cracks[0].id,0,true);p.armT=false}
 else if(p.k==='stranger'){
  let best=0,c=[];G.areas.forEach((a,i)=>{const k=a.cracks.length;if(k>best){best=k;c=[i+1]}else if(k===best&&k>0)c.push(i+1)});
  if(!c.length){log(`${pre}귀환: 균열이 없어 이동하지 못한다`);return}
  const n=c[rnd(c.length)-1];p.loc=n;loseS(p,2);log(`${pre}귀환: ${SIDE(n)} 이동, SAN -2`)}
}

function judgeCore(p, no, id, cost, free, onComplete) {
  const a = A(no);
  const c = a.cracks.find(x => x.id === id);

  if (!c || G.judged.has(id) || (!free && p.act < cost)) {
    return false;
  }

  if (!canJudge(no)) {
    if (free) {
      log('혼자서는 안 돼: 지역에 추적자가 2명 미만이라 판정을 시도하지 못했다');
    }
    return false;
  }

  const f = G.fx;
  const cnt = no === p.loc
    ? G.players.filter(q => q !== p && q.loc === p.loc && q.k !== 'detective' && q.k !== 'stranger').length
    : 0;

  const coop = p.k === 'detective' || p.k === 'stranger' || f.mirror
    ? 0
    : f.crowd
      ? (cnt > 0 ? 1 : 0)
      : (f.distrust === no ? -cnt : cnt);

  const pen = p.k === 'pilot' && p.stay >= 2 && p.loc === p.last ? 1 : 0;
  const bonus = coop + p.spot - pen;
  const wasWeak = c.weak;
  const mirror = !!f.mirror;
  const notes = [];

  const fails = r => c.weak
    ? (mirror ? r >= 5 : r <= 2)
    : (mirror ? r >= 4 : r <= 3);

  const rollGroups = [];
  const roll = () => {
    if (f.resist === no) {
      const a1 = diceRnd(6);
      const a2 = diceRnd(6);
      notes.push(`저항하는 균열: 주사위 ${a1}, ${a2} 중 낮은 값 적용`);
      rollGroups.push({seq:true, hidden:rollGroups.length>0, dice:[{v:a1, pick:a1<=a2}, {v:a2, pick:a2<a1}]});
      return Math.min(a1, a2);
    }
    const v = diceRnd(6);
    rollGroups.push({seq:false, hidden:rollGroups.length>0, dice:[{v, pick:true}]});
    return v;
  };

  if (mirror) {
    notes.push('거울 속의 남자: 판정 범위 반전, 협력 보너스 미적용');
  }

  if (f.crowd) {
    notes.push('잘못된 군중: 같은 지역에 다른 추적자가 있으면 협력 보너스 +1 고정');
  }

  if (f.distrust === no) {
    notes.push('불신의 공기: 같은 지역 추적자 1명당 판정 -1');
  }

  const det = !!p.armT;
  const mem = !!p.armM;
  const spotV = p.spot;

  let rr = null;
  let mir = false;
  let raw, r, txt, fail, great, dice = null;

  // 1단계: 주사위를 굴리고 결과만 계산한다.
  // 이 단계에서는 SAN이나 균열 상태를 변경하지 않는다.
  if (det) {
    let d1, d2;
    if (f.resist === no) {
      // 직감+저항: 주사위 2개 합계를 두 번 굴려 더 낮은 합계 적용
      const pair = () => [diceRnd(6), diceRnd(6)];
      const pa = pair(), pb = pair();
      const sa = pa[0]+pa[1], sb = pb[0]+pb[1];
      const pickA = sa <= sb;
      rollGroups.push(
        {seq:false, hidden:false, dice:pa.map(v=>({v, pick:pickA}))},
        {seq:false, hidden:true, dice:pb.map(v=>({v, pick:!pickA}))}
      );
      notes.push(`저항하는 균열: 합계 ${sa}, ${sb} 중 낮은 합계 적용`);
      [d1, d2] = pickA ? pa : pb;
    } else {
      d1 = diceRnd(6); d2 = diceRnd(6);
      rollGroups.push({seq:false, hidden:false, dice:[{v:d1, pick:true}, {v:d2, pick:true}]});
    }
    const sum = d1 + d2 + bonus;
    const eff = mirror ? 14 - sum : sum;

    dice = [d1, d2];
    raw = d1;
    r = sum;

    txt = `🎲 ${d1}+${d2}${bonus ? (bonus > 0 ? ' +' : ' ') + bonus : ''}`;

    fail = eff <= 6;
    great = eff >= 10;

    notes.push(
      '탐정의 직감: 주사위 2개 합계로 판정 (10 이상 대성공 / 7~9 성공 / 6 이하 실패)'
    );
  } else {
    raw = roll();
    r = Math.max(1, Math.min(6, raw + bonus));

    txt = `🎲 ${raw}${bonus ? (bonus > 0 ? ' +' : ' ') + bonus : ''}`;

    // 이방인의 능력 '금기된 기억': 실패하면 한 번 다시 굴려 더 좋은 쪽을 적용 (AREA 재굴림보다 먼저)
    if (mem && fails(r)) {
      const ra = roll();
      const r3 = Math.max(1, Math.min(6, ra + bonus));

      r = mirror ? Math.min(r, r3) : Math.max(r, r3);
      txt += ` / 금기된 기억 재굴림 ${r3}`;
      notes.push(`금기된 기억: 실패해 한 번 더 굴려 ${mirror ? '낮은' : '높은'} 쪽 적용`);
    }

    if (fails(r) && p.area === idOf(p.loc)) {
      const rr0 = roll();
      const r2 = Math.max(1, Math.min(6, rr0 + bonus));

      rr = rr0;
      mir = mirror;
      r = mir ? Math.min(r, r2) : Math.max(r, r2);

      txt += ` / AREA 재굴림 ${r2}`;
    }

    fail = fails(r);
    great = !c.weak && (mirror ? r <= 1 : r >= 6);
  }

  // 팝업에 표시할 예상 결과
  let previewLoss = fail
    ? (
        (det ? 2 : (wasWeak ? 0 : 1))
        - (p.arm ? (det ? 2 : (wasWeak ? 0 : 1)) : 0)
        + (f.contagion ? 1 : 0)
      )
    : 0;

  if (p.k === 'stranger' && previewLoss > 0) previewLoss -= 1;

  const previewRes = fail
    ? (
        (wasWeak ? '실패: 약화된 균열 유지' : '실패: 균열 약화')
        + (previewLoss > 0 ? `, SAN -${previewLoss}` : '')
        + (f.resonance ? ' · 모든 추적자 SAN -1' : '')
        + (p.arm ? ', 데우스 엑스 마키나 발동' : '')
      )
    : great
      ? (
          f.noGreatHeal
            ? '대성공: 균열 소멸 (SAN 회복 무시)'
            : wasWeak
              ? '대성공: 균열 소멸'
              : '대성공: 균열 소멸, SAN +1'
        )
      : '성공: 균열 소멸';

  const result = {
    k: 'dice',
    who: p.name,
    where: SIDE(no),
    wasWeak,
    raw,
    rr,
    mir,
    coop,
    spot: spotV,
    pen,
    r,
    res: previewRes, fail, great,
    notes,
    dice,
    cap: !det && (
      raw + bonus > 6 ||
      (rr !== null && rr + bonus > 6)
    ),
    low: !det && (
      raw + bonus < 1 ||
      (rr !== null && rr + bonus < 1)
    ),
    done: false,
    rollGroups,
    seal: null,
    sealDone: false
  };

  // 2단계: 팝업에서 확인 버튼을 눌렀을 때만 실제 효과를 적용한다.
  result.onConfirm = () => {
    if(G.stats){G.stats.judge++;if(!fail){G.stats.success++;G.stats.removed[p.id]=(G.stats.removed[p.id]||0)+1;if(great)G.stats.great++}}
    if (!free) {
      p.act -= cost;
    }

    G.judged.add(id);

    if (det) {
      p.armT = false;
    }

    if (mem) {
      p.armM = false;
    }

    let res;

    if (fail) {
      let loss = det ? 2 : (c.weak ? 0 : 1);

      res = c.weak
        ? '실패: 약화된 균열 유지'
        : '실패: 균열 약화';

      c.weak = true;

      // 데우스 엑스 마키나
      const deus = p.arm;

      if (deus) {
        p.arm = false;
        loss = 0;
      }

      // 전염되는 광기
      if (f.contagion) {
        loss += 1;
        notes.push('전염되는 광기: SAN 감소량 +1');
      }

      // 이방인의 특성 '지키고 싶은 마음': 판정 실패로 감소하는 SAN이 1 줄어든다(최소 0)
      if (p.k === 'stranger' && loss > 0) {
        loss -= 1;
        notes.push('지키고 싶은 마음: SAN 감소 -1');
      }

      G.nt = notes;

      if (loss > 0) {
        loseS(p, loss);
        res += `, SAN -${loss}`;
      }

      // 공명하는 악몽
      if (f.resonance) {
        G.players.forEach(q => loseS(q, 1));

        notes.push('공명하는 악몽: 모든 추적자 SAN -1');
        res += ' · 모든 추적자 SAN -1';
      }

      G.nt = null;

      if (deus) {
        p.loc = nextNo(p.loc);
        res += `, 데우스 엑스 마키나로 SAN 감소 무효 → ${SIDE(p.loc)} 이동`;
      }
    } else {
      // 성공: 균열 제거
      a.cracks = a.cracks.filter(x => x !== c);sfx('seal');

      // 이방인의 특성 '지키고 싶은 마음': 혼자 있는 지역에서 성공하면 그 지역의 균열 발생/확산 1회 무효화
      // (동시에 보드에 1개까지만 유지됩니다)
      if (
        p.k === 'stranger' &&
        no === p.loc &&
        G.players.filter(q => q.loc === no).length === 1 &&
        !G.ward[no] &&
        Object.keys(G.ward).length < 1
      ) {
        G.ward[no] = true;
        notes.push(`지키고 싶은 마음: ${SIDE(no)}의 다음 균열 발생/확산 1회 무효화 준비`);
        log(`${p.name}: ${SIDE(no)}에 균열 발생 1회 무효화 효과 부여`);
      }

      if (great) {
        if (f.noGreatHeal) {
          res = '대성공: 균열 소멸 (환각의 잔영: SAN 회복 무시)';
        } else if (wasWeak) {
          res = '대성공: 균열 소멸';
        } else {
          heal(p, 1);
          res = '대성공: 균열 소멸, SAN +1';
        }
      } else {
        res = '성공: 균열 소멸';
      }

      // 탐정의 직감: 대성공 시 추가 균열 선택
      if (det && great) {
        const seen = new Set();
        const opts = [];

        G.areas.forEach((ar, i) => {
          ar.cracks.filter(x=>!x.blue).forEach(x => {
            const k = (i + 1) + ':' + x.weak;

            if (!seen.has(k)) {
              seen.add(k);
              opts.push({
                no: i + 1,
                id: x.id,
                weak: x.weak
              });
            }
          });
        });

        if (!opts.length) {
          notes.push('탐정의 직감 대성공: 함께 소멸시킬 균열이 없음');
        } else if (free) {
          const o = opts[rnd(opts.length) - 1];

          removeCrackById(o.no, o.id);sfx('seal');

          const t =
            `탐정의 직감 대성공: ${SIDE(o.no)}의 ` +
            `${o.weak ? '약화된' : '일반'} 균열도 함께 소멸`;

          notes.push(t);
          res += ' · ' + t;
        } else {
          G.det = {
            who: p.id,
            opts
          };

          notes.push('탐정의 직감 대성공: 함께 소멸시킬 균열을 선택');
        }
      }

      // 불완전한 봉인: 확인 후 별도 주사위 팝업으로 굴린다
      if (f.seal) {
        const sd = diceRnd(6), to = nextNo(no);
        const sp = {k:'dice',sealPop:true,who:p.name,where:SIDE(no),wasWeak:false,raw:sd,rr:null,mir:false,coop:0,spot:0,pen:0,r:sd,
          res:sd<=2?`${SIDE(to)}에 균열 발생`:'변화 없음',notes:['불완전한 봉인 · 추가 주사위'],dice:null,cap:false,low:false,done:false,
          rollGroups:[{seq:false,hidden:false,dice:[{v:sd,pick:true}]}],seal:null,sealDone:false};
        sp.onConfirm=()=>{let t=`불완전한 봉인: 추가 주사위 ${sd}`;if(sd<=2){addCrack(to);t+=` → ${SIDE(to)}에 균열 발생`}else t+=' → 변화 없음';log(t);after()};
        pop(sp);
      }
    }

    // 배우의 스포트라이트
    if (p.spot && p.k !== 'actress' && !fail) {
      G.players
        .filter(q => q.k === 'actress')
        .forEach(q => heal(q, great ? 2 : 1));
    }

    p.spot = 0;
    p.spotBy = null;

    // 투자자의 보급 효과
    if (p.supplied) {
      const inv = G.players.find(q => q.k === 'investor');

      if (inv && !f.lock) {
        if (great) inv.mod += 1;
        if (fail) inv.mod -= 1;
      }

      p.supplied = false;
    }

    result.res = res;

    log(`${p.name} 판정 ${txt} = ${r} · ${res}`);

    // 모든 판정 효과를 적용한 다음에만 다음 단계로 진행한다.
    if (onComplete) {
      onComplete();
    }
  };

  // 주사위 팝업을 먼저 표시한다.
  pop(result);

  return true;
}
const remoteCost=(p,n)=>adjOf(p.loc).includes(n)?1:2;
function doJudge(no, id) {
  const p = cur();
  const remote = no !== p.loc;

  if (remote && !rem(p)) {
    return;
  }

  judgeCore(
    p,
    no,
    id,
    remote ? remoteCost(p, no) : 1,
    false,
    () => {
      if (remote) {
        p.armP = false;
      }

      // 탐정의 직감 대성공으로 추가 선택이 필요한 경우
      // 턴을 종료하지 않고 선택 화면을 표시한다.
      if (G.det) {
        render();
        return;
      }

      after();
    }
  );

  render();
}
function doBlue(id){
 const p=cur(),c=A(p.loc).cracks.find(x=>x.id===id);
 if(!c||!c.blue||p.act<1||c.tried.includes(p.id))return;
 const d=diceRnd(6),ok=d>=5;
 const result={k:'dice',blue:true,who:p.name,where:SIDE(p.loc),wasWeak:false,raw:d,rr:null,mir:false,coop:0,spot:0,pen:0,r:d,
  res:ok?'성공: SAN +2':'실패: SAN -1',fail:!ok,great:false,fail:!ok,great:false,notes:['특수 균열: AREA·협력 보너스 미적용'],dice:null,cap:false,low:false,done:false,
  rollGroups:[{seq:false,hidden:false,dice:[{v:d,pick:true}]}],seal:null,sealDone:false};
 result.onConfirm=()=>{
  p.act-=1;c.tried.push(p.id);bumpWinter('judge');
  if(ok){heal(p,2);if(G.stats)G.stats.blue=(G.stats.blue||0)+1;log(`${p.name} 🔵 특수 균열 판정 ${d}: 성공, SAN +2`)}
  else{loseS(p,1);log(`${p.name} 🔵 특수 균열 판정 ${d}: 실패, SAN -1`)}
  after();
 };
 pop(result);render();
}
function removeCrackById(no,id){A(no).cracks=A(no).cracks.filter(x=>x.id!==id)}
function pickDet(i){
 const o=G.det.opts[i];G.det=null;removeCrackById(o.no,o.id);sfx('seal');
 const t=`${SIDE(o.no)}의 ${o.weak?'약화된':'일반'} 균열도 함께 소멸`;log('탐정의 직감: '+t);pop({k:'msg',title:'탐정의 직감 · 대성공',lines:[t]});after();
}
function detHtml(){
 return `<div class="over"><div class="card"><h3>탐정의 직감 · 대성공</h3><p class="muted">해당 균열과 함께 소멸시킬 균열을 선택하세요.</p><div class="row" style="justify-content:center">${G.det.opts.map((o,i)=>`<button onclick="pickDet(${i})">${EMO(o.no)} ${SIDE(o.no)} · ${o.weak?'🟡 약화':'🔴 일반'}</button>`).join('')}</div></div></div>`;
}
function doInstant(id){
 const p=cur(),a=A(p.loc);
 if(!p.armD||p.act<2||!a.cracks.some(c=>c.id===id))return;
 p.act-=2;p.armD=false;a.cracks=a.cracks.filter(c=>c.id!==id);sfx('seal');if(G.stats)G.stats.removed[p.id]=(G.stats.removed[p.id]||0)+1;if(p.k==='killer')loseS(p,1);log(p.k==='killer'?'킬러: 즉시 제거 (SAN -1)':`${p.name}: 즉시 제거`);after();
}
function toggleMove(){G.moveMode=!G.moveMode;render()}
function doMove(n){
 const p=cur(),cost=moveCost(p,n);
 if(!G.moveMode||!canMove(p,n))return;
 G.moveMode=false;p.act-=cost;
 if(G.fx.ice){
  const d=diceRnd(6),slip=d===1;
  const dest=slip?adjOf(n)[Math.floor(Math.random()*adjOf(n).length)]:n;
  const ip={k:'dice',icePop:true,who:p.name,where:SIDE(n),wasWeak:false,raw:d,rr:null,mir:false,coop:0,spot:0,pen:0,r:d,
   res:slip?`미끄러졌다! ${SIDE(dest)}(으)로 이동`:`${SIDE(n)}(으)로 이동`,fail:slip,great:false,notes:[`얼음길: ${SIDE(p.loc)} → ${SIDE(n)} 이동 중`],dice:null,cap:false,low:false,done:false,
   rollGroups:[{seq:false,hidden:false,dice:[{v:d,pick:true}]}],seal:null,sealDone:false};
  ip.onConfirm=()=>{p.loc=dest;log(slip?`얼음길: ${p.name}이(가) 미끄러져 ${SIDE(dest)}(으)로 이동`:`${p.name} → ${SIDE(n)} 이동`);after()};
  pop(ip);render();return;
 }
 p.loc=n;log(`${p.name} → ${SIDE(n)} 이동`);after();
}
function costSup(p,q){let c=1;if(rem(p)&&q.loc!==p.loc)c=remoteCost(p,q.loc);if(p.k==='writer'||q.k==='writer')c++;return c}
function doSup(i){
 const p=cur(),q=G.players[i];
 if(p.k==='stranger'||(q.k==='stranger'&&q.abnormal)||G.fx.noSupport||q.san>=q.max||q===p||!canSR(q.loc)||(q.loc!==p.loc&&!rem(p)))return;
 const c=costSup(p,q);if(p.act<c)return;
 p.act-=c;if(G.stats)G.stats.support++;heal(q,G.fx.hearth?2:1);if(q.loc!==p.loc)p.armP=false;log(`${p.name}이(가) ${q.name} 지원 (SAN +${G.fx.hearth?2:1})`);after();
}
function doRest(){const p=cur();if(p.k==='surgeon'||!canSR(p.loc)||p.san>=p.max||G.fx.noRestHeal)return;if(G.stats)G.stats.rest++;heal(p,G.fx.hearth?2:1);log(`${p.name} 휴식 (SAN +${G.fx.hearth?2:1})`);endTurn();render()}
function doEnd(){log(`${cur().name} 턴 종료`);endTurn();render()}
function doAbility(i){
 const p=cur(),a=ab(p);if(p.used||!canAbil(p))return;
 if(a==='surgeon'){if(G.players[i].san>=G.players[i].max)return;heal(G.players[i],1);log(`응급 치료: ${G.players[i].name} SAN +1`)}
 else if(a==='actress'){G.players.filter(q=>q.loc===p.loc).forEach(q=>{q.spot=2;q.spotBy=p.id});log('스포트라이트: 같은 지역 추적자 다음 판정 +2')}
 else if(a==='killer'){if(!A(p.loc).cracks.length)return;p.armD=true;log('즉시 제거 준비 (균열 소멸 2 ACT, 판정 없음)')}
 else if(a==='investor'){if(G.fx.lock)return;G.players.forEach(q=>{if(q.loc===p.loc||adjOf(p.loc).includes(q.loc)){q.supplied=true;if(q===p)p.act++;else q.mod++}});log('물자 보급: 주변 추적자 ACT +1')}
 else if(a==='writer'){p.arm=true;log('데우스 엑스 마키나 준비')}
 else if(a==='pilot'){p.armP=true;log('공중 지원 준비 (다른 지역 판정 또는 지원 1회)')}
 else if(a==='detective'){p.armT=true;log('탐정의 직감 준비 (다음 균열 소멸 판정: 주사위 2개 합산)')}
 else if(a==='stranger'){p.armM=true;log('금기된 기억 준비 (다음 판정 실패 시 재굴림)')}
 else return;
 if(G.stats)G.stats.ability++;p.used=true;render();
}

const FACES=['⚀','⚁','⚂','⚃','⚄','⚅'];
function popNext() {
  const o = G.pop.shift();

  if (o && o.onConfirm) {
    o.onConfirm();
  }

  render();
}
function popHtml(o){
 if(o.k==='dice'){
  const sealHtml=o.seal?`<div class="pl" style="margin-top:8px"><div><b>불완전한 봉인</b> · 추가 주사위</div><div class="dice ${o.sealDone?'':'roll'}" id="seal-dice" style="font-size:44px">${o.sealDone?FACES[o.seal.d-1]:FACES[diceRnd(6)-1]}</div><div id="seal-res" style="${o.sealDone?'':'visibility:hidden'}">${o.seal.d<=2?`${SIDE(o.seal.to)}에 균열 발생`:'변화 없음'}</div></div>`:'';
  const det=`<div class="pl"><div>${o.who} · ${o.where} · ${o.sealPop?'불완전한 봉인':o.icePop?'얼음길':o.blue?'🔵 특수 균열':o.wasWeak?'약화된 균열':'일반 균열'}</div><div>주사위 ${o.dice?`${o.dice[0]} + ${o.dice[1]}`:o.raw}${o.coop?` ${o.coop>0?'+':'−'} 협력 ${Math.abs(o.coop)}`:''}${o.spot?` + 스포트라이트 ${o.spot}`:''}${o.pen?` − 역마살 ${o.pen}`:''}</div>${o.rr!==null?`<div>AREA 보너스 재굴림: ${o.rr} → ${o.mir?'낮은':'높은'} 수 적용</div>`:''}${(o.notes||[]).map(t=>`<div class="muted">${t}</div>`).join('')}<div><b>${o.dice?'합계':'최종'} ${o.r}</b>${o.cap&&o.r===6?' (최대 6으로 조정)':''}${o.low&&o.r===1?' (최소 1로 조정)':''} · ${o.res}</div></div>`;
  const groups=o.rollGroups&&o.rollGroups.length?o.rollGroups:[{seq:false,hidden:false,dice:[{v:o.r,pick:true}]}];
  const diceHtml=groups.map((g,gi)=>`<span id="rollg-${gi}" style="${g.hidden&&!o.done?'display:none':''}">${gi?'<span class="muted" style="font-size:22px;vertical-align:middle"> · </span>':''}${g.dice.map((s,di)=>`<span class="dice" id="roll-${gi}-${di}" style="${o.done&&!s.pick?'opacity:.35':''}">${o.done?FACES[s.v-1]:FACES[diceRnd(6)-1]}</span>`).join(' ')}</span>`).join('');
  return `<div class="over"><div class="card"><div style="text-align:center">${diceHtml}</div><div id="dres" style="${o.done?'':'visibility:hidden'}">${det}${sealHtml}</div><button class="pri" id="pok" ${o.done&&(!o.seal||o.sealDone)?'':'disabled'} onclick="popNext()">확인</button></div></div>`;
 }
 const L=a=>a.map(t=>`<div>${t}</div>`).join('');
 if(o.k==='msg')return `<div class="over"><div class="card"><h3>${o.title}</h3><div class="pl">${L(o.lines)}</div><button class="pri" onclick="popNext()">확인</button></div></div>`;
 if(o.k==='ev')return `<div class="over"><div class="card ctr"><h3>${o.title}</h3><p class="muted">균열 발생</p>${o.note?`<p class="muted">${o.note}</p>`:''}<div class="pl">${L(o.spin)}</div><div class="pl">${o.areas.length||o.rest.length||o.lost?L(o.areas)+L(o.rest)+(o.lost?`<div>분산 불가로 소멸: ${o.lost}개 (붕괴도 +${o.lost*.5})</div>`:''):'<div>발생한 균열 없음</div>'}</div><button class="pri" onclick="popNext()">확인</button></div></div>`;
 if(o.k==='card')return `<div class="over"><div class="card ctr"><h3>${o.title}</h3><p class="muted">위기 카드${o.items.length>1?' '+o.items.length+'장':''}</p>${o.items.map((it,i)=>`${i?'<hr style="border:none;border-top:1px solid #8884;margin:14px 0">':''}<p style="font-size:20px;margin:6px 0">🃏 <b>${it.card.name}</b></p><p>${it.card.desc}</p>${it.lines.length?`<div class="pl"><div class="muted">결과</div>${L(it.lines)}</div>`:''}`).join('')}<button class="pri" onclick="popNext()">확인</button></div></div>`;
 return `<div class="over"><div class="card"><h3>${o.title}</h3><div class="gauge"><i style="width:${Math.min(100,o.gauge/G.maxCollapse*100)}%"></i></div><p class="muted">도시 붕괴도 ${o.gauge} / ${G.maxCollapse}</p>${o.secs.map(([h,ls])=>`<div class="sec"><b>${h}</b>${L(ls)}</div>`).join('')}<button class="pri" onclick="popNext()">확인</button></div></div>`;
}
function rollAnim(){
 const o=G.pop[0];if(!o||o.k!=='dice'||o.done)return;if(!o.sfxRolled){o.sfxRolled=true;sfx('dice')}
 const groups=o.rollGroups&&o.rollGroups.length?o.rollGroups:[{seq:false,hidden:false,dice:[{v:o.r,pick:true}]}];
 let gi=0;
 const finish=()=>{
  o.done=true;sfx(o.great?'great':o.fail?'fail':'success');
  groups.forEach((g,gi2)=>g.dice.forEach((s,di)=>{if(!s.pick){const el=document.getElementById('roll-'+gi2+'-'+di);if(el)el.style.opacity='.35'}}));
  const dr=document.getElementById('dres');if(dr)dr.style.visibility='visible';
  if(o.seal&&!o.sealDone){
   const sd=document.getElementById('seal-dice');let m=0;
   const iv2=setInterval(()=>{sd.textContent=FACES[diceRnd(6)-1];if(++m>=9){clearInterval(iv2);o.sealDone=true;sd.textContent=FACES[o.seal.d-1];sd.classList.remove('roll');const sr=document.getElementById('seal-res');if(sr)sr.style.visibility='visible';const pk=document.getElementById('pok');if(pk)pk.disabled=false}},110);
  } else {const pk=document.getElementById('pok');if(pk)pk.disabled=false}
 };
 const animDie=(el,s,done)=>{
  if(!el){done();return}
  el.classList.add('roll');
  let n=0;
  const iv=setInterval(()=>{
   el.textContent=FACES[diceRnd(6)-1];
   if(++n>=8){
    clearInterval(iv);
    el.textContent=FACES[s.v-1];
    el.classList.remove('roll');
    done();
   }
  },90);
 };
 const stepGroup=()=>{
  if(gi>=groups.length){finish();return}
  const g=groups[gi];
  const wrap=document.getElementById('rollg-'+gi);
  if(wrap)wrap.style.display='';
  const els=g.dice.map((s,di)=>document.getElementById('roll-'+gi+'-'+di));
  if(g.seq){
   let di=0;
   const stepDie=()=>{
    if(di>=g.dice.length){gi++;stepGroup();return}
    animDie(els[di],g.dice[di],()=>{di++;stepDie()});
   };
   stepDie();
  } else {
   let left=g.dice.length;
   if(!left){gi++;stepGroup();return}
   g.dice.forEach((s,di)=>animDie(els[di],s,()=>{if(--left===0){gi++;stepGroup()}}));
  }
 };
 stepGroup();
}
function sideHtml(){
 const cp=cur();
 return `<div class='card side'><b>추적자 현황</b>`+G.players.map(q=>`<div class='pr${q===cp?' on':''}'><div class='bar'><span class='nm'>${q===cp?'▶ ':''}${q.name}</span><span>${q.abnormal?'⚠ 이상':''}<button class='ib' onclick='showInfo(${q.id})'>ⓘ 추적자 정보</button></span></div><div class='bar'><span class='muted'>${SIDE(q.loc)}</span><span>SAN ${sanH(q)}/${q.max} · ACT ${q.act}/${q.act0}</span></div><div class='gauge sg'><i style='width:${Math.max(0,q.san)/q.max*100}%'></i></div></div>`).join('')+`</div>`;
}
function readRecords(){try{return JSON.parse(localStorage.getItem(REC_KEY))||{}}catch(e){return{}}}
const ACH_KEY='sc-ach';
const ACH=[
 {id:'first-win',cat:'첫걸음',name:'도시의 첫 아침',desc:'처음으로 승리하기',check:c=>c.win&&c.totalWin===1},
 {id:'first-lose',cat:'첫걸음',name:'도시의 첫 붕괴',desc:'처음으로 패배하기',check:c=>c.lose&&c.totalLose===1},
 {id:'win-easy',cat:'첫걸음',name:'도시의 방문자',desc:'이지 모드에서 승리하기',check:c=>c.win&&c.mode==='easy'},
 {id:'win-normal',cat:'첫걸음',name:'도시의 시민',desc:'노멀 모드에서 승리하기',check:c=>c.win&&c.mode==='normal'},
 {id:'win-hard',cat:'첫걸음',name:'도시의 생존자',desc:'하드 모드에서 승리하기',check:c=>c.win&&c.mode==='hard'},
 {id:'win-all-modes',cat:'첫걸음',name:'난 이 게임을 해봤어요',desc:'이지·노멀·하드 세 모드 모두에서 한 번씩 승리하기',
  check:c=>['easy','normal','hard'].every(m=>(c.records[m]||{}).win>0),
  prog:c=>[['easy','normal','hard'].filter(m=>(c.records[m]||{}).win>0).length,3,'모드']},
 {id:'daily-first',cat:'첫걸음',name:'좋은 아침',desc:"'오늘의 도시'에 처음으로 도전하기",check:c=>!!c.daily},
 {id:'daily-win',cat:'첫걸음',name:'오늘의 시민',desc:"'오늘의 도시'에 처음으로 승리하기",check:c=>!!c.daily&&c.win},
 {id:'comeback',cat:'위기 극복',name:'역전',desc:'붕괴도가 최대치의 80% 이상까지 올랐다가 승리하기',check:c=>c.win&&c.stats.peak>=c.maxCollapse*0.8},
 {id:'cliff',cat:'위기 극복',name:'벼랑 끝에서',desc:'붕괴도가 최대치보다 1 낮은 상태까지 갔다가 승리하기',check:c=>c.win&&c.stats.peak>=c.maxCollapse-1},
 {id:'no-abnormal',cat:'위기 극복',name:'아무도 잃지 않았다',desc:'아무도 이상 상태에 빠지지 않고 승리하기',check:c=>c.win&&c.stats.abnormal===0},
 {id:'long-night',cat:'위기 극복',name:'긴 밤의 끝',desc:'노멀 혹은 하드 모드에서 15라운드 이상 버텨서 승리하기',check:c=>c.win&&c.mode!=='easy'&&c.round>=15},
 {id:'perfect-seal',cat:'숙련',name:'완벽한 봉인',desc:'이론상 최단 라운드에 승리하기 (이지 5 · 노멀·하드 8라운드)',check:c=>c.win&&c.round<=(c.mode==='easy'?5:8)},
 {id:'lucky-hand',cat:'숙련',name:'행운의 손',desc:'한 판에서 대성공 5회 이상 달성하기',check:c=>c.stats.great>=5},
 {id:'crack-hunter',cat:'숙련',name:'균열 사냥꾼',desc:'한 판에서 한 추적자로 균열 10개 이상 소멸시키기',check:c=>Object.values(c.stats.removed).some(n=>n>=10)},
 {id:'safe-return',cat:'숙련',name:'무사 귀환',desc:'추적자 전원의 SAN이 절반 이상 남은 채로 승리하기',check:c=>c.win&&c.players.every(p=>p.san*2>=p.max)},
 {id:'cum-win',cat:'누적',name:'도시의 수호자',desc:'통산 승리 달성하기',unit:'승',tiers:[5,10,25,50],value:c=>c.totalWin},
 {id:'cum-normal',cat:'누적',name:'도시의 전설',desc:'노멀 모드 통산 승리 달성하기',unit:'승',tiers:[5,10,25,50],value:c=>(c.records.normal||{}).win||0},
 {id:'cum-hard',cat:'누적',name:'도시의 마지막 희망',desc:'하드 모드 통산 승리 달성하기',unit:'승',tiers:[5,10,25,50],value:c=>(c.records.hard||{}).win||0},
 {id:'cum-judge',cat:'누적',name:'행운이 내 편이길',desc:'통산 판정 달성하기',unit:'회',tiers:[100,250,500,1000],value:c=>c.totals.judge},
 {id:'cum-removed',cat:'누적',name:'균열 청소부',desc:'통산 균열 소멸 달성하기',unit:'개',tiers:[100,250,500,1000],value:c=>c.totals.removed},
 {id:'daily-diary',cat:'누적',name:'일기 작성자',desc:"'오늘의 도시'에 누적 도전 달성하기",unit:'일',tiers:[7,15,30,100,365],value:c=>c.dailyDays},
 {id:'winter-cards',cat:'특수/이벤트',name:'❄️ 도시의 겨울을 견딘 자',desc:"'도시의 겨울' 이벤트에서 위기 카드 '벽난로의 온기'·'얼음길' 누적 3회 발동하기",winter:'cards',goal:3},
 {id:'winter-meet',cat:'특수/이벤트',name:'❄️ 파란 균열의 목격자',desc:"'도시의 겨울' 이벤트에서 특수 균열(🔵) 10회 만나기",winter:'meet',goal:10},
 {id:'winter-judge',cat:'특수/이벤트',name:'❄️ 파란 균열의 도전자',desc:"'도시의 겨울' 이벤트에서 특수 균열(🔵) 15회 판정하기",winter:'judge',goal:15},
 {id:'blockbuster',cat:'히든',hidden:true,name:'블록버스터',desc:'영화배우와 작가 2인 파티로 하드 모드 승리하기',
  check:c=>c.win&&c.mode==='hard'&&c.players.length===2&&c.players.some(p=>p.k==='actress')&&c.players.some(p=>p.k==='writer')},
 {id:'lucky-seven',cat:'히든',hidden:true,name:'행운의 숫자',desc:'랜덤 선택을 7번 돌려 나온 추적자 파티로 게임 승리하기',check:c=>c.win&&c.lucky7},
 {id:'bare-hands',cat:'히든',hidden:true,name:'맨손으로',desc:'능력을 한 번도 쓰지 않고 승리하기',check:c=>c.win&&c.stats.ability===0},
 {id:'no-rest',cat:'히든',hidden:true,name:'쉬지 않는 도시',desc:'휴식과 지원을 한 번도 쓰지 않고 승리하기',check:c=>c.win&&c.stats.rest===0&&c.stats.support===0},
 {id:'debtor',cat:'히든',hidden:true,name:'빚쟁이',desc:'노멀 혹은 하드 모드에서 위기 카드 「빌려온 시간」을 발동하고 패배하기',
  check:c=>c.lose&&c.mode!=='easy'&&c.stats.cardsSeen.includes('빌려온 시간')},
 {id:'last-one',cat:'히든',hidden:true,name:'마지막 한 명까지',desc:'추적자 전원이 SAN 1 이하인 상태로 승리하기',check:c=>c.win&&c.players.every(p=>p.san<=1)},
 {id:'ad-lib',cat:'히든',hidden:true,name:'애드리브',desc:'작가를 포함하지 않고 하드 모드에서 승리하기',
  check:c=>c.win&&c.mode==='hard'&&!c.players.some(p=>p.k==='writer')}
];
const ROMAN=['','I','II','III','IV'];
function achTier(a,ctx){if(!a.tiers)return 0;const v=a.value(ctx);let t=0;a.tiers.forEach((n,i)=>{if(v>=n)t=i+1});return t}
function achCtxOf(rec){return{dailyDays:Object.keys(readDaily()).length,records:rec,totals:rec._total||{judge:0,removed:0},totalWin:['easy','normal','hard'].reduce((s,m)=>s+((rec[m]||{}).win||0),0)}}
function achDone(a,ach,ctx){if(a.winter)return readWinter()[a.winter]>=a.goal;return a.tiers?achTier(a,ctx)>=1:!!ach.done[a.id]}
function achLabel(a,ctx){const t=a.tiers?achTier(a,ctx):0;return a.name+(t>0?' '+ROMAN[t]:'')}
function readAch(){try{const a=JSON.parse(localStorage.getItem(ACH_KEY));return a&&a.done?a:{done:{},title:null}}catch(e){return{done:{},title:null}}}
function saveAch(a){try{localStorage.setItem(ACH_KEY,JSON.stringify(a))}catch(e){}}
function achCtx(records){
 const totals=records._total||{judge:0,removed:0};
 const sum=k=>['easy','normal','hard'].reduce((s,m)=>s+((records[m]||{})[k]||0),0);
 return {win:G.over==='win',lose:G.over!=='win',mode:G.mode,round:G.round,maxCollapse:G.maxCollapse,
  stats:G.stats,players:G.players,lucky7:!!G.lucky7,daily:G.daily,dailyDays:Object.keys(readDaily()).length+(G.daily&&!readDaily()[G.daily]?1:0),records,totals,totalWin:sum('win'),totalLose:sum('lose')};
}
function recordResult(){
 if(G.recorded)return G.recordInfo;
 G.recorded=true;
 const rec=readRecords(),m=G.mode;
 rec[m]=rec[m]||{win:0,lose:0,best:null};
 let newBest=false;
 if(G.over==='win'){rec[m].win++;if(rec[m].best===null||G.round<rec[m].best){rec[m].best=G.round;newBest=rec[m].win>1}}
 else rec[m].lose++;
 rec._total=rec._total||{judge:0,removed:0};
 if(G.stats){rec._total.judge+=G.stats.judge;rec._total.removed+=Object.values(G.stats.removed).reduce((s,n)=>s+n,0)}
 try{localStorage.setItem(REC_KEY,JSON.stringify(rec))}catch(e){}
 const ach=readAch(),ctx=achCtx(rec),newAch=[];
 ach.tier=ach.tier||{};
 ACH.forEach(a=>{
  if(a.tiers){
   const t=achTier(a,ctx);
   if(t>(ach.tier[a.id]||0)){ach.tier[a.id]=t;if(!ach.done[a.id])ach.done[a.id]=new Date().toISOString().slice(0,10);newAch.push({name:achLabel(a,ctx)})}
  }else if(a.winter){if(readWinter()[a.winter]>=a.goal&&!ach.done[a.id]){ach.done[a.id]=new Date().toISOString().slice(0,10);newAch.push(a)}}else if(!ach.done[a.id]&&a.check&&a.check(ctx)){ach.done[a.id]=new Date().toISOString().slice(0,10);newAch.push(a)}
 });
 if(newAch.length)saveAch(ach);
 let dailyFirst=false;
 if(G.daily){const dd=readDaily();if(!dd[G.daily]){dd[G.daily]={win:G.over==='win',round:G.round,party:G.players.map(p=>p.name)};try{localStorage.setItem(DAILY_KEY,JSON.stringify(dd))}catch(e){}dailyFirst=true}}
 G.recordInfo={rec:rec[m],newBest,newAch,dailyFirst};
 return G.recordInfo;
}
function overHtml(){
 const win=G.over==='win';if(!G.sfxOver){G.sfxOver=true;sfx(win?'win':'lose')}
 const why=win?'도시 붕괴도 0 달성':G.over==='surrender'?'추적자들이 도시를 포기했다':G.collapse>=G.maxCollapse?`도시 붕괴도 ${G.maxCollapse} 도달`:'모든 추적자가 이상 상태';
 const tr=G.players.map(p=>`<div><b>${p.name}</b> · SAN ${sanH(p)}/${p.max} · ${p.abnormal?'이상 상태':'정상'} · ${SIDE(p.loc)}</div>`).join('');
 const cr=AREAS.map(a=>{const c=A(a.n).cracks,w=c.filter(x=>x.weak).length;return `<div>${a.name}: ${c.length?`일반 ${c.length-w}개 / 약화 ${w}개`:'균열 없음'}</div>`}).join('');
 const tot=G.areas.reduce((s,a)=>s+a.cracks.length,0);
 const st=G.stats||{judge:0,success:0,great:0,removed:{},abnormal:0,peak:G.collapse};
 const rate=st.judge?Math.round(st.success/st.judge*100):0;
 const mvp=G.players.map(p=>({p,n:st.removed[p.id]||0})).sort((a,b)=>b.n-a.n)[0];
 const info=recordResult(),rc=info.rec;
 const report=`<h4 style='text-align:center'>결과 리포트</h4><div class='pl'>
  <div>판정 <b>${st.judge}회</b> · 성공 <b>${st.success}회 (${rate}%)</b> · 대성공 <b>${st.great}회</b></div>
  <div>균열 소멸 MVP: <b>${mvp&&mvp.n?mvp.p.name+' ('+mvp.n+'개)':'없음'}</b></div>
  <div>이상 상태 진입 <b>${st.abnormal}회</b> · 최고 붕괴도 <b>${st.peak}</b> / ${G.maxCollapse}</div>
  ${info.newAch&&info.newAch.length?`<div>🏆 새 업적 달성: <b>${info.newAch.map(a=>a.name).join(', ')}</b></div>`:''}
  <div>${MODES[G.mode].name} 전적: <b>${rc.win}승 ${rc.lose}패</b>${rc.best!==null?` · 최단 승리 <b>${rc.best}라운드</b>`:''}${info.newBest?' · 🎉 신기록!':''}</div></div>`;
 const dailyBlock=G.daily?`<div class='pl'><div><b>🏙️ 오늘의 도시 · ${+G.daily.slice(5,7)}월 ${+G.daily.slice(8)}일</b></div><div>결과: <b>${win?'승리':'패배'} · ${G.round}라운드</b>${info.dailyFirst?' (첫 기록으로 저장됨)':' (첫 기록이 대표로 남아요)'}</div><div>파티: ${G.players.map(p=>p.name).join(' · ')}</div></div>
`:'';
 const footBtns=G.daily?`<div class='row' style='margin-top:12px'><button style='flex:1' onclick='copyDailyResult()'>📋 결과 복사</button><button style='flex:1' onclick='G=null;startDaily()'>다시 도전</button><button style='flex:1' onclick='G=null;render()'>처음으로</button></div>
  <div id='daily-copied' class='muted' style='font-size:12px;margin-top:8px'></div>`
 :`<div class='row' style='margin-top:12px;justify-content:center'><button onclick='G=null;render()'>처음으로</button></div>`;
 return `<div class='over'><div class='card'><h2>게임 종료 · <span style='color:#e5484d'>${win?'승리':'패배'}</span></h2><p>${win?'도시를 구했다':G.over==='surrender'?'도시를 포기했다':'도시가 무너졌다'}</p><p class='muted'>${why}</p><div class='pl'><div>진행한 라운드: <b>${G.round}라운드</b> · 도시 붕괴도 <b>${G.collapse}</b> / ${G.maxCollapse}</div></div>${dailyBlock}${report}<h4 style='text-align:center'>추적자 현황</h4><div class='pl'>${tr}</div>${footBtns}</div></div>`;
}
function infoSec(label,text){
 const i=text.indexOf(' — ');
 if(i<0)return text==='없음'?`<h4>${label} 없음</h4>`:`<h4>${label}</h4><p style='margin:0'>${text}</p>`;
 return `<h4>${label} '${text.slice(0,i)}'</h4><p style='margin:0'>${text.slice(i+3)}</p>`;
}
function infoBody(c){
 return infoSec('특성',c.t)+infoSec('능력',c.a)+infoSec('페널티',c.p)+infoSec('이상 행동',c.x);
}
function showInfo(i){
 const q=G.players[i],c=CH.find(x=>x.k===q.k);
 document.getElementById('modal').innerHTML=`<div class='over'><div class='card wide rules'><h3 style='text-align:center;margin:0'>${c.name} <span class='muted'>${c.en}</span></h3><div class='muted' style='text-align:center'>${c.pos} · 운용 난이도 ${c.diff} · SAN ${c.san} / ACT ${c.act} / AREA ${c.area?AREAS[c.area-1].name:'없음'}</div>${infoBody(c)}<div style='text-align:center;margin-top:12px'><button class='pri' onclick='hideRules()'>닫기</button></div></div></div>`;
}
function askSurrender(){if(!G||G.over)return;document.getElementById('modal').innerHTML=`<div class='over'><div class='card' style='max-width:420px'><h3>게임 포기</h3><p class='muted'>현재 게임을 포기하고 패배로 기록할까요? 결과 리포트가 표시되고 전적에 패배가 쌓입니다.</p><div class='row' style='justify-content:center'><button class='pri' onclick='doSurrender()'>포기하기</button><button onclick='hideRules()'>계속하기</button></div></div></div>`}
function doSurrender(){if(!G||G.over)return;hideRules();G.pop=[];G.choice=null;G.sac=null;G.det=null;log('게임 포기');G.over='surrender';render()}
function doSuspend(){saveGame();hideRules();G=null;SEL=null;render()}
function hideRules(){document.getElementById('modal').innerHTML=''}
function showRules(){document.getElementById('modal').innerHTML=`<div class='over'><div class='card wide rules'><h3 style='text-align:center;margin:0'>HOW TO PLAY</h3>
<h4>승리 · 패배</h4><ul><li>도시 붕괴도는 15에서 시작합니다. (이지 모드는 10에서 시작합니다.)</li><li>도시 붕괴도가 0에 도달하면 승리하며, 도시 붕괴도가 30에 도달하거나 모든 추적자가 이상 상태가 되면 패배합니다. (이지 모드는 20에 도달하면 패배합니다.)</li></ul>
<h4>라운드 흐름</h4><ul><li>① 사건 단계 → ② 행동 단계(추적자 순서대로 턴) → ③ 붕괴 단계 순으로 반복합니다.</li></ul>
<h4>① 사건 단계</h4><ul><li>개수 돌림판을 돌린 뒤, 나온 개수만큼 장소 돌림판을 돌립니다. 돌림판을 돌려 나온 결과대로 균열이 발생합니다. 2인은 1~2 중 1번, 3~4인은 1~2 중 2번, 5~6인은 1~3 중 2번 돌립니다.</li><li>한 지역에 발생할 수 있는 균열은 최대 3개입니다. 이미 균열이 3개 있는 지역에 균열이 또 발생한다면 다음 번호 지역에 발생하며, 해당 지역도 이미 균열이 3개 있다면 인접 지역 중 번호가 낮은 지역에 발생합니다. 모든 지역에 균열이 3개 있다면 해당 균열은 발생하지 않는 대신 붕괴도가 즉시 0.5 오릅니다.</li><li>약화된 균열이 있는 지역에 균열이 추가될 때는 일반 균열이 새로 발생하지 않고, 약화된 균열이 일반 균열로 회복됩니다.</li><li>위기 카드는 인원수와 관계없이 1장을 뽑습니다. (하드 모드는 2장을 뽑아 모두 적용하며, 같은 충돌 그룹의 카드가 나오면 한 장을 다시 뽑습니다.) 위기 카드의 효과는 해당 라운드에만 적용되며, 라운드가 넘어가면 소멸됩니다.</li></ul>
<h4>② 행동 단계</h4><ul><li>추적자는 SAN(정신력), ACT(행동력), AREA(지역 보정) 스탯을 가집니다. ACT가 0이 되면 자동으로 턴이 종료됩니다.</li><li>이동(1 ACT): 인접 지역으로 이동합니다.</li><li>균열 소멸 판정(1 ACT): 현재 지역의 균열을 대상으로 주사위를 굴립니다. 같은 균열은 한 턴에 한 번만 시도할 수 있습니다.</li><li>지원(1 ACT): 균열이 없는 지역에서 같은 지역 추적자 1명의 SAN을 1 회복합니다.</li><li>능력 사용(ACT 소모 없음): 추적자 고유 능력이며 턴당 1회입니다.</li><li>휴식: 균열이 없는 지역에서 ACT 소모 없이 SAN을 1 회복하고 턴이 끝납니다.</li></ul>
<h4>판정</h4><ul><li>일반 균열: 1~3 실패(약화 균열로 변하고 SAN -1), 4~5 성공(소멸), 6 대성공(소멸, SAN +1).</li><li>약화된 균열: 1~2 실패(유지), 3~6 성공(소멸).</li><li>AREA 보너스: 해당 추적자의 AREA 지역에서 균열 소멸 판정에 실패하면 주사위를 한 번 더 굴려 더 높은 수를 적용합니다. (예외로 위기 카드 \'거울 속의 남자\' 의 효과가 적용되고 있을 때는 더 낮은 수를 적용합니다.)</li><li>협력 보너스: 본인을 제외하고 같은 지역에 있는 다른 추적자 1명당 주사위 값에 1이 더해집니다.</li></ul>
<h4>③ 붕괴 단계</h4><ul><li>균열 전체 개수에 따라 붕괴도가 변합니다. 0개 -2 / 1개 -1 / 2개 변화 없음 / 3개 +1 / 4개 이상 +2.</li><li>일반 균열이 있는 지역의 다음 번호 지역에 일반 균열이 1개 확산됩니다. 약화된 균열은 확산하지 않으며, 확산의 영향을 받는 지역에 약화된 균열이 있으면 약화된 균열이 일반 균열로 회복됩니다.</li><li>라운드 종료 시 SAN이 0 이하인 추적자는 다음 라운드부터 이상 상태가 되어 고유한 이상 행동만 합니다. SAN이 1 이상으로 회복되면 이상 상태에서 벗어납니다.</li></ul>
<div style='text-align:center;margin-top:12px'><button class='pri' onclick='hideRules()'>닫기</button></div></div></div>`}

let rulesPage = 0;

const RULE_PAGES = [
`<h4>붕괴된 도시에 오신 것을 환영합니다.</h4>
<ul>
<li>여기는 1925년 뉴욕. 이 도시는 현재 '균열'이라고 불리는, 원인을 알 수 없는 현실 붕괴 현상에 잠식되고 있습니다.<br>
당신은 시간이 반복되고, 기억이 사라지며, 공간이 뒤틀리는 이 도시가 완전히 무너지기 전에 원인을 해결해야 합니다.<br>
하지만 명심하세요. <b>모든 것을 구할 수는 없습니다.</b></li>
</ul>`,

`<h4>1. 보드판 구성</h4>
<img src="images/map.png"
     alt="이동 규칙 설명"
     style="width:100%;max-width:350px;display:block;margin:12px auto;border-radius:8px;">
<ul>
<li>보드판은 총 7개의 지역으로 구성되어 있습니다. 추적자는 자신의 AREA에서 게임을 시작합니다. (AREA 보너스에 대해서는 5-2.판정 보너스를 참고해 주세요.) 
1번 지역인 '병원'을 시작으로 해서 시계 방향으로 번호가 매겨지며, 가운데에 있는 '광장'이 7번 지역이 됩니다.<br><br></li>
</ul>
<ul>
<li>- 1번 지역 <b>병원(Hospital)</b>: '공항', '브로드웨이', '광장'과 인접합니다.</li>
<li>- 2번 지역 <b>공항(Airport)</b>: '병원', '월스트리트', '광장'과 인접합니다.</li>
<li>- 3번 지역 <b>월스트리트(Wall Street)</b>: '공항', '도서관', '광장'과 인접합니다.</li>
<li>- 4번 지역 <b>도서관(Library)</b>: '월스트리트', '항구', '광장'과 인접합니다.</li>
<li>- 5번 지역 <b>항구(Harbor)</b>: '도서관', '브로드웨이', '광장'과 인접합니다.</li>
<li>- 6번 지역 <b>브로드웨이(Broadway)</b>: '병원', '항구', '광장'과 인접합니다.</li>
<li>- 7번 지역 <b>광장(Plaza)</b>: 모든 지역과 인접하여 어느 지역에서든 이동할 수 있습니다. AREA 보너스가 없는 추적자들은 이 지역에서 게임을 시작합니다.</li>
</ul>`,

`<h4>2. 기본 규칙</h4>
<ul>
<h4>2-1. 기본 개념</h4>
</ul>
<ul>
<li>《붕괴된 도시》는 <b>여러 라운드를 반복하며</b> 진행하는 게임입니다.</li>
<li>각 라운드는 균열을 발생시키고 위기 카드의 효과를 적용하는 <b>사건 단계</b>로 시작되며, 이후 추적자가 행동하는 <b>행동 단계</b>로 진입합니다.
추적자 한 명이 자신의 행동을 수행하는 과정을 <b>턴</b>이라고 하는데, 모든 추적자가 자신의 턴을 한 번씩 진행하면 하나의 라운드가 종료됩니다.</li>
<li>라운드가 종료되면 일종의 정산 단계인 <b>붕괴 단계</b>를 거친 뒤 다음 라운드가 시작됩니다. 이러한 과정을 게임이 승리 혹은 패배로 종료될 때까지 반복합니다.</li>
</ul>
<ul><br>
<h4>2-2. 스탯 시스템</h4>
</ul>
<ul>
<li>모든 추적자는 <b>정신력(SAN), 행동력(ACT), 지역 보정(AREA)</b>이라는 세 가지 기본 스탯을 가집니다.</li>
<li>- <b>정신력(SAN)</b>: 추적자가 정신적으로 버틸 수 있는 정도를 나타냅니다. 5가 평균입니다.<br>
- <b>행동력(ACT)</b>: 한 턴에 수행할 수 있는 행동의 양을 나타냅니다. 3이 평균입니다.<br>
- <b>지역 보정(AREA)</b>: 특정 지역에서 추가적인 판정 보너스를 받을 수 있는지를 나타냅니다. 모든 추적자는 자신의 AREA에서 시작하며, AREA가 없는 추적자는 7번 지역 '광장'에서 시작합니다.</li>
</ul>`,

`<h4>3. 라운드 진행</h4>
<ul>
<li>하나의 라운드는 사건 단계, 행동 단계, 붕괴 단계의 세 단계로 구성됩니다.</li>
</ul>
<h4>3-1. 사건 단계</h4>
<ul>
<li>새로운 라운드가 시작되면 먼저 <b>개수 돌림판</b>과 <b>장소 돌림판</b>을 사용해 보드에 <b>균열</b>을 생성합니다. 
개수 돌림판을 먼저 돌려 균열의 발생 개수를 결정한 다음, 결정된 횟수만큼 장소 돌림판을 돌려 균열이 발생할 지역을 정합니다. 
장소 돌림판에서 선택된 지역에는 <b>일반 균열(🔴)</b>이 생성됩니다.</li>
<br>
<li>한 지역에 생성될 수 있는 균열은 종류 상관없이 <b>최대 3개까지</b>입니다. 
이미 균열이 3개 존재하는 지역에 추가 균열이 발생할 경우에는 <b>다음 번호의 지역으로 분산하여 생성합니다.</b>
<br>- 예를 들어 이미 균열이 3개 존재하는 병원에 다시 균열이 발생하면, 해당 균열은 다음 번호인 2번 지역 '공항'에 생성됩니다. 
만약 공항에도 이미 균열이 3개 존재한다면, 남은 인접한 지역(6번 지역 브로드웨이, 7번 지역 광장) 중 <b>번호가 가장 낮은 지역</b>인 6번 지역 '브로드웨이'로 분산됩니다. 
브로드웨이 역시 균열이 3개라면 7번 지역 '광장'에 분산됩니다.
<br>- 모든 인접 지역에 이미 균열이 3개씩 존재한다면, 해당 균열은 생성되지 않고 <b>소멸</b>하며, 대신 <b>도시 붕괴도가 즉시 0.5 증가</b>합니다.
<br>- 균열이 발생해야 하는 지역에 이미 약화된 균열(🟡)이 존재한다면, 새로운 일반 균열을 추가하는 대신 <b>기존 약화된 균열이 일반 균열로 회복</b>됩니다.</li><br>
<li>균열 생성이 완료되면 <b>위기 카드 한 장</b>을 뽑아 공개합니다. 공개된 카드의 효과는 해당 라운드에만 적용되며, 라운드가 종료되면 위기 카드의 효과 역시 소멸합니다.
<br>- 위기 카드는 참여 인원수와 관계없이 <b>매 라운드 한 장만</b> 뽑습니다. (하드 모드는 두 장을 뽑아 모두 적용합니다.)
<br>- 추적자 중 ‘작가’가 있다면 위기 카드를 두 장 공개한 뒤, 그 중 한 장을 선택해 효과를 적용합니다.</li>
</ul>`,

`<h4>3-2. 행동 단계</h4>
<ul>
<li>사건 단계가 끝나면 각 추적자는 자신의 <b>턴</b>을 진행합니다. 
추적자는 보유한 ACT를 사용하여 이동하거나 균열을 제거하고, 다른 추적자를 지원할 수 있습니다. 
단, ACT가 0이 되는 순간 해당 추적자의 턴은 <b>즉시 종료되며</b>, ACT를 소모하지 않는 행동이라 하더라도 추가로 수행할 수 없습니다.</li><br>
<li>🟢 <b>이동(1 ACT 소모)</b>: 현재 위치에서 인접한 지역으로 이동할 수 있습니다. 
<br>- 보드판에서 추적자가 이동할 수 있는 지역은 <span style="color:	#228B22;">초록색 윤곽선</span>을 가지고 있습니다.</li><br>
<li>🔴 <b>균열 소멸 판정(1 ACT 소모)</b>: 자신이 위치한 지역에 있는 균열을 대상으로 주사위를 굴려 소멸 여부를 판정할 수 있습니다. 
<br>- 한 추적자는 자신의 턴에 동일한 균열을 대상으로 두 번 이상 판정을 시도할 수 없습니다. 
<br>- 한 번 판정을 진행한 균열은 판정 결과에 관계없이 해당 턴 동안 다시 판정 대상으로 선택할 수 없습니다.</li><br>
<li>💉 <b>지원(1 ACT 소모)</b>: 자신과 같은 지역에 있는 다른 추적자 한 명의 SAN을 1 회복시킵니다. 
<br>- 해당 행동은 균열이 존재하지 않는 지역에서만 할 수 있습니다. (단, 지역에 ‘외과의사’가 있을 경우 균열 여부를 무시합니다.)</li><br>
<li>✨ <b>능력 사용(ACT 소모 없음)</b>: 자신의 고유 능력을 사용합니다.
<br>- 별도의 설명이 없는 한 각 추적자는 자신의 턴에 능력을 한 번만 사용할 수 있습니다.
<br>- 일부 추적자는 능력을 사용하기 전 대기 상태일 때 능력 사용을 취소할 수 있습니다.</li><br>
<li>💤 <b>휴식(ACT 소모 없음)</b>: 자신의 SAN을 1 회복합니다. 
<br>- 휴식을 선택하면 남아 있는 ACT가 있더라도 해당 추적자의 턴은 즉시 종료됩니다. 
<br>- 지원과 마찬가지로 균열이 존재하지 않는 지역에서만 할 수 있습니다. (단, 지역에 ‘외과의사’가 있을 경우 균열 여부를 무시합니다.)</li>
</ul>`,

`<h4>3-3. 붕괴 단계</h4>
<ul>
<li>모든 추적자의 행동이 종료되면 일종의 정산인 <b>붕괴 단계</b>에 진입합니다. 붕괴 단계에서는 다음 세 가지 절차를 진행합니다.</li><br>
<li><b>도시 붕괴도 조정</b>: 보드에 남아 있는 균열(약화된 균열 포함)의 전체 개수에 따라 도시 붕괴도가 조정됩니다.
<br>- 0개: 2 감소 / 1개: 1 감소 / 2개: 변화 없음 / 3개: 1 증가 / 4개 이상: 2 증가 
<br>- 도시 붕괴도는 추적자의 수와 관계없이 게임 시작 시 15에서 시작합니다.</li><br>
<li><b>확산</b>: 일반 균열이 존재하는 지역의 다음 번호 지역에 일반 균열을 1개 추가합니다.
<br>- 각 지역에는 이 과정을 통해 한 번에 최대 1개의 균열만 새롭게 추가됩니다. 
<br>- 약화된 균열만 존재하는 지역은 균열 확산의 기준이 되지 않으므로 이 과정을 진행하지 않습니다.
<br>- 균열이 확산될 다음 번호 지역에 약화된 균열이 이미 존재한다면, 그 옆에 새로운 일반 균열이 추가되는 것이 아닌, 기존 약화된 균열이 일반 균열로 회복됩니다. 
이때 회복된 일반 균열은 해당 붕괴 단계에서 추가 확산을 일으키지 않으며, 다음 라운드의 붕괴 단계까지 소멸되지 않고 남아 있다면 그때부터는 다른 일반 균열과 동일하게 정상적으로 확산을 진행합니다.</li><br>
<li><b>추적자 상태 확인</b>: 각 추적자들의 SAN을 확인합니다. 라운드 종료 시점에 SAN이 0 이하인 추적자는 다음 라운드부터 <b>이상 상태</b>에 진입합니다. 
<br>- 이상 상태에 들어간 추적자는 자신의 턴에 일반적인 행동을 수행할 수 없으며, 지정된 <b>이상 행동</b>만 수행할 수 있습니다. 
<br>- 다른 추적자의 지원 등을 통해 SAN을 회복하여 붕괴 단계 종료 시점에 SAN이 1 이상이 되면 이상 상태에서 벗어날 수 있습니다.</li>
</ul>`,

`<h4>4. 판정 시스템</h4>
<ul>
<h4>4-1. 기본 판정</h4>
</ul>
<ul>
<li>추적자가 균열 소멸을 시도할 경우, ACT 1을 소모하고 6면체 주사위 한 개를 굴려 결과를 확인합니다. 
판정 결과는 대상 균열의 상태에 따라 다르게 적용됩니다.</li><br>
<li>🔴 <b>일반 균열</b> 
<br>- 1, 2, 3: 실패(균열 약화, 해당 추적자 SAN 1 감소)
<br>- 4, 5: 보통 성공(균열 즉시 소멸, 해당 추적자 SAN 변화 없음)
<br>- 6: 대성공(균열 소멸, 해당 추적자 SAN 1 증가, 이미 SAN이 최대치에 도달한 상태라면 추가적인 SAN 회복 효과는 적용되지 않음).</li><br>
<li>🟡 <b>약화된 균열</b> 
<br>- 1, 2: 실패(균열 유지)
<br>- 3, 4, 5, 6: 성공(균열 소멸).</li><br>
</ul>
<ul>
<h4>4-2. 판정 보너스</h4>
</ul>
<ul>
<li>균열 소멸 판정에는 <b>AREA 보너스</b>와 <b>협력 보너스</b>가 적용될 수 있습니다.</li><br>
<li>🎲 <b>AREA 보너스</b>: 추적자의 AREA와 현재 위치한 지역이 일치할 때 적용됩니다. 
해당 추적자는 기본 주사위 판정에서 실패가 나왔을 경우 주사위를 한 번 더 굴릴 수 있으며, 두 번의 결과 중 더 높은 숫자를 최종 판정에 적용합니다.</li><br>
<li>🎲 <b>협력 보너스</b>: 같은 지역에 다른 추적자가 함께 있을 때 적용됩니다.
판정을 시도하는 추적자 본인을 제외하고 같은 지역에 있는 추적자 한 명당 최종 주사위 값에 1을 더합니다. 
<br>- 예를 들어 판정을 시도하는 추적자 외에 같은 지역에 두 명의 추적자가 더 있다면, 주사위를 굴려 나온 숫자에 2를 더합니다. 
처음 주사위 결과가 2였다면 협력 보너스를 적용한 최종 결과는 4가 됩니다.<li>
</ul>`,

`<h4>5. 게임 종료 조건</h4>
<ul>
<li><b>도시 붕괴도가 0에 도달</b>하면 <span style="color:#ffff00;"><b>추적자들의 승리</b></span>로 게임이 종료됩니다.</li>
<li>반대로 <b>도시 붕괴도가 30에 도달</b>하거나, <b>모든 추적자가 이상 상태에 진입</b>하면 <span style="color:#ff0000;"><b>추적자들의 패배</b></span>로 게임이 종료됩니다.</li>
</ul>
`
];

function renderRulesPage() {
  const modal = document.getElementById('modal');
  if (!modal) return;

  const last = RULE_PAGES.length - 1;

  modal.innerHTML = `
    <div class="over">
      <div class="card wide rules"
           style="max-height:85vh;display:flex;flex-direction:column">

        <h3 style="text-align:center;margin:0 0 8px">
          규칙 요약
        </h3>

        <div style="overflow-y:auto;min-height:0;flex:1;padding:0 4px">
          ${RULE_PAGES[rulesPage]}
        </div>

        <div class="muted"
             style="text-align:center;margin-bottom:8px">
          페이지 ${rulesPage + 1} / ${RULE_PAGES.length}
        </div>

        <div class="row"
             style="justify-content:center;align-items:center;flex-wrap:wrap;margin-top:12px">

          <button onclick="changeRulesPage(-1)"
                  ${rulesPage === 0 ? 'disabled' : ''}>
            이전
          </button>

          <button onclick="changeRulesPage(1)"
                  ${rulesPage === last ? 'disabled' : ''}>
            다음
          </button>

          <button class="pri" onclick="hideRules()">
            닫기
          </button>

        </div>
      </div>
    </div>`;
}

function changeRulesPage(step) {
  rulesPage = Math.max(
    0,
    Math.min(RULE_PAGES.length - 1, rulesPage + step)
  );

  renderRulesPage();
}

function showRules() {
  rulesPage = 0;
  renderRulesPage();
}
function cancelAbility(){
 const p=cur();
 if(!p.arm&&!p.armD&&!p.armP&&!p.armT&&!p.armM)return;
 p.arm=false;p.armD=false;p.armP=false;p.armT=false;p.armM=false;p.used=false;log(`${p.name}: 능력 사용 취소`);render();
}
function footHtml(){return `<div class="foot">게임에 대한 건의사항이나 발견한 문제는 아래 링크에 남겨 주세요.<br><a href="https://forms.gle/ckWihTmCcQaR1gpcA" target="_blank" rel="noopener noreferrer">https://forms.gle/ckWihTmCcQaR1gpcA</a></div>`}
const UPDATES=[
 {t:'추적자 랜덤 선택 기능 추가',l: 
  ['‘추적자 랜덤 선택’ 기능을 추가했습니다. 추적자 선택 화면 상단에 위치한 \'랜덤 선택\' 버튼을 누르면 추적자를 지금 정한 인원수만큼만 무작위로 뽑으며, 다시 누르면 새로 뽑힙니다. \'랜덤 선택\'으로 뽑은 추적자는 선택을 해제하거나 행동 순서를 변경할 수 있습니다. \'오늘의 도시\'에서는 고정 추적자는 그대로 두고 나머지만 뽑힙니다.',]},
 {t:'프로필 창 추가',l: 
  ['메인 화면 왼쪽에 \'프로필 창\'을 추가했습니다. 프로필 인장과 닉네임, 대표 칭호, 업적을 해당 창에서 확인할 수 있으며, 닉네임은 터치/클릭하면 변경할 수 있습니다.']},
 {t:'배경음악 및 효과음 추가',l: 
  ['배경음악과 버튼 누르기, 위기 카드 뽑기, 주사위 판정, 판정 성공·대성공·실패, 균열 생성·소멸, 게임 승리·패배에 효과음을 추가했습니다. 브라우저 정책상 소리는 화면을 한 번 클릭하거나 탭한 뒤부터 재생됩니다.',
   '상단 \'음악\' 버튼에서 배경음악과 효과음 볼륨을 따로 조절할 수 있습니다. 볼륨 설정은 저장됩니다.']},
 {t:'업적 추가 및 개편',l:
  ['\'오늘의 도시\' 관련 업적을 추가했습니다.',
   '히든 업적을 1개 추가했습니다.']}, 
 {t:'UI 개편',l:
  ['업적 화면에 \'카테고리 탭\'을 추가했습니다. \'전체\' 탭에서는 모든 업적을, 각 카테고리 탭에서는 해당 업적만 볼 수 있습니다.',
   '메인 화면 UI를 개편했습니다.']}, 
];
function updHtml(){return `<div class="card" style="border:2px solid var(--acc)"><b>업데이트 내역(2027년 1월 1일)</b><div class="upd">${UPDATES.map(u=>`<h5>${u.t}</h5>${u.l.map(t=>`<div>· ${t}</div>`).join('')}`).join('')}</div></div>`}
const DAILY_KEY='sc-daily';
function dailyDate(){return new Date(Date.now()+9*3600*1000).toISOString().slice(0,10)}
function dailyFixed(date){const pool=CH.filter(c=>c.k!=='writer');return pool[hashSeed('sc-daily-fixed-'+date)%pool.length].k}
function readDaily(){try{return JSON.parse(localStorage.getItem(DAILY_KEY))||{}}catch(e){return{}}}
function startDaily(){const d=dailyDate();SEL={count:3,picks:[dailyFixed(d),null,null],mode:'normal',daily:d,fixed:dailyFixed(d)};render()}
function copyDailyResult(){
 const st=G.stats,rate=st.judge?Math.round(st.success/st.judge*100):0;
 const md=G.daily.slice(5).replace('-','/');
 const text=`🏙️ 오늘의 도시 ${md} · ${G.over==='win'?'승리':'패배'} · ${G.round}라운드 · ${G.players.map(p=>p.name).join('/')} · 판정 성공률 ${rate}%`;
 if(navigator.clipboard)navigator.clipboard.writeText(text);
 const el=document.getElementById('daily-copied');if(el)el.textContent='복사됨: '+text;
}
function selToggle(k){SEL.lucky=false;
 if(SEL.fixed===k){SEL.msg='오늘의 고정 추적자는 해제할 수 없어요.';render();return}
 if(SEL.daily&&k==='writer'){SEL.msg='작가는 오늘의 도시에서 제외돼요.';render();return}
 const i=SEL.picks.indexOf(k);
 if(i>=0){SEL.picks[i]=null;SEL.msg=''}
 else{const e=SEL.picks.indexOf(null);
  if(e<0)SEL.msg='인원이 다 찼어요. 먼저 한 명을 해제해주세요.';
  else{SEL.picks[e]=k;SEL.msg=''}}
 render();
}
function selMove(i,d){
 const j=i+d;
 if(j<0||j>=SEL.count)return;
 [SEL.picks[i],SEL.picks[j]]=[SEL.picks[j],SEL.picks[i]];
 render();
}
function selRandom(){
 SEL.randN=(SEL.randN||0)+1;SEL.lucky=SEL.randN===7;
 const pool=CH.map(c=>c.k).filter(k=>k!==SEL.fixed);
 for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
 SEL.picks=(SEL.fixed?[SEL.fixed]:[]).concat(pool.slice(0,SEL.count-(SEL.fixed?1:0)));
 render();
}
function selClear(){SEL.lucky=false;SEL.picks=SEL.picks.map(k=>k===SEL.fixed?k:null);SEL.msg='';render()}
let selInfoK=null;
function showSelInfo(k){
 selInfoK=k;
 const c=CH.find(x=>x.k===k);
 const picked=SEL&&SEL.picks.includes(k);
 const full=SEL&&SEL.picks.every(k=>k);
 document.getElementById('modal').innerHTML=`<div class='over' onclick='if(event.target===this)hideRules()'><div class='card wide selinfo'>
  <div class='selinfo-head'><img src="${imgOf(c.k)}" alt="${c.name}" onerror="this.style.display='none'"><div><h3 style='margin:0'>${c.name} <span class='muted'>${c.en}</span>${picked?` <span style='color:var(--acc);font-size:13px'>· ${SEL.picks.indexOf(k)+1}번째 행동</span>`:''}</h3><div class='muted'>${c.pos} · 운용 난이도 ${c.diff} · SAN ${c.san} / ACT ${c.act} / AREA ${c.area?AREAS[c.area-1].name:'없음'}</div><div class='selinfo-line'>${c.line||''}</div></div></div>
  <div class='selinfo-body'>${infoBody(c)}</div>
  <div class='selinfo-foot'><button onclick='selInfoNav(-1)'>◀ 이전</button><button onclick='selInfoNav(1)'>다음 ▶</button><button class='pri' ${(!picked&&full)||(SEL&&(SEL.fixed===c.k||(SEL.daily&&c.k==='writer')))?'disabled':''} onclick="selInfoPick('${c.k}')">${SEL&&SEL.fixed===c.k?'🔒 고정':SEL&&SEL.daily&&c.k==='writer'?'오늘의 도시 제외':picked?'선택 해제':full?'인원이 다 찼어요':'이 추적자 선택'}</button><button onclick='hideRules()'>닫기</button></div>
 </div></div>`;
}
function selInfoNav(d){
 const i=CH.findIndex(x=>x.k===selInfoK);
 showSelInfo(CH[(i+d+CH.length)%CH.length].k);
}
function selInfoPick(k){selToggle(k);showSelInfo(k)}
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideRules()});
function confirmSel(){const pk=SEL.picks.filter(Boolean),md=SEL.mode,dy=SEL.daily,lk=!!SEL.lucky;SEL=null;startGame(pk,md,dy);G.lucky7=lk;render()}
function confirmHtml(){
 return `<div class="over"><div class="card"><h3>게임 시작</h3><p class="muted">선택한 추적자로 게임을 진행할까요?</p><p class="muted">${SEL.daily?'🏙️ 오늘의 도시 · ':''}${MODES[SEL.mode].name} · ${SEL.count}인 게임</p><div class="pl">${SEL.picks.map((k,i)=>`<div>추적자 ${i+1}: <b>${CH.find(c=>c.k===k).name}</b> <span class="muted">· ${i+1}번째 행동</span></div>`).join('')}</div><div class="row" style="justify-content:center;margin-top:10px"><button onclick="SEL.confirm=false;render()">다시 고르기</button><button class="pri" onclick="confirmSel()">이 순서로 게임 시작</button></div></div></div>`;
}
// 이어하기: 진행 중인 게임을 브라우저에 자동 저장한다
const SAVE_KEY='sc-save';
const REC_KEY='sc-records';
function saveGame(){
 try{
  if(!G)return;
  if(G.over){localStorage.removeItem(SAVE_KEY);return}
  const data=JSON.stringify({v:1,cid,G},(k,v)=>{
   if(v instanceof Set)return{__set:[...v]};
   if(v&&typeof v==='object'&&typeof v.set==='function'&&v.name&&v.desc)return{__card:v.name};
   return v;
  });
  localStorage.setItem(SAVE_KEY,data);
 }catch(e){}
}
function readSave(){
 try{
  const raw=localStorage.getItem(SAVE_KEY);
  if(!raw)return null;
  const data=JSON.parse(raw,(k,v)=>{
   if(v&&typeof v==='object'&&Array.isArray(v.__set))return new Set(v.__set);
   if(v&&typeof v==='object'&&v.__card)return CARDS.find(c=>c.name===v.__card)||null;
   return v;
  });
  if(!data||!data.G||!data.G.players||data.G.over)return null;
  return data;
 }catch(e){return null}
}
function resumeGame(){
 const data=readSave();
 if(!data)return;
 G=data.G;cid=data.cid||0;SEL=null;
 if(!G.cards)G.cards=G.card?[G.card]:[];
 G.stats=Object.assign({judge:0,success:0,great:0,removed:{},abnormal:0,peak:G.collapse,ability:0,rest:0,support:0,cardsSeen:[]},G.stats||{});
 log('저장된 게임을 이어서 진행합니다');
 render();
}
function deleteSave(){try{localStorage.removeItem(SAVE_KEY)}catch(e){}render()}
// 기록 옮기기: 전적·이어하기·모드를 코드 하나로 내보내고 가져온다
let transferMsg='',transferOpen=false;
function showTransfer(){
 transferOpen=true;
 document.getElementById('modal').innerHTML=`<div class='over' onclick='if(event.target===this)closeTransfer()'><div class='card wide rules'>
  <h3 style='text-align:center;margin:0'>기록 옮기기</h3>
  <p class='muted'>다른 브라우저에서 같은 기록으로 이어하려면, 내 기록 코드를 복사해 그 브라우저에서 가져오세요. 전적과 이어하기가 함께 옮겨져요.</p>
  <textarea id="transfer-code" rows="4" placeholder="여기에 기록 코드를 붙여넣으세요" style="width:100%;box-sizing:border-box;font-size:11px;word-break:break-all"></textarea>
  <div class="row" style="margin-top:8px"><button style="flex:1" onclick="copyCode()">내 코드 복사</button><button style="flex:1" onclick="importCode()">코드 가져오기</button></div>
  ${transferMsg?`<div class="selmsg">${transferMsg}</div>`:''}
  <div style='text-align:center;margin-top:12px'><button class='pri' onclick='closeTransfer()'>닫기</button></div></div></div>`;
}
function closeTransfer(){transferOpen=false;transferMsg='';hideRules()}
function exportCode(){
 try{
  const data={v:1,records:localStorage.getItem(REC_KEY),save:localStorage.getItem(SAVE_KEY),mode:localStorage.getItem('sc-mode'),ach:localStorage.getItem(ACH_KEY),daily:localStorage.getItem(DAILY_KEY),winter:localStorage.getItem(WINTER_KEY)};
  return 'SC1.'+btoa(unescape(encodeURIComponent(JSON.stringify(data))));
 }catch(e){return ''}
}
function importCode(){
 const el=document.getElementById('transfer-code');
 const code=(el?el.value:'').trim();
 try{
  if(!code.startsWith('SC1.'))throw new Error('형식 오류');
  const data=JSON.parse(decodeURIComponent(escape(atob(code.slice(4)))));
  if(!data||data.v!==1)throw new Error('형식 오류');
  if(data.records)localStorage.setItem(REC_KEY,data.records);else localStorage.removeItem(REC_KEY);
  if(data.save)localStorage.setItem(SAVE_KEY,data.save);else localStorage.removeItem(SAVE_KEY);
  if(data.mode&&MODES[data.mode]){MODE=data.mode;localStorage.setItem('sc-mode',data.mode)}
  if(data.ach)localStorage.setItem(ACH_KEY,data.ach);
  if(data.daily)localStorage.setItem(DAILY_KEY,data.daily);
  if(data.winter)localStorage.setItem(WINTER_KEY,data.winter);
  transferMsg='기록을 가져왔어요.';
 }catch(e){transferMsg='코드를 읽지 못했어요. 전체를 빠짐없이 복사했는지 확인해주세요.'}
 render();if(transferOpen)showTransfer();
}
function copyCode(){
 const el=document.getElementById('transfer-code');
 if(!el)return;
 el.value=exportCode();el.select();
 try{navigator.clipboard.writeText(el.value);transferMsg='내 기록 코드를 복사했어요.'}catch(e){transferMsg='코드를 선택했어요. 직접 복사해주세요.'}
 render();if(transferOpen){const v=el.value;showTransfer();document.getElementById('transfer-code').value=v}
}
function setTitle(id){const a=readAch(),ctx=achCtxOf(readRecords());const t=ACH.find(x=>x.id===id);if(t&&achDone(t,a,ctx)){a.title=id;saveAch(a)}showAch();render()}
let ACH_TAB='전체';
function showAch(){
 const ach=readAch(),rec=readRecords();
 const ctx=achCtxOf(rec);
 const cats=[...new Set(ACH.map(a=>a.cat))].filter(c=>c!=='특수/이벤트'||dailyDate()>='2027-01-01');
 const visAch=ACH.filter(a=>a.cat!=='특수/이벤트'||dailyDate()>='2027-01-01');const doneN=visAch.filter(a=>achDone(a,ach,ctx)).length;
 const tabs=['전체',...cats];if(!tabs.includes(ACH_TAB))ACH_TAB='전체';
 const tabBar=`<div style='display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:10px 0 2px'>`+tabs.map(t=>`<button class='${ACH_TAB===t?'pri':''}' style='padding:7px 13px;border-radius:999px;font-weight:700' onclick="ACH_TAB='${t}';showAch()">${t}</button>`).join('')+`</div>`;
 const body=cats.filter(cat=>ACH_TAB==='전체'||cat===ACH_TAB).map(cat=>{
  const items=ACH.filter(a=>a.cat===cat);
  return `<h4 style='margin:16px 0 4px'>${cat} <span class='muted'>${items.filter(a=>achDone(a,ach,ctx)).length} / ${items.length}</span></h4>`
   +items.map(a=>{
    const done=achDone(a,ach,ctx),isTitle=ach.title===a.id;
    if(a.tiers){
     const v=a.value(ctx),t=achTier(a,ctx),fin=t>=a.tiers.length,next=fin?null:a.tiers[t];
     const pct=fin?100:Math.min(100,Math.round(v/next*100));
     const desc=a.desc.replace('달성하기',(fin?a.tiers[a.tiers.length-1]:next)+a.unit+' 달성하기')+(fin?'':' · 다음 단계 '+ROMAN[t+1]);
     return `<button ${done?`onclick="setTitle('${a.id}')" `:'disabled'} style="display:block;width:100%;text-align:left;box-sizing:border-box;padding:9px 12px;margin-top:6px;border-radius:11px;${done?'border:1.5px solid var(--acc);':'opacity:.65;'}${isTitle?'border-width:2.5px;':''}">
      <span style="display:flex;justify-content:space-between;align-items:center;gap:10px"><b>${done?'🏆 ':''}${achLabel(a,ctx)}</b><span style='font-size:11px;font-weight:700;flex:none'>${isTitle?'대표 칭호':fin?'완료':v+' / '+next+a.unit}</span></span>
      <span class='muted' style='font-size:12px'>${desc}</span>
      <span style="display:block;height:7px;border-radius:4px;background:#8883;overflow:hidden;margin-top:6px"><span style="display:block;height:100%;width:${pct}%;background:var(--acc);border-radius:4px"></span></span></button>`;
    }
    const name=done||!a.hidden?a.name:'???';
    const desc=(done||!a.hidden?a.desc:'조건은 비밀입니다')+(a.winter&&!done&&eventEnded()?' · ‘도시의 겨울’ 이벤트에서만 획득 가능':'');
    const prog=!done?(a.winter?[Math.min(readWinter()[a.winter],a.goal),a.goal,'회']:a.prog?a.prog(ctx):null):null;
    return `<button ${done?`onclick="setTitle('${a.id}')" `:'disabled'} style="display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;text-align:left;box-sizing:border-box;padding:9px 12px;margin-top:6px;border-radius:11px;${done?'border:1.5px solid var(--acc);':'opacity:.65;'}${isTitle?'border-width:2.5px;':''}">
     <span><b>${done?'🏆 ':''}${name}</b><br><span class='muted' style='font-size:12px'>${desc}</span></span>
     <span style='font-size:11px;font-weight:700;flex:none'>${isTitle?'대표 칭호':done?ach.done[a.id]:prog?prog[0]+' / '+prog[1]+prog[2]:''}</span></button>`;
   }).join('');
 }).join('');
 document.getElementById('modal').innerHTML=`<div class='over' onclick='if(event.target===this)hideRules()'><div class='card wide rules'>
  <h3 style='text-align:center;margin:0'>업적 <span class='muted'>${doneN} / ${visAch.length} 달성</span></h3>
  <p class='muted' style='text-align:center'>달성한 업적을 눌러 대표 칭호로 걸 수 있어요.</p>
  ${tabBar}
  ${body}
  <div style='text-align:center;margin-top:14px'><button class='pri' onclick='hideRules()'>닫기</button></div></div></div>`;
}
function profileImg(){try{const p=JSON.parse(localStorage.getItem('sc-photo'));if(p&&IMGS[p.k]&&IMGS[p.k][p.t])return IMGS[p.k][p.t]}catch(e){}return IMGS.surgeon.day}
function showPhotoPick(){
 let cur={k:'surgeon',t:'day'};try{cur=Object.assign(cur,JSON.parse(localStorage.getItem('sc-photo'))||{})}catch(e){}
 const unlocked=winterThemeUnlocked();
 const themes=[['day','도시의 낮'],['night','도시의 밤'],['winter','도시의 겨울']];
 document.getElementById('modal').innerHTML=`<div class='over' onclick='if(event.target===this)hideRules()'><div class='card wide rules'>
 <h3 style='text-align:center;margin:0'>프로필 사진 변경</h3>
 ${themes.map(([t,name])=>`<h4 style='margin:16px 0 8px'>${name}${t==='winter'&&!unlocked?" <span class='muted' style='font-size:12px'>🔒 테마 획득 시 사용 가능</span>":''}</h4>
  <div style='display:grid;grid-template-columns:repeat(4,1fr);gap:10px'>${CH.map(c=>`
   <button ${t==='winter'&&!unlocked?'disabled':''} onclick="setPhoto('${c.k}','${t}')" style='padding:10px 4px;border-radius:14px;border:2px solid ${cur.k===c.k&&cur.t===t?'var(--acc)':'var(--line)'};opacity:${t==='winter'&&!unlocked?.45:1}'>
    <img src='${IMGS[c.k][t]}' alt='${c.name}' style='width:56px;height:56px;border-radius:50%;object-fit:cover'>
    <div style='font-size:12px;margin-top:5px'>${t==='winter'&&!unlocked?'🔒 ':''}${c.name}</div></button>`).join('')}</div>`).join('')}
 <button class='pri' style='width:100%;padding:11px;font-weight:700;margin-top:16px' onclick='hideRules()'>닫기</button></div></div>`;
}
function setPhoto(k,t){try{localStorage.setItem('sc-photo',JSON.stringify({k,t}))}catch(e){}render();showPhotoPick()}
function editNick(){const cur=(()=>{try{return localStorage.getItem('sc-nick')||''}catch(e){return ''}})();
 const v=prompt('닉네임을 입력하세요',cur);if(v===null)return;
 try{localStorage.setItem('sc-nick',v.trim()||'시민')}catch(e){}render()}
function showEvent(){
 document.getElementById('modal').innerHTML=`<div class='over' onclick='if(event.target===this)hideRules()'><div class='card' style='max-width:480px;width:100%;border:2px solid #3a7bd5'>
 <h3 style='margin:0 0 12px;color:#3a7bd5'>❄️ 도시의 겨울 · 미션</h3>
 ${winterMissions().map(m=>`<div style="padding:7px 0;border-top:1px solid var(--line)"><div class="bar"><span style="flex:1;text-align:left">❄️ ${m.name}<div class="muted" style="font-size:12px">${m.desc}</div></span><b>${Math.min(m.v,m.goal)} / ${m.goal}</b></div><div style="height:7px;border-radius:4px;background:#8883;overflow:hidden;margin-top:5px"><div style="height:100%;width:${Math.min(100,m.v/m.goal*100)}%;background:#3a7bd5"></div></div></div>`).join('')}
 <div style="padding:7px 0;border-top:1px solid var(--line)"><div class="bar"><span>🎨 테마 '도시의 겨울'<div class="muted" style="font-size:12px">모든 미션 완료</div></span><b>${winterThemeUnlocked()?'획득 완료':'🔒'}</b></div></div>
 <button class='pri' style='width:100%;padding:11px;font-weight:700;margin-top:12px' onclick='hideRules()'>닫기</button></div></div>`;
}
function renderStart(){
 const cards=Object.entries(MODES).map(([k,m])=>{
  const on=MODE===k,deckN=k==='easy'?CARDS.length-EASY_OUT.size:CARDS.length;
  return `<button class="modecard${on?' picked':''}" onclick="setMode('${k}')">
   <div class="bar"><b style="font-size:19px;${on?'color:var(--acc)':''}">${m.name}</b>${m.tag?`<span class="modetag${on?' on':''}">${m.tag}</span>`:''}</div>
   <div class="muted" style="margin:5px 0 9px">${m.desc}</div>
   <div class="moderow"><span class="muted">도시 붕괴도</span><b>${m.start}에서 시작 · ${m.max}이면 패배</b></div>
   <div class="moderow"><span class="muted">위기 카드</span><b>${k==='easy'?CARDS.length+'장 중 '+deckN+'장 사용':CARDS.length+'장 전부 사용'} · 매 라운드 ${k==='hard'?2:1}장 추첨</b></div>
   <div class="moderow"><span class="muted">예상 호흡</span><b>${m.rounds}</b></div>
   ${(()=>{const r=readRecords()[k];return r&&(r.win||r.lose)?`<div class="moderow"><span class="muted">내 기록</span><b>${r.win}승 ${r.lose}패${r.best!==null?' · 최단 승리 '+r.best+'라운드':''}</b></div>`:''})()}
  </button>`;
 }).join('');
 const sv=readSave(),sg=sv?sv.G:null;
 const resume=sg?`<div class="card" style="margin-bottom:12px"><div class="bar"><b>이어하기</b><span class="muted">${MODES[sg.mode].name} · ${sg.round}라운드 · 붕괴도 ${sg.collapse}/${sg.maxCollapse}</span></div>
  <div class="muted" style="margin:6px 0 10px">${sg.players.map(p=>p.name).join(' · ')}</div>
  <div class="row"><button class="pri" style="flex:2;padding:11px;font-weight:700" onclick="resumeGame()">이어서 플레이</button><button style="flex:1" onclick="deleteSave()">저장 삭제</button></div></div>`:'';
 const dDate=dailyDate(),dFixed=CH.find(c=>c.k===dailyFixed(dDate)),dRec=readDaily()[dDate];
 const dailyCard=`<div class="card" style="margin-bottom:12px;border:2px solid var(--acc)">
  <div class="bar"><b>🏙️ 오늘의 도시</b><span class="muted">${+dDate.slice(5,7)}월 ${+dDate.slice(8)}일 · 연속 도전 ${dailyStreak()}일</span></div>
  <div style="margin:7px 0 11px">오늘의 고정 추적자: <b>${dFixed.name}</b> <span class="muted">(매일 자정에 바뀝니다)</span></div>
  <div class="bar"><span class="muted" style="font-size:12px">오늘 기록: ${dRec?`${dRec.win?'승리':'패배'} · ${dRec.round}라운드 · ${dRec.party.join('/')}`:'아직 없음'}</span><span class="row"><button style="padding:9px 14px;font-weight:700" onclick="showDailyWhat()">❓ 오늘의 도시란?</button><button style="padding:9px 14px;font-weight:700" onclick="showDailyCal()">📅 달력</button><button class="pri" style="padding:9px 16px;font-weight:700" onclick="startDaily()">진입하기</button></span></div></div>`;
 const evDays=Math.ceil((new Date('2027-01-31T00:00:00Z')-new Date(dDate+'T00:00:00Z'))/86400000);
 const eventCard=eventActive()?`<div class="card" style="margin-bottom:12px;border:2px solid #3a7bd5;cursor:pointer" onclick="showEvent()">
  <div class="bar"><b style="color:#3a7bd5;font-size:18px">❄️ 도시의 겨울</b><span class="muted">종료까지 ${evDays}일 남음</span></div>
  <div style="margin:7px 0 11px;color:var(--ink)">도시에도 또 한 번 겨울이 찾아왔습니다. 이지·노멀·하드 모드에 특수 균열(🔵)과 특수 위기 카드 \'벽난로의 온기\', \'얼음길\'이 새로 등장합니다. 미션을 완료하면 이벤트 한정 칭호 2종과 이벤트 한정 테마 '도시의 겨울'을 얻을 수 있습니다.<br>(이벤트 기간: 2027년 1월 1일 ~ 2027년 1월 31일)</div>
  </div>`:'';
 const ach0=readAch(),ctx0=achCtxOf(readRecords());
 const vis0=ACH.filter(a=>a.cat!=='특수/이벤트'||dailyDate()>='2027-01-01');
 const done0=vis0.filter(a=>achDone(a,ach0,ctx0)).length;
 const title0=ach0.title?(ACH.find(a=>a.id===ach0.title)||{}).name:null;
 let nick='시민';try{nick=localStorage.getItem('sc-nick')||'시민'}catch(e){}
 const profile=`<aside class="card profilecard" style="border:2px solid var(--acc)">
  <img src="${profileImg()}" alt="프로필" title="눌러서 프로필 사진 바꾸기" style="width:110px;height:110px;border-radius:50%;object-fit:cover;cursor:pointer" onclick="showPhotoPick()">
  <div style="font-size:20px;font-weight:800;cursor:pointer" title="눌러서 닉네임 바꾸기" onclick="editNick()">${nick}</div>
  <div style="color:var(--acc);font-weight:700">${title0?'「'+title0+'」':'대표 칭호 없음'}</div>
  <button class="pri" style="padding:10px 26px;font-weight:700" onclick="showAch()">🏆 업적</button>
 </aside>`;
 return resume+`<div class="maingrid">${profile}<div class="mainright">${eventCard}${dailyCard}</div></div>`+`<div class="card" style="border:2px solid var(--acc)"><div class="modegrid">${cards}</div>
  <b style="display:block;margin-top:16px">추적자 인원</b>
  <div class="row" style="margin-top:7px">${[2,3,4,5,6].map(n=>`<button class="${START.count===n?'pri':''}" style="flex:1" onclick="START.count=${n};render()">${n}인</button>`).join('')}</div>
  <button class="pri" ${START.count?'':'disabled'} style="width:100%;margin-top:16px;padding:13px;font-weight:700;font-size:15px" onclick="SEL={count:START.count,picks:Array(START.count).fill(null),mode:MODE};render()">${START.count?`${MODES[MODE].name} · ${START.count}인으로 추적자 고르기`:'인원을 선택해주세요'}</button></div>`;
}
function renderSel(){
 const n=SEL.picks.filter(Boolean).length,full=n>=SEL.count,cols=SEL.count>=4?3:SEL.count;
 const slots=Array.from({length:SEL.count},(_,i)=>{
  const k=SEL.picks[i];
  if(!k)return `<div class="slot empty"><div class="sm muted">추적자 ${i+1} · ${i+1}번째 행동</div><div class="slot-name muted">아래에서 선택</div></div>`;
  return `<div class="slot"><div class="sm muted">추적자 ${i+1} · ${i+1}번째 행동</div><div class="slot-name">${CH.find(c=>c.k===k).name}</div><div class="ops"><button ${i===0?'disabled':''} onclick="selMove(${i},-1)">◀ 앞으로</button><button ${i===SEL.count-1?'disabled':''} onclick="selMove(${i},1)">뒤로 ▶</button>${SEL.fixed===k?`<button disabled>🔒 고정</button>`:`<button onclick="selToggle('${k}')">✕ 해제</button>`}</div></div>`;
 }).join('');
 return `<div class="card"><div class="bar"><b>${SEL.daily?'🏙️ 오늘의 도시 · ':''}추적자 선택 <span class="muted">${n} / ${SEL.count}명</span></b><span class="row"><button class="pri" onclick="selRandom()">랜덤 선택</button><button class="pri" onclick="selClear()">전체 해제</button><button class="pri" onclick="SEL=null;render()">메인 화면으로</button></span></div><div class="slots" style="grid-template-columns:repeat(${cols},1fr)">${slots}</div>${SEL.msg?`<div class="selmsg">${SEL.msg}</div>`:''}</div>`+
 `<div class="sgrid">`+CH.map(c=>{
  const idx=SEL.picks.indexOf(c.k),picked=idx>=0;
  return `<div class="card${picked?' picked':''}" onclick="if(!event.target.closest('button'))selToggle('${c.k}')">${picked?`<div class="ord">${idx+1}</div>`:''}<div class="ph">
  <img
    src="${imgOf(c.k)}"
    alt="${c.name}"
    loading="lazy"
    onerror="this.style.display='none'; this.parentNode.classList.add('no-image')"
  >
  <span class="img-fallback">${c.name}</span>
</div>
 <div class="nm2">${c.name}</div>
 <div class="sm">${c.pos}</div>
 <div class="sm">운용 난이도: ${c.diff}</div>
 <div class="line">${c.line||''}</div>
 <div class="pick"><button onclick="showSelInfo('${c.k}')">ⓘ 정보</button><button class="${picked?'':'pri'}" ${SEL.fixed===c.k||(SEL.daily&&c.k==='writer')?'disabled':''} onclick="selToggle('${c.k}')">${SEL.fixed===c.k?'🔒 고정':SEL.daily&&c.k==='writer'?'제외':picked?'해제':'선택'}</button></div></div>`;
 }).join('')+`</div>`+
 `<div class="selfoot"><button class="pri" ${full?'':'disabled'} onclick="SEL.confirm=true;render()">${full?'선택 완료':`선택 완료 (${n} / ${SEL.count}명)`}</button></div>`+
 (SEL.confirm?confirmHtml():'');
}

function render(){
 const tl=document.getElementById('title-line');
 const trBtn=document.getElementById('transfer-btn');if(trBtn)trBtn.style.display=G?'none':'';
 const thBtn=document.getElementById('theme-btn');if(thBtn)thBtn.style.display=G?'none':'';
 if(tl)tl.style.display='none';
 if(G&&G.stats)G.stats.peak=Math.max(G.stats.peak,G.collapse);
 saveGame();
 const app=document.getElementById('app');
 const rbtn=document.getElementById('rb');if(rbtn)rbtn.style.display=G?'':'none';
 const sbtn=document.getElementById('surrender-btn');if(sbtn)sbtn.style.display=G&&!G.over?'':'none';
 if(!G){
  app.innerHTML=SEL?renderSel():renderStart()+updHtml()+footHtml();
  return;
 }
 const p=cur(),pct=Math.min(100,G.collapse/G.maxCollapse*100),here=A(p.loc);
 let h=`<div class="card"><div class="bar"><span>${G.round}라운드 <span class='muted'>· ${G.daily?'🏙️ 오늘의 도시 · ':''}${MODES[G.mode].name}</span></span><span>도시 붕괴도 <b${G.collapse>=G.maxCollapse*2/3?" style='color:#e5484d'":''}>${G.collapse}</b> / ${G.maxCollapse}</span></div><div class="gauge${G.collapse>=G.maxCollapse*5/6?' danger':''}"><i style="width:${pct}%"></i></div>
 <div class="muted">🃏 ${(G.cards&&G.cards.length)?G.cards.map(c=>`${c.name} — ${c.desc}`).join('<br>🃏 ')+(G.fx.note?`<br>→ <b>${G.fx.note}</b>`:''):'선택 중'}</div>${dbgHtml()}</div><div class='wrap'><div class='map'>`;
 AREAS.forEach(ar=>{
  const a=A(ar.n),isHere=p.loc===ar.n,adj=!G.over&&!G.choice&&G.moveMode&&canMove(p,ar.n);
  const cr=a.cracks.length?a.cracks.map(c=>c.blue?'🔵':c.weak?'🟡':'🔴').join(''):'';
  const toks=G.players.filter(q=>q.loc===ar.n).map(q=>`<span class="tok${q===p?' cur':''}${q.abnormal?' ab':''}">${G.fx.sync===q.id?'🔗':''}${G.fx.noAbil===q.id?'🔇':''}${q.ab?'🔀':''}${q.name}</span>`).join('');
  h+=`<div class="hw${isHere?' here':''}${adj?' adj':''}" style="left:${ar.x}%;top:${ar.y}%"><button class="hx" ${adj?`onclick="doMove(${ar.n})"`:'disabled'}><i style="background:${AREAS[idOf(ar.n)-1].c}"><b>${EMO(ar.n)}<br>${SIDE(ar.n)}</b><span>${cr}${G.fx.sealed===ar.n?'🚫':''}${G.fx.cut&&(G.fx.cut===ar.n||ar.n===7)?'✂️':''}${G.fx.resist===ar.n?'🪨':''}${G.fx.distrust===ar.n?'🌫️':''}${G.fx.swapMap&&G.fx.swapMap.includes(ar.n)?'🔀':''}${G.ward&&G.ward[ar.n]?'🛡':''}</span><span>${toks}</span></i></button></div>`;
 });
 h+=`</div>${sideHtml()}</div><div class='card acts'><div class='bar'><b style='font-size:17px'>${p.name}</b><span style='font-size:15px'>${EMO(p.loc)} ${SIDE(p.loc)}</span></div>
 <div class="bar"><span>🧠 SAN ${sanH(p)}/${p.max}${p.abnormal?' (이상)':''}</span><span>⚡ ACT ${p.act}/${p.act0}</span></div>
 <div class="muted" style="margin:4px 0 8px">${p.ab&&p.ab!==p.k?`🔀능력: ${ABN[p.ab]} `:''}${p.spot?'🔦스포트라이트 ':''}${p.armD?'🎯즉시 제거 대기 ':''}${p.armP?'✈️공중 지원 대기 ':''}${p.armT?'🔍탐정의 직감 대기 ':''}${p.armM?'🔁금기된 기억 대기 ':''}${p.arm?'🪄데우스 대기 ':''}${p.supplied?'📦보급 ':''}${p.k==='pilot'&&p.stay>=2&&p.loc===p.last?'⏳역마살 -1 ':''}${G.moveMode?'🟢 이동할 지역을 눌러주세요':''}</div><div class="row">`;
 const canAnyMove=AREAS.some(ar=>canMove(p,ar.n));
 const mvCosts=adjOf(p.loc).map(n=>moveCost(p,n));
 const mvTxt=Math.min(...mvCosts)===Math.max(...mvCosts)?`${mvCosts[0]} ACT 소모`:`${Math.min(...mvCosts)}~${Math.max(...mvCosts)} ACT 소모`;
 h+=`<button class="${G.moveMode?'pri':''}" ${canAnyMove?'':'disabled'} onclick="toggleMove()">🟢 이동<small>${mvTxt}</small></button>`;
 here.cracks.forEach(c=>{
  if(c.blue)h+=`<button class="pri" ${p.act<1||c.tried.includes(p.id)?'disabled':''} onclick="doBlue(${c.id})">🔵 특수 균열 판정<small>1 ACT 소모 · 5·6 성공 시 SAN +2</small></button>`;
  else if(p.armD)h+=`<button class="pri" ${p.act<2?'disabled':''} onclick="doInstant(${c.id})">🎯 ${c.weak?'약화':'일반'} 즉시 제거<small>2 ACT 소모 · SAN 1 감소</small></button>`;
  else h+=`<button class="pri" ${p.act<1||G.judged.has(c.id)||!canJudge(p.loc)?'disabled':''} onclick="doJudge(${p.loc},${c.id})">${c.weak?'🟡 약화된':'🔴 일반'} 균열 소멸 판정<small>1 ACT 소모</small></button>`;
 });
 if(rem(p))AREAS.forEach(ar=>{if(ar.n!==p.loc)A(ar.n).cracks.filter(c=>!c.blue).forEach(c=>{const k=remoteCost(p,ar.n);h+=`<button ${p.act<k||G.judged.has(c.id)||!canJudge(ar.n)?'disabled':''} onclick="doJudge(${ar.n},${c.id})">✈️ ${SIDE(ar.n)} ${c.weak?'🟡 약화된':'🔴 일반'} 균열 소멸 판정<small>${k} ACT 소모</small></button>`})});
 G.players.forEach(q=>{
  if(p.k==='stranger'||(q.k==='stranger'&&q.abnormal)||q===p||!canSR(q.loc)||(q.loc!==p.loc&&!rem(p)))return;
  const k=costSup(p,q);h+=`<button ${G.fx.noSupport||p.act<k||q.san>=q.max?'disabled':''} onclick="doSup(${q.id})">💉 지원: ${q.name}<small>${k} ACT 소모 · 대상 SAN 1 회복</small></button>`;
 });
 if(!canAbil(p))h+=`<button disabled>🔇 능력 사용 불가 (잘못된 얼굴)</button>`;
 else if(!p.used){
  if(ab(p)==='surgeon')G.players.filter(q=>q.loc===p.loc).forEach(q=>{h+=`<button ${q.san>=q.max?'disabled':''} onclick="doAbility(${q.id})">✨ 응급 치료: ${q.id===p.id?'본인':q.name}<small>대상 SAN 1 회복</small></button>`});
  else h+=`<button ${(ab(p)==='killer'&&!here.cracks.length)||(ab(p)==='detective'&&!here.cracks.length)||(ab(p)==='stranger'&&!here.cracks.length)||(ab(p)==='investor'&&G.fx.lock)?'disabled':''} onclick="doAbility(0)">✨ ${ABN[ab(p)]}${ab(p)==='investor'&&G.fx.lock?' (엇갈린 신호로 무효)':''}</button>`;
 }
 if(p.arm||p.armD||p.armP||p.armT||p.armM)h+=`<button onclick='cancelAbility()'>↩ 능력 사용 취소</button>`;
 if(p.k!=='surgeon')h+=`<button ${p.san>=p.max||G.fx.noRestHeal||!canSR(p.loc)?'disabled':''} onclick='doRest()'>💤 휴식<small>본인 SAN 1 회복 · 턴 종료</small></button>`;
 h+=`<button onclick="doEnd()">턴 종료</button></div></div>`;
 h+=`<div class="card"><div class="log">${G.log.slice(0,12).map(t=>`<div>${t}</div>`).join('')}</div></div>`;
 if(G.pop.length)h+=popHtml(G.pop[0]);else if(G.choice)h+=`<div class="over"><div class="card"><h3>플롯 비틀기${G.choice.need>1?` (${G.choice.kept.length+1}/${G.choice.need})`:''}</h3><p class="muted">이번 라운드에서 발동할 위기 카드를 선택해주세요${G.choice.kept.length?`<br>이미 고른 카드: <b>${G.choice.kept.map(c=>c.name).join(', ')}</b>`:''}</p>${G.choice.cards.map((c,i)=>`<p><button class="pri" onclick="pickCard(${i})">${c.name}</button><br><span class="muted">${c.desc}</span></p>`).join('')}</div></div>`;
 if(!G.pop.length&&!G.choice&&G.sac)h+=sacHtml();
 if(!G.pop.length&&!G.choice&&!G.sac&&G.det)h+=detHtml();
 if(!G.pop.length&&G.over)h+=overHtml();
 if(!G.pop.length&&!G.choice&&!G.sac&&!G.det&&!G.over){
  const key=G.round+':'+G.turn;

  if(G.shown!==key){
    G.shown=key;

    const toastId=`toast-${G.round}-${G.turn}`;

    h+=`<div class='toast' id='${toastId}'>
      <div>
        <small>${G.round}라운드</small><br>
        <b>${p.name}</b>의 턴
      </div>
    </div>`;

    setTimeout(()=>{
      const t=document.getElementById(toastId);
      if(t)t.remove();
    },1500);
  }
}
 app.innerHTML=h;rollAnim();
}
render();

const THEME_KEY='sc-theme';
const THEMES=[
 {k:'light',name:'도시의 낮',icon:'☀️',desc:'아이보리와 버건디'},
 {k:'dark',name:'도시의 밤',icon:'🌙',desc:'짙은 갈색과 주황'},
 {k:'auto',name:'도시의 하루',icon:'🌓',desc:'기기 설정을 따라가요'},
 {k:'winter',name:'도시의 겨울',icon:'❄️',desc:'밝은 파랑과 흰색 · 겨울 이벤트 미션 완료 보상'},
];
function curTheme(){try{return localStorage.getItem(THEME_KEY)||'auto'}catch(e){return 'auto'}}

let snowCv=null,snowFlakes=[],snowRaf=0;
function updateSnow(){
 const winter=document.documentElement.getAttribute('data-theme')==='winter';
 if(winter&&!snowCv){
  snowCv=document.createElement('canvas');
  snowCv.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:1';
  document.body.appendChild(snowCv);
  const ctx=snowCv.getContext('2d');
  const resize=()=>{snowCv.width=innerWidth;snowCv.height=innerHeight;
   const n=Math.round(200*innerWidth/1008);
   snowFlakes=Array.from({length:n},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:(1+Math.random()*2.2)*1.7,s:(.3+Math.random()*.7)*1.4,ph:Math.random()*6.28}));};
  resize();addEventListener('resize',resize);
  const tick=t=>{if(!snowCv)return;ctx.clearRect(0,0,snowCv.width,snowCv.height);ctx.fillStyle='rgba(255,255,255,1)';
   snowFlakes.forEach(f=>{f.y+=f.s;f.x+=Math.sin(t/1600+f.ph)*.25;if(f.y>snowCv.height+4){f.y=-4;f.x=Math.random()*snowCv.width}
   ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,6.29);ctx.fill();});
   snowRaf=requestAnimationFrame(tick);};
  snowRaf=requestAnimationFrame(tick);
 }else if(!winter&&snowCv){cancelAnimationFrame(snowRaf);snowCv.remove();snowCv=null;snowFlakes=[]}
}
function applyTheme(){const t=curTheme();if(t==='auto')document.documentElement.removeAttribute('data-theme');else document.documentElement.setAttribute('data-theme',t);updateSnow()}
function setTheme(k){try{localStorage.setItem(THEME_KEY,k)}catch(e){}applyTheme();render();showTheme()}
function showTheme(){
 const cur=curTheme();
 document.getElementById('modal').innerHTML=`<div class="over" onclick="if(event.target===this)hideRules()"><div class="card" style="max-width:380px;width:100%"><h3 style="margin:0 0 12px">테마</h3>
 ${THEMES.filter(t=>t.k!=='winter'||dailyDate()>='2027-01-01').map(t=>{t={...t,locked:t.k==='winter'&&!winterThemeUnlocked()};return `<button ${t.locked?'disabled':''} onclick="setTheme('${t.k}')" style="display:block;width:100%;text-align:left;padding:11px 14px;margin-bottom:8px;border-radius:11px;border:2px solid ${cur===t.k?'var(--acc)':'var(--line)'};opacity:${t.locked?.55:1}"><b>${t.icon} ${t.name}</b>${cur===t.k?' <span style="color:var(--acc)">● 사용 중</span>':''}<div class="muted" style="font-size:12px;margin-top:2px">${t.locked?'🔒 '+t.desc:t.desc}</div></button>`}).join('')}
 <button class="pri" style="width:100%;padding:10px;font-weight:700" onclick="hideRules()">닫기</button></div></div>`;
}
function dailyStreak(){
 const rec=readDaily();let d=new Date(dailyDate()+'T00:00:00Z'),n=0;
 if(!rec[d.toISOString().slice(0,10)])d=new Date(d-86400000);
 while(rec[d.toISOString().slice(0,10)]){n++;d=new Date(d-86400000)}
 return n;
}
function showDailyWhat(){
 document.getElementById('modal').innerHTML=`<div class="over" onclick="if(event.target===this)hideRules()"><div class="card" style="max-width:420px;width:100%"><h3 style="margin:0 0 10px">🏙️ 오늘의 도시란?</h3>
 <div style="font-size:14px;line-height:1.7">'오늘의 도시'는 매일 자정에 바뀌는 일일 챌린지입니다.<br>· 노멀 모드 3인으로 진행됩니다.<br>· 고정 추적자 1명이 정해져 있고, 나머지 2명은 자유롭게 고를 수 있습니다.<br>· 균열 발생과 위기 카드 순서가 모든 플레이어에게 동일합니다.<br>· 재도전할 수 있지만, 첫 도전 결과만 대표 기록으로 남습니다.<br>· 추적자 '작가'는 오늘의 도시에서 사용할 수 없습니다.</div>
 <div style="margin-top:14px;font-weight:700">효과음</div>
 <div style="display:flex;align-items:center;gap:10px;margin-top:6px"><span>🔈</span><input type="range" min="0" max="100" value="${Math.round(sfxVol()*100)}" style="flex:1" oninput="setSfxVol(this.value)"><span id="sfx-vol-label" style="min-width:42px;text-align:right">${Math.round(sfxVol()*100)}%</span></div>
 <button class="pri" style="width:100%;padding:10px;font-weight:700;margin-top:14px" onclick="hideRules()">닫기</button></div></div>`;
}
let CAL=null;
function showDailyCal(y,m,sel){
 const today=dailyDate();
 if(!CAL||y===undefined)CAL={y:+today.slice(0,4),m:+today.slice(5,7),sel:null};
 else CAL={y,m,sel:sel||null};
 const rec=readDaily(),wins=Object.values(rec).filter(r=>r.win).length;
 const first=new Date(Date.UTC(CAL.y,CAL.m-1,1)).getUTCDay();
 const days=new Date(Date.UTC(CAL.y,CAL.m,0)).getUTCDate();
 let cells='<div></div>'.repeat(first);
 for(let d=1;d<=days;d++){
  const key=CAL.y+'-'+String(CAL.m).padStart(2,'0')+'-'+String(d).padStart(2,'0');
  const r=rec[key];
  cells+=`<button onclick="showDailyCal(${CAL.y},${CAL.m},'${key}')" style="padding:6px 0;border-radius:9px;text-align:center;border:1px solid ${key===today?'var(--acc)':'var(--line)'};background:${CAL.sel===key?'var(--line)':'var(--card)'}"><div style="font-size:13px">${d}</div><div style="font-size:13px;height:16px">${r?(r.win?'🏆':'💀'):'·'}</div></button>`;
 }
 const r=CAL.sel&&rec[CAL.sel];
 const det=!CAL.sel?'날짜를 누르면 그날 기록이 여기에 떠요.'
  :r?`<b>${CAL.sel}</b> · ${r.win?'승리':'패배'} · ${r.round}라운드<br>파티: ${r.party.join('/')}`
  :`<b>${CAL.sel}</b> · 아직 도전하지 않은 날이에요.`;
 const pm=CAL.m===1?[CAL.y-1,12]:[CAL.y,CAL.m-1],nm=CAL.m===12?[CAL.y+1,1]:[CAL.y,CAL.m+1];
 document.getElementById('modal').innerHTML=`<div class="over" onclick="if(event.target===this)hideRules()"><div class="card" style="max-width:400px;width:100%">
 <div class="bar" style="align-items:center"><button onclick="showDailyCal(${pm[0]},${pm[1]})">◀</button><b>${CAL.y}년 ${CAL.m}월</b><button onclick="showDailyCal(${nm[0]},${nm[1]})">▶</button></div>
 <div class="muted" style="text-align:center;margin-top:6px">연속 도전 ${dailyStreak()}일 · 통산 승리 ${wins}일</div>
 <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:12px;text-align:center;font-size:12px" class="muted"><span>일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span>토</span></div>
 <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:4px">${cells}</div>
 <div style="margin-top:10px;border:1px solid var(--line);border-radius:10px;padding:10px;font-size:13px" class="muted">${det}</div>
 <button class="pri" style="width:100%;padding:10px;font-weight:700;margin-top:12px" onclick="hideRules()">닫기</button></div></div>`;
}
applyTheme();


let AC=null;
function sfxVol(){try{return parseFloat(localStorage.getItem('sc-sfx-vol')||'0.8')}catch(e){return .8}}
function sfxTone(f0,f1,dur,type,vol,delay){
 try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
 const t=AC.currentTime+(delay||0),o=AC.createOscillator(),g=AC.createGain(),lp=AC.createBiquadFilter();
 lp.type='lowpass';lp.frequency.value=900;o.type=type;
 o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+dur);
 g.gain.setValueAtTime(vol*sfxVol(),t);g.gain.exponentialRampToValueAtTime(.001,t+dur);
 o.connect(g).connect(lp).connect(AC.destination);o.start(t);o.stop(t+dur);}catch(e){}
}
function sfxNoise(dur,vol,freq,delay){
 try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
 const t=AC.currentTime+(delay||0),buf=AC.createBuffer(1,AC.sampleRate*dur,AC.sampleRate),d=buf.getChannelData(0);
 for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);
 const s=AC.createBufferSource();s.buffer=buf;
 const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=freq;
 const g=AC.createGain();g.gain.value=vol*sfxVol();
 s.connect(bp).connect(g).connect(AC.destination);s.start(t);}catch(e){}
}
function sfx(kind){
 if(kind==='click'){sfxNoise(.05,.12,700);sfxTone(320,240,.06,'triangle',.05)}
 else if(kind==='card'){sfxNoise(.22,.16,1400);sfxNoise(.16,.1,900,.08)}
 else if(kind==='dice'){[0,.11,.22,.34].forEach((d,i)=>{sfxNoise(.05,.14-i*.02,600,d);sfxTone(200-i*15,140,.05,'triangle',.04,d)})}
 else if(kind==='crack'){sfxTone(620,170,.32,'triangle',.09);sfxNoise(.18,.08,1800,.02);sfxTone(940,260,.22,'sine',.045,.05)}
 else if(kind==='seal'){sfxTone(392,587,.28,'triangle',.09);sfxTone(587,880,.4,'sine',.055,.08)}
 else if(kind==='success'){sfxTone(440,440,.24,'triangle',.09);sfxTone(554,554,.34,'triangle',.08,.13)}
 else if(kind==='great'){[440,554,659,880].forEach((f,i)=>sfxTone(f,f,.34,'triangle',.08,i*.11))}
 else if(kind==='fail'){sfxTone(220,165,.45,'triangle',.09);sfxNoise(.15,.05,500,.02)}
 else if(kind==='lose'){[330,294,262,196].forEach((f,i)=>sfxTone(f,f,.65,'triangle',.085,i*.26))}
 else if(kind==='win'){[262,330,392,523].forEach((f,i)=>sfxTone(f,f,.6,'triangle',.09,i*.22))}
}
document.addEventListener('click',e=>{if(e.target.closest('button'))sfx('click')});

const bgm=new Audio('audio/bgm.mp3');bgm.loop=true;
try{bgm.volume=parseFloat(localStorage.getItem('sc-bgm-vol')||'0.35')}catch(e){bgm.volume=.35}
function bgmStart(){bgm.play().catch(()=>{})}
bgmStart();
document.addEventListener('pointerdown',bgmStart);
function showBgm(){
 const v=Math.round(bgm.volume*100);
 document.getElementById('modal').innerHTML=`<div class="over" onclick="if(event.target===this)hideRules()"><div class="card" style="max-width:360px;width:100%"><h3 style="margin:0 0 12px">음량 조절</h3>
 <div style="font-weight:700">배경음악</div>
 <div style="display:flex;align-items:center;gap:10px;margin-top:6px"><span>🔈</span><input type="range" min="0" max="100" value="${v}" style="flex:1" oninput="setBgmVol(this.value)"><span id="bgm-vol-label" style="min-width:42px;text-align:right">${v}%</span></div>
 <div style="margin-top:14px;font-weight:700">효과음</div>
 <div style="display:flex;align-items:center;gap:10px;margin-top:6px"><span>🔈</span><input type="range" min="0" max="100" value="${Math.round(sfxVol()*100)}" style="flex:1" oninput="setSfxVol(this.value)"><span id="sfx-vol-label" style="min-width:42px;text-align:right">${Math.round(sfxVol()*100)}%</span></div>
 <button class="pri" style="width:100%;padding:10px;font-weight:700;margin-top:14px" onclick="hideRules()">닫기</button></div></div>`;
}
function setSfxVol(v){try{localStorage.setItem('sc-sfx-vol',v/100)}catch(e){}
 const l=document.getElementById('sfx-vol-label');if(l)l.textContent=v+'%';sfx('click')}
function setBgmVol(v){bgm.volume=v/100;try{localStorage.setItem('sc-bgm-vol',bgm.volume)}catch(e){}
 const l=document.getElementById('bgm-vol-label');if(l)l.textContent=v+'%';bgmStart()}
