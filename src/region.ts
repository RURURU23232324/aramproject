import shapes from './map-data.json';
import './region.css';

const places = ['염치읍','배방읍','송악면','탕정면','음봉면','둔포면','영인면','인주면','선장면','도고면','신창면','온양 동지역'] as const;
const groups = ['생활시설 전체','응급실','약국','복지관','문화시설'] as const;
const counts: number[][] = [
  [43,510,30,309,138,175,46,54,20,44,120,897],
  [0,0,0,0,0,0,0,0,0,0,0,2],
  [1,31,1,15,6,8,1,3,0,2,6,65],
  [0,1,0,1,1,0,1,0,0,1,0,2],
  [0,2,0,1,1,1,0,0,0,1,0,2]
];
const descriptions = ['교육·보건·문화·교통 등 30종의 생활서비스시설', '응급실을 갖춘 병원', '영업 중으로 등록된 약국', '시청 자료에서 확인한 복지관 사례', '공공 문화시설 사례'];
const sources = [
  'https://www.cni.re.kr/main/contents/report/down?docId=1024CO0009&gcd=BB0000004904&projectType=8&seq=1#page=38',
  'https://www.asancm.co.kr/customer-guide/directions/',
  'https://www.data.go.kr/data/3078534/fileData.do',
  'https://www.asan.go.kr/main/cms/?no=520',
  'https://www.asan.go.kr/main/cms/?no=501'
];
const centers: Record<string,[number,number]> = {'염치읍':[248,185],'배방읍':[363,286],'송악면':[266,362],'탕정면':[360,207],'음봉면':[330,135],'둔포면':[324,51],'영인면':[236,92],'인주면':[146,126],'선장면':[121,216],'도고면':[165,302],'신창면':[192,244],'온양':[279,260]};
const core = new Set(['배방읍','탕정면','온양 동지역']);
const options = places.map(p=>`<option>${p}</option>`).join('');
const mapPaths=shapes.map(shape=>{const name=shape.name==='온양'?'온양 동지역':shape.name; const xy=centers[shape.name]; return `<g class="town ${shape.core?'town-core':''}" data-place="${name}" role="button" tabindex="0" aria-label="${name}" aria-pressed="false"><path d="${shape.d}"></path><text x="${xy[0]}" y="${xy[1]}" text-anchor="middle">${name==='온양 동지역'?'온양':name}</text><text class="town-count" x="${xy[0]}" y="${xy[1]+14}" text-anchor="middle"></text></g>`}).join('');

export const regionMarkup = `
<section class="village-section section" id="region"><div class="section-kicker"><span>02 / LOCAL CONNECTION</span><span>아산에서 시작하는 연결</span></div>
<div class="local-stat"><div class="stat-intro"><span>● 지역 데이터</span><h3>숫자로 보는 아산</h3><a href="#atlas-evidence">자료와 기준 ↓</a></div><div><p>아산의 65세 이상 주민</p><strong>60,401<small>명</small></strong><span>2026년 11월 · 주민등록인구의 16.4%</span><a href="https://www.asan.go.kr/stat/main/index.php?m_cd=50&amp;m_mode=view&amp;pds_no=2026120113095046820&amp;PageNo=1" target="_blank" rel="noopener">아산시 인구 자료 ↗</a></div><div><p>선장면의 65세 이상 비율</p><strong>56.6<small>%</small></strong><span>2026년 11월 · 같은 달 탕정면 5.0%</span><a href="https://www.asan.go.kr/stat/main/index.php?m_cd=50&amp;m_mode=view&amp;pds_no=2026120113095046820&amp;PageNo=1" target="_blank" rel="noopener">읍면동별 인구 자료 ↗</a></div><div><p>온양 동지역·배방·탕정의 시설 비중</p><strong>71.9<small>%</small></strong><span>2026년 공고 기본계획 · 생활시설 30종</span><a href="https://www.cni.re.kr/main/contents/report/down?docId=1024CO0009&amp;gcd=BB0000004904&amp;projectType=8&amp;seq=1#page=38" target="_blank" rel="noopener">시설 분포 자료 ↗</a></div></div>
<p class="stat-note">인구 통계만으로 개인의 고립이나 시설 접근성을 판단할 수 없습니다. 실제 필요는 현장 조사로 확인해야 합니다.</p>
<div class="local-heading" id="village"><div><p class="eyebrow">아람의 마을별 생활 안내</p><h2>같은 질문에도,<br><span class="serif-accent">마을마다 다른 답을.</span></h2></div><p>“어디에 도움을 물어보면 될까?” 사는 마을과 하고 싶은 일을 고르면 기관과 교통편을 확인할 수 있습니다. 송악면 강당리와 도고면 기곡1리로 체험해 보세요.</p></div>
<div class="village-controls"><label>출발 마을<select id="village-select"><option value="songak">송악면 강당리</option><option value="dogo">도고면 기곡1리</option></select></label><label>하고 싶은 일<select id="purpose-select"><option value="welfare">복지 상담·신청</option><option value="culture">문화시설 방문</option></select></label></div>
<div class="guide-card"><div class="guide-head"><div><span id="guide-origin"></span><h3 id="guide-name"></h3><p id="guide-address"></p></div><a id="guide-phone" href="#"></a></div><div class="guide-body"><div class="guide-question"><strong>전화로 이렇게 물어보세요</strong><p id="guide-question"></p></div><div class="guide-columns"><div><h4>미리 챙길 것</h4><p id="guide-prepare"></p></div><div><h4 id="guide-transport-title"></h4><p id="guide-transport"></p><a id="guide-transport-phone" href="#"></a></div></div><details id="plan-notes"><summary>막힌 점을 내 준비표에 적기</summary><p>이 탭에만 남는 메모예요. 선택하면 준비표에 추가됩니다.</p><div class="note-options"><label><input type="checkbox" value="이동이 어려워요"> 이동이 어려워요</label><label><input type="checkbox" value="준비물이 궁금해요"> 준비물이 궁금해요</label><label><input type="checkbox" value="일정이 안 맞아요"> 일정이 안 맞아요</label></div><label class="note-label">추가 메모 <textarea id="extra-note" rows="2" placeholder="더 물어볼 내용을 적어 주세요."></textarea></label></details><button class="guide-download" type="button">준비표 내려받기</button><p class="guide-disclaimer">예시 안내입니다. 실제 일정과 신청 조건은 기관에 확인해 주세요.</p><div class="guide-sources"><span>공식 안내 확인 2026.12.04</span><a id="guide-source" target="_blank" rel="noopener">기관 안내 ↗</a><a id="guide-traffic-source" target="_blank" rel="noopener">교통 공지 ↗</a></div></div></div>
</section>
<section class="atlas-section" id="map"><div class="section"><div class="local-heading atlas-heading"><div><p class="eyebrow">아산 생활지도</p><h2>시설이 모인 곳과<br><span class="serif-accent">손길이 먼저 닿아야 할 곳.</span></h2></div><p>시설 수를 비교하기 위한 지도입니다. 온양 동지역·배방읍·탕정면 밖 9개 읍·면은 아람이 정한 초기 기획 대상이며, 실제 이동시간이나 개인의 접근성을 뜻하지 않습니다.</p></div><div class="atlas-card"><div class="atlas-filters" role="group" aria-label="지도에 표시할 시설">${groups.map((g,i)=>`<button type="button" data-group="${i}" aria-pressed="${i===0}">${g}</button>`).join('')}</div><div class="atlas-layout"><div class="atlas-visual"><div class="atlas-top"><b>● 충청남도 아산시</b><span>읍·면·동별 분포</span></div><svg viewBox="54 -4 391 458" role="group" aria-label="아산시 읍면동별 시설 분포. 지역을 선택하면 상세 정보가 표시됩니다.">${mapPaths}</svg><div class="atlas-legend"><span><i></i> 시설 집중권</span><span><i></i> 집중권 밖 · 기획 대상</span></div></div><div class="atlas-detail"><label>지역 선택<select id="atlas-select"><option value="">아산시 전체</option>${options}</select></label><p class="atlas-label" id="atlas-label"></p><div class="atlas-number"><strong id="atlas-number"></strong>곳</div><p class="atlas-desc" id="atlas-desc"></p><div class="atlas-bar"><span></span></div><div class="atlas-breakdown" id="atlas-breakdown"></div><div class="atlas-callout" id="atlas-callout"></div><a id="atlas-source" href="#" target="_blank" rel="noopener">자료 출처 확인 ↗</a><details id="atlas-evidence"><summary>지도 기준과 출처</summary><p>인구 통계는 2026년 11월 말 주민등록인구 기준이며 외국인은 제외합니다. 생활시설 전체는 2026년 6월 공고 기본계획의 교육·보건·문화·교통 등 30종을 합산합니다. 응급실과 약국은 각 자료 기준일이 다르며 복지관·문화시설은 확인된 사례여서 전체 시설 수가 아닙니다. 행정 경계와 시설 수는 참고 페이지 자료에 따릅니다.</p><p>시설 수는 서비스 이용 가능 여부나 실제 이동시간을 뜻하지 않습니다. 방문 전 운영 여부를 확인해 주세요.</p></details></div></div></div></div></section>
<section class="local-solutions"><div class="section"><p class="eyebrow">아람의 지역 문제 풀이</p><h2>도움을 찾은 뒤,<br><span class="serif-accent">어디에서 막혔는지까지.</span></h2><div class="local-solution-grid"><article><span>✳</span><h3>우리 면에 약국이 없다면</h3><p>아산시 약국 자료에서 선장면은 0곳입니다. 생활지도에서 인접한 읍·면의 등록 수를 살펴볼 수 있습니다.</p><button type="button" id="show-seonjang">선장면 약국 살펴보기</button></article><article><span>▤</span><h3>안내문을 읽어도 막막하다면</h3><p>준비물과 문의처를 함께 확인할 수 있도록 돕는 기능을 계획하고 있습니다.</p><details><summary>안내문 예시 보기</summary><p>예시: 복지 상담을 원하시면 주소지 행정복지센터에 연락해 필요한 서류와 방문 시간을 확인해 주세요.</p></details></article><article><span>✓</span><h3>결국 집을 나서지 못했다면</h3><p>이동·서류·시간 중 어디에서 막혔는지 기록하고 다음에 물어볼 내용을 준비할 수 있습니다.</p><a href="#plan-notes" id="open-notes">막힌 점 기록해 보기</a></article></div></div></section>`;

const villageData = {
  songak: {village:'송악면 강당리',traffic:'마중택시',trafficText:'강당리는 2025년 7월 전담형 마중택시 시범 마을에 포함됐어요. 출발 전 지금도 이용할 수 있는지, 어디에서 타고 갈아타는지 확인하세요.',trafficPhone:'041-540-2923',trafficSource:'https://www.asan.go.kr/main/upload_data/m_ebook/o0xuk1yb.pdf#page=23',welfare:{name:'송악면 행정복지센터',address:'아산시 송악면 송악로 790',phone:'041-537-3611',question:'강당리에 살아요. 생활에 필요한 도움을 상담받고 싶은데, 어느 담당자에게 어떤 서류를 먼저 확인할까요?',prepare:'받고 싶은 도움을 한 줄 적고, 담당자에게 필요한 서류와 가능한 방문일을 확인해 두세요.',source:'https://www.asan.go.kr/town/songak/node/?menu=010300'},culture:{name:'외암민속마을 관광안내소',address:'아산시 송악면 외암민속길9번길 13-2 일원',phone:'041-540-2110',question:'강당리에서 외암민속마을에 가려고 해요. 적게 걸으면서 마을 해설을 들을 수 있는 코스가 있나요?',prepare:'방문 희망일과 함께 가는 인원을 적어 두세요. 입장 혜택과 필요한 신분증도 확인해 보세요.',source:'https://oeam.co.kr/main/index.php?m_id=31'}},
  dogo:{village:'도고면 기곡1리',traffic:'아산콜버스',trafficText:'기곡1리는 2025년 11월 아산콜버스 시범 권역에 포함됐어요. 오늘 이용 가능한 정류장과 돌아오는 편을 확인해 보세요.',trafficPhone:'041-530-6138',trafficSource:'https://www.asan.go.kr/main/cms/?m_mode=view&no=131&pds_no=2025102917123805707&tb_nm=city_news_notice',welfare:{name:'도고면 행정복지센터',address:'아산시 도고면 도고면로 91',phone:'041-537-3691',question:'기곡1리에 살아요. 복지 상담을 받을 수 있나요? 센터에 가기 전에 전화로 확인할 서류가 궁금해요.',prepare:'궁금한 지원 내용과 연락 가능한 시간을 적어 두세요. 방문이 필요하면 담당자와 접수 장소를 확인하세요.',source:'https://www.asan.go.kr/town/dogo/node/?menu=010300'},culture:{name:'옹기발효음식 전시체험관',address:'아산시 도고면 도고산로 810',phone:'041-549-0075',question:'기곡1리에서 옹기를 보러 가고 싶어요. 희망하는 날 전시를 볼 수 있나요? 만들기 체험도 예약할 수 있을까요?',prepare:'관람만 할지 체험도 할지 정해 보세요. 희망일·참여 인원·체험 비용을 전화로 확인하세요.',source:'https://culture.asan.go.kr/_culture/new/designer/skin/04/01.asp'}}
};

export function initRegion(): void {
  const byId = <T extends HTMLElement>(id:string) => document.getElementById(id) as T;
  document.querySelector<HTMLAnchorElement>('.stat-intro a')?.addEventListener('click',()=>{byId<HTMLDetailsElement>('atlas-evidence').open=true});
  const village=byId<HTMLSelectElement>('village-select'); const purpose=byId<HTMLSelectElement>('purpose-select');
  const updateGuide=()=>{const v=villageData[village.value as keyof typeof villageData]; const g=v[purpose.value as 'welfare'|'culture'];
    byId('guide-origin').textContent=`${v.village}에서 출발`; byId('guide-name').textContent=g.name; byId('guide-address').textContent=g.address;
    const phone=byId<HTMLAnchorElement>('guide-phone'); phone.textContent=g.phone; phone.href=`tel:${g.phone}`;
    byId('guide-question').textContent=`“${g.question}”`; byId('guide-prepare').textContent=g.prepare;
    byId('guide-transport-title').textContent=`오가는 길 · ${v.traffic}`; byId('guide-transport').textContent=v.trafficText;
    const traffic=byId<HTMLAnchorElement>('guide-transport-phone'); traffic.textContent=`교통 문의 ${v.trafficPhone}`; traffic.href=`tel:${v.trafficPhone}`;
    byId<HTMLAnchorElement>('guide-source').href=g.source; byId<HTMLAnchorElement>('guide-traffic-source').href=v.trafficSource;
  }; village.addEventListener('change',updateGuide); purpose.addEventListener('change',updateGuide); updateGuide();
  document.querySelector<HTMLButtonElement>('.guide-download')?.addEventListener('click',()=>{const notes=Array.from(document.querySelectorAll<HTMLInputElement>('.note-options input:checked')).map(c=>c.value); const text=[byId('guide-origin').textContent,byId('guide-name').textContent,byId('guide-address').textContent,byId('guide-phone').textContent,byId('guide-question').textContent,byId('guide-prepare').textContent,byId('guide-transport').textContent,`메모: ${notes.join(', ')} ${byId<HTMLTextAreaElement>('extra-note').value}`,'실제 일정과 신청 조건은 기관에 확인해 주세요.'].join('\n'); const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'})); const a=document.createElement('a');a.href=url;a.download='아람-마을-준비표.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
  let group=0; const select=byId<HTMLSelectElement>('atlas-select');
  const updateMap=()=>{const selected=select.value; const idx=places.indexOf(selected as typeof places[number]); const values=counts[group]; const total=values.reduce((a,b)=>a+b,0); const center=values.reduce((a,b,i)=>a+(core.has(places[i])?b:0),0);
    byId('atlas-label').textContent=descriptions[group]; byId('atlas-number').textContent=(idx<0?total:values[idx]).toLocaleString('ko-KR');
    const dates=['2026년 6월 공고 기본계획','2026년 12월 4일 기관 안내 확인','2026년 8월 27일 약국 현황','2026년 12월 4일 확인한 사례','2026년 12월 4일 확인한 사례'];
    byId('atlas-desc').textContent=`${idx<0?'아산시 전체':selected} · ${dates[group]} 기준. ${group>=3?'확인된 사례이며 전체 시설 목록이 아닙니다.':'운영 여부는 방문 전에 확인해 주세요.'}`;
    const bar=document.querySelector<HTMLElement>('.atlas-bar'); const fill=bar?.querySelector<HTMLElement>('span'); if(bar)bar.hidden=idx>=0; if(fill)fill.style.width=`${total?center/total*100:0}%`;
    byId('atlas-breakdown').innerHTML=idx<0?`<p>시설 집중권 <b>${center.toLocaleString()}곳</b></p><p>집중권 밖 <b>${(total-center).toLocaleString()}곳</b></p>`:`<p>선택 지역 <b>${selected}</b></p><p>권역 <b>${core.has(selected)?'시설 집중권':'집중권 밖'}</b></p>`;
    byId('atlas-callout').innerHTML=idx<0?'집중권 밖 9개 읍·면은 아람의 초기 기획 대상입니다. 실제 이동 여건과 주민의 필요는 추가 확인이 필요합니다.':core.has(selected)?'시설 집중권으로 분류한 지역입니다.':selected==='선장면'&&group===2?'아람이 우선 고려하는 지역입니다. 이 자료에 등록된 약국이 없습니다.<br><b>인접 지역 살펴보기</b><div class="neighbor-buttons"><button type="button" data-neighbor="도고면">도고면 2곳</button><button type="button" data-neighbor="신창면">신창면 6곳</button><button type="button" data-neighbor="인주면">인주면 3곳</button></div><small>실제 이동시간과 교통편은 출발 전에 확인해 주세요.</small>':'아람이 우선 고려하는 지역입니다.';
    byId<HTMLAnchorElement>('atlas-source').href=sources[group];
    document.querySelectorAll<SVGGElement>('.town').forEach(t=>{const name=t.dataset.place||'';const i=places.indexOf(name as typeof places[number]);t.setAttribute('aria-pressed',String(name===selected));t.setAttribute('aria-label',`${name}, ${descriptions[group]} ${values[i]}곳`);const label=t.querySelector('.town-count');if(label)label.textContent=String(values[i])});
    document.querySelectorAll<HTMLButtonElement>('[data-group]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.group)===group)));
  };
  document.querySelectorAll<HTMLButtonElement>('[data-group]').forEach(b=>b.addEventListener('click',()=>{group=Number(b.dataset.group);updateMap()}));
  select.addEventListener('change',updateMap); document.querySelectorAll<SVGGElement>('.town').forEach(t=>{const choose=()=>{select.value=t.dataset.place||'';updateMap()};t.addEventListener('click',choose);t.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose()}})});updateMap();
  byId('atlas-callout').addEventListener('click',e=>{const button=(e.target as HTMLElement).closest<HTMLButtonElement>('[data-neighbor]');if(button?.dataset.neighbor){select.value=button.dataset.neighbor;updateMap()}});
  byId('show-seonjang').addEventListener('click',()=>{group=2;select.value='선장면';updateMap();byId('map').scrollIntoView({behavior:'smooth'})});
  byId('open-notes').addEventListener('click',()=>{byId<HTMLDetailsElement>('plan-notes').open=true});
}
