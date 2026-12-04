import './companion.css';

type Tab = 'friend' | 'emergency' | 'facility' | 'share' | 'read';
const friends = [
  {name:'서윤', image:'seoyun.webp'}, {name:'지호', image:'jiho.webp'},
  {name:'유나', image:'yuna.webp'}, {name:'태준', image:'taejun.webp'}
];
const tabs: {id:Tab; label:string; icon:string}[] = [
  {id:'friend',label:'AI 친구',icon:'♡'}, {id:'emergency',label:'긴급 연락',icon:'♧'},
  {id:'facility',label:'동네 시설',icon:'⌖'}, {id:'share',label:'안부 공유',icon:'♡'},
  {id:'read',label:'글 읽기',icon:'▤'}
];
const answers = [
  {text:'동네에 나가고 싶어요.', reply:'어디에서 출발하세요? 사시는 마을을 고르면 갈 곳과 가는 방법, 출발 전에 물어볼 일을 함께 정리해요.', link:'#village', linkText:'내 마을 준비표 만들기'},
  {text:'오늘은 산책했어요.', reply:'산책을 다녀오셨군요. 바깥 공기를 쐬니 기분이 어떠셨어요?', link:'', linkText:''},
  {text:'누구랑 얘기하고 싶어요.', reply:'이야기하고 싶은 마음이 드셨군요. 오늘 있었던 일을 천천히 들려주세요.', link:'', linkText:''}
];
const escapeHtml = (s:string) => s.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char] || char));

export function initCompanion(): void {
  const dialog = document.createElement('dialog');
  dialog.className = 'companion-dialog';
  dialog.setAttribute('aria-labelledby','companion-title');
  dialog.innerHTML = `<div class="companion-shell"><header class="companion-header"><div><span>● 아람</span><h2 id="companion-title">아람 기능 체험</h2></div><button type="button" class="companion-close" aria-label="체험창 닫기">×</button></header><div class="companion-tabs" role="tablist" aria-label="체험 기능">${tabs.map(t=>`<button type="button" role="tab" id="companion-tab-${t.id}" aria-controls="companion-panel" data-tab="${t.id}"><span aria-hidden="true">${t.icon}</span> ${t.label}</button>`).join('')}</div><div class="companion-body" id="companion-panel" role="tabpanel" tabindex="0"></div><p class="companion-footer">연락과 공유 기능은 예시로 체험합니다.</p></div>`;
  document.body.append(dialog);
  const panel=dialog.querySelector<HTMLElement>('.companion-body')!;
  const close=dialog.querySelector<HTMLButtonElement>('.companion-close')!;
  let opener:HTMLElement|null=null;
  let tab:Tab='friend', friend=0, answer=-1, emergency=0, emergencyDone=false, facility=0, readOpen=false, consent=false, shared=false;
  let message='오늘은 산책하고 잘 지냈어요. 편한 시간에 목소리 들려줘요.';
  const speak=(text:string)=>{if(!('speechSynthesis' in window)){notify('이 브라우저에서는 소리로 읽기를 지원하지 않습니다.');return}window.speechSynthesis.cancel();const voice=new SpeechSynthesisUtterance(text);voice.lang='ko-KR';voice.rate=.9;window.speechSynthesis.speak(voice)};
  const notify=(text:string)=>{const node=panel.querySelector<HTMLElement>('[data-status]');if(node)node.textContent=text};
  const stopSpeech=()=>{if('speechSynthesis' in window)window.speechSynthesis.cancel()};
  const friendView=()=>{const person=friends[friend];const selected=answers[answer];return `<h3>내 AI 친구와 이야기해요</h3><p class="companion-lead">대화하고 싶은 친구를 골라 주세요. 친구마다 얼굴이 달라요.</p><div class="friend-selector"><figure><img src="/friends/${person.image}" alt="${person.name}의 차분한 모습"><figcaption><strong>${person.name}</strong><span>차분함</span></figcaption></figure><div class="friend-list" role="group" aria-label="AI 친구 선택">${friends.map((f,i)=>`<button type="button" class="friend-choice" data-friend="${i}" aria-pressed="${friend===i}"><img src="/friends/${f.image}" alt=""><span><b>${f.name}</b><small>내 AI 친구</small></span><span aria-hidden="true">${friend===i?'✓':''}</span></button>`).join('')}</div></div><div class="voice-box"><h4>▥ 음성 대화</h4><p>친구가 먼저 인사하고, 어르신의 이야기를 듣는 음성 대화 화면입니다.</p><label>내 차례에 마이크 열기 <select aria-label="내 차례에 마이크 열기"><option>자동으로 열기</option><option>말할 때 버튼으로 열기</option></select></label><span class="voice-state">마이크 닫힘</span><button type="button" class="companion-primary" disabled>음성 대화 시작</button><p class="demo-hint">음성 대화는 화면 예시이며 아직 작동하지 않습니다.</p></div><details class="expression-details"><summary>열 가지 표정 보기</summary><p>차분함 · 기쁨 · 미소 · 공감 · 걱정 · 위로 · 응원 · 궁금함 · 놀람 · 집중</p><p class="demo-hint">표정 종류를 안내하는 예시입니다.</p></details><div class="demo-dialogue"><h4>대화 예시</h4><p class="speaker">${person.name}</p><div class="speech-bubble">오늘 하루는 어떠셨어요?</div>${selected?`<div class="speech-bubble user-bubble"><small>내 대답</small><br>${selected.text}</div><p class="speaker">${person.name}</p><div class="speech-bubble">${selected.reply}</div>${selected.link?`<a href="${selected.link}" data-close-to-page>${selected.linkText} ↗</a>`:''}<button type="button" class="companion-secondary" data-action="reset-answer">다시 대답 고르기</button>`:`<p class="demo-hint">대답 고르기</p><div class="example-choices">${answers.map((a,i)=>`<button type="button" data-answer="${i}">${a.text}</button>`).join('')}</div>`}<button type="button" class="companion-secondary" data-action="speak-example">대화 예시 듣기</button><p class="demo-hint">예시 문장은 기기의 한국어 음성으로 읽어 드립니다.</p><p class="demo-hint" data-status aria-live="polite"></p></div>`};
  const emergencyView=()=>{const types=['병원 연락','가족 문자','가족 메일'];const info=['긴급한 도움이 필요하다는 말을 들으면 병원에 연락하는 화면을 열어요.','가족에게 보낼 도움 요청 문장을 확인해요.','가족에게 보낼 도움 요청 메일을 확인해요.'];return `<h3>도움이 필요할 때 연락해요</h3><p class="companion-lead">“지금 도움이 필요해요”라고 말했을 때의 연결 과정을 살펴보세요.</p><div class="choice-row" role="group" aria-label="긴급 연락 방식">${types.map((x,i)=>`<button type="button" data-emergency="${i}" aria-pressed="${i===emergency}">${x}</button>`).join('')}</div><div class="demo-box"><strong>${emergency===0?'연결할 병원':'보낼 내용 확인'}</strong><p>${info[emergency]}</p></div><button type="button" class="companion-primary" data-action="emergency" ${emergencyDone?'disabled':''}>${emergencyDone?'연락 과정 확인 완료':'연락 과정 체험'}</button><p class="demo-hint" aria-live="polite">${emergencyDone?`${types[emergency]} 예시를 확인했어요. 실제 연락은 이루어지지 않았어요.`:'예시 화면입니다. 전화 연결이나 문자·메일 발송은 이루어지지 않아요.'}</p><p class="emergency-note">실제 응급 상황이라면 119에 연락해 주세요.</p>`};
  const facilityView=()=>{const names=['약국','복지관','문화시설'];const info=['약국을 찾았다면 출발 전 운영 시간과 휴무일을 전화로 확인해 보세요.','복지관의 프로그램과 이용 가능 시간을 미리 확인해 보세요.','방문할 시설의 운영 시간과 이용 방법을 미리 확인해 보세요.'];return `<h3>우리 동네 시설을 찾아요</h3><p class="companion-lead">어떤 곳을 찾으세요? 방문 전에 챙길 내용을 알려드려요.</p><div class="choice-row" role="group" aria-label="시설 종류">${names.map((x,i)=>`<button type="button" data-facility="${i}" aria-pressed="${i===facility}">${x}</button>`).join('')}</div><div class="demo-box"><strong>${names[facility]} 방문 안내</strong><p>${info[facility]}</p></div><a class="companion-primary companion-link" href="#map" data-map-filter="${facility+2}">아산 시설 지도 보기</a><p class="demo-hint">소개페이지의 시설 지도로 이동합니다. 지도에서 지역별 시설 수를 확인할 수 있어요.</p>`};
  const shareView=()=>`<h3>내가 고른 안부만 전해요</h3><p class="companion-lead">지정한 가족에게 보여줄 문장을 직접 확인하고 고쳐보세요.</p><label class="share-label" for="share-message">가족에게 보여줄 안부</label><textarea id="share-message" rows="4">${escapeHtml(message)}</textarea><label class="consent"><input type="checkbox" id="share-consent" ${consent?'checked':''}> 이 문장을 공유하는 데 동의해요.</label><button type="button" class="companion-primary" data-action="share" ${consent&&message.trim()?'':'disabled'}>공유 예시 확인</button><p class="demo-hint" aria-live="polite">${shared?'공유할 문장을 확인했어요. 실제로 전송되지 않았어요.':'직접 작성한 문장은 실제 가족에게 전송되지 않아요.'}</p>`;
  const notice='6월 첫째 수요일 오후 2시, 마을회관 앞에서 만나요. 편한 신발과 물 한 병을 챙겨 오세요. 모임 문의는 마을회관 산책 모임 담당자에게 해 주세요.';
  const readView=()=>`<h3>사진 속 글을 소리로 들어요</h3><p class="companion-lead">작은 글씨로 된 종이 안내문을 찍었을 때의 예시입니다.</p><div class="notice-paper"><strong>마을 산책 모임 안내</strong><p>6월 첫째 수요일 오후 2시,<br>마을회관 앞에서 만나요.</p><p>편한 신발과 물 한 병을 챙겨 오세요.</p><p>모임 문의는 마을회관 산책 모임 담당자에게 해 주세요.</p><small>체험용 가상 모임 안내문</small></div>${readOpen?`<div class="demo-box"><strong>안내문에서 챙길 두 가지</strong><p>준비물: 편한 신발과 물 한 병<br>문의처: 마을회관 산책 모임 담당자</p></div><details class="expression-details"><summary>큰 글씨로 원문 대조하기</summary><p>${notice}</p></details><button type="button" class="companion-secondary" data-action="read-aloud">안내문 소리로 듣기</button>`:`<button type="button" class="companion-primary" data-action="read-open">사진 속 글 펼쳐 보기</button>`}<p class="demo-hint" data-status aria-live="polite">준비된 안내문을 사용해요. 카메라 촬영이나 사진 업로드는 필요하지 않아요.</p>`;
  const render=()=>{dialog.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach(b=>{const selected=b.dataset.tab===tab;b.setAttribute('aria-selected',String(selected));b.tabIndex=selected?0:-1});panel.setAttribute('aria-labelledby',`companion-tab-${tab}`);panel.innerHTML=tab==='friend'?friendView():tab==='emergency'?emergencyView():tab==='facility'?facilityView():tab==='share'?shareView():readView();};
  const open=(e:Event)=>{opener=e.currentTarget as HTMLElement;tab=opener.dataset.openCompanion==='read'?'read':'friend';render();dialog.showModal();close.focus()};
  document.querySelectorAll<HTMLButtonElement>('[data-open-companion]').forEach(b=>b.addEventListener('click',open));
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{stopSpeech();opener?.focus()});
  dialog.querySelector<HTMLElement>('.companion-tabs')!.addEventListener('click',e=>{const b=(e.target as HTMLElement).closest<HTMLButtonElement>('[data-tab]');if(b){stopSpeech();tab=b.dataset.tab as Tab;render();b.focus()}});
  dialog.querySelector<HTMLElement>('.companion-tabs')!.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const current=tabs.findIndex(t=>t.id===tab);const next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(current+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;stopSpeech();tab=tabs[next].id;render();dialog.querySelector<HTMLButtonElement>(`[data-tab="${tab}"]`)?.focus()});
  panel.addEventListener('input',e=>{const target=e.target as HTMLInputElement|HTMLTextAreaElement;if(target.id==='share-message'){message=target.value;shared=false}if(target.id==='share-consent'){consent=(target as HTMLInputElement).checked;shared=false}const button=panel.querySelector<HTMLButtonElement>('[data-action="share"]');if(button)button.disabled=!consent||!message.trim()});
  panel.addEventListener('click',e=>{const el=e.target as HTMLElement;const button=el.closest<HTMLButtonElement>('button');const link=el.closest<HTMLAnchorElement>('a');if(link?.hasAttribute('data-close-to-page')||link?.dataset.mapFilter){dialog.close();if(link?.dataset.mapFilter){const filter=document.querySelector<HTMLButtonElement>(`[data-group="${link.dataset.mapFilter}"]`);filter?.click()}return}if(!button)return;
    if(button.dataset.friend!==undefined){friend=Number(button.dataset.friend);answer=-1;stopSpeech();render()}
    else if(button.dataset.answer!==undefined){answer=Number(button.dataset.answer);render()}
    else if(button.dataset.emergency!==undefined){emergency=Number(button.dataset.emergency);emergencyDone=false;render()}
    else if(button.dataset.facility!==undefined){facility=Number(button.dataset.facility);render()}
    else if(button.dataset.action==='reset-answer'){answer=-1;render()}
    else if(button.dataset.action==='emergency'){emergencyDone=true;render()}
    else if(button.dataset.action==='share'){shared=true;render()}
    else if(button.dataset.action==='read-open'){readOpen=true;render()}
    else if(button.dataset.action==='read-aloud'){speak(notice)}
    else if(button.dataset.action==='speak-example'){speak(answer<0?'오늘 하루는 어떠셨어요?':`${answers[answer].text} ${answers[answer].reply}`)}
  });
}
