import './style.css';
import './motion.css';
import './phone.css';
import { regionMarkup, initRegion } from './region';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('App root not found');

const icons: Record<string,string> = {
  voice:'<path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z"/><path d="M6 10v1a6 6 0 0 0 12 0v-1M12 17v4m-3 0h6"/>',
  news:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h8M8 17h5"/>',
  care:'<path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9Z"/>',
  link:'<path d="M10 13a4 4 0 0 0 6 .4l2-2a4 4 0 0 0-5.7-5.7l-1.1 1.1"/><path d="M14 11a4 4 0 0 0-6-.4l-2 2a4 4 0 0 0 5.7 5.7l1.1-1.1"/>',
};
const icon=(name:string)=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
const tickerMessage = '안부를 묻고 <span>✳</span> 소식을 전하고 <span>✳</span> 필요한 도움을 잇고 <span>✳</span> 오늘을 함께합니다 <span>✳</span> ';
const tickerGroup = `<div class="ticker-unit">${tickerMessage}</div>`.repeat(4);

app.innerHTML = `
<header class="header"><a class="logo" href="#top" aria-label="아람 홈"><span class="logo-mark">✳</span> 아람 <small>ARAM</small></a><nav aria-label="주요 메뉴"><a href="#story">우리가 보는 문제</a><a href="#region">아산에서 시작합니다</a><a href="#features">아람의 기능</a></nav><a href="#vision" class="header-cta">아람의 이야기 <span>↗</span></a></header>
<main id="top">
<section class="hero"><div class="hero-image" aria-hidden="true"></div><div class="hero-shade"></div><div class="hero-inner"><div class="hero-label"><span class="live-dot"></span> AI COMPANION FOR EVERYDAY LIFE</div><h1>멀리 있어도,<br><em>곁에 있는</em> 마음.</h1><p>필요한 소식부터 따뜻한 안부, 도움의 연결까지.<br>아람은 어르신의 일상에 한 걸음 더 가까이 갑니다.</p><a class="button button-dark" href="#story">아람을 소개합니다 <span>↘</span></a></div><div class="hero-bottom"><span>충남 아산에서 시작하는 더 가까운 돌봄</span><span>SCROLL TO EXPLORE <b>↓</b></span></div><div class="hero-stamp" aria-hidden="true">함께하는<br><strong>오늘</strong><i>✳</i></div></section>
<div class="ticker" aria-hidden="true"><div class="ticker-track"><div class="ticker-group">${tickerGroup}</div><div class="ticker-group">${tickerGroup}</div></div></div>
<section class="intro section" id="story"><div class="section-kicker"><span>01 / THE REASON</span><span>우리가 시작하는 이유</span></div><div class="intro-grid"><div><p class="eyebrow">작은 거리에서 시작되는 큰 차이</p><h2>소식이 닿지 않으면,<br><span class="serif-accent">기회도 멀어집니다.</span></h2></div><div class="intro-copy"><p>도움이 필요해도 어디에 물어야 할지 모를 때가 있습니다. 복지 소식은 어렵고, 병원과 이동 정보는 흩어져 있고, 누군가에게 안부를 전하는 일조차 쉽지 않은 날이 있습니다.</p><p>아람은 그 거리를 줄이고자 합니다. 익숙한 대화로 시작해 필요한 정보를 이해하고, 사람의 도움으로 이어지도록.</p><a href="#features" class="text-link">아람의 해결 방법 보기 <span>↗</span></a></div></div><div class="pain-grid"><article><span>01</span><h3>모르면<br>찾을 수 없는 정보</h3><p>복지와 지역 소식이 있어도 검색과 이해가 어려우면 기회를 놓칠 수 있습니다.</p><div class="pain-icon">⌕</div></article><article><span>02</span><h3>멀어서<br>닿기 어려운 서비스</h3><p>이동과 교통, 기관 방문의 부담은 필요한 도움에 다가가는 길을 더 멀게 합니다.</p><div class="pain-icon">↗</div></article><article><span>03</span><h3>혼자서<br>감당하는 하루</h3><p>일상적인 대화의 부재와 도움 요청의 어려움은 고립감을 깊게 할 수 있습니다.</p><div class="pain-icon">♡</div></article></div></section>
${regionMarkup}
<section class="features section" id="features"><div class="section-kicker"><span>03 / WHAT ARAM DOES</span><span>아람의 네 가지 연결</span></div><div class="features-head"><div><p class="eyebrow">AI 생활 동반자, 아람</p><h2>말 한마디에서<br><span class="serif-accent">시작되는 변화.</span></h2></div><p>복잡한 앱을 익히는 대신, 편하게 이야기하세요.<br>아람이 듣고, 이해하기 쉽게 전하고, 필요한 사람에게 이어줍니다.</p></div><div class="feature-grid"><article class="feature-card peach"><div class="feature-number">01 <span>EVERYDAY CONVERSATION</span></div><div class="feature-icon">${icon('voice')}</div><h3>오늘도, 안녕하세요</h3><h4>AI 말동무</h4><p>버튼 한 번으로 대화를 시작하고, 일상의 이야기를 편하게 나눕니다. 관심사와 대화 기억은 동의를 바탕으로 합니다.</p><span class="feature-tag">음성 대화 · 안부</span></article><article class="feature-card yellow"><div class="feature-number">02 <span>INFORMATION FOR YOU</span></div><div class="feature-icon">${icon('news')}</div><h3>우리 동네 소식을 쉽게</h3><h4>AI 세상 알림장</h4><p>지역 공지와 복지 소식, 생활 정보를 쉬운 말로 전합니다. 궁금한 내용은 다시 물어볼 수 있습니다.</p><span class="feature-tag">지역 소식 · 쉬운 설명</span></article><article class="feature-card green"><div class="feature-number">03 <span>EVERYDAY SUPPORT</span></div><div class="feature-icon">${icon('care')}</div><h3>하루의 작은 약속까지</h3><h4>AI 생활 돌봄</h4><p>식사와 복약 일정, 날씨와 교통 정보를 일상에 맞게 안내하는 기능을 단계적으로 준비합니다.</p><span class="feature-tag">식사 · 복약 · 날씨 / 향후 기능</span></article><article class="feature-card pink"><div class="feature-number">04 <span>CONNECTED TO PEOPLE</span></div><div class="feature-icon">${icon('link')}</div><h3>필요할 땐, 사람에게</h3><h4>AI 공공 돌봄 연결</h4><p>불편한 점을 함께 정리하고, 동의 후 담당 기관에 상담을 요청합니다. 답변과 이후 일정도 쉽게 안내합니다.</p><span class="feature-tag">동의 기반 요청 · 답변 안내</span></article></div><p class="feature-note">아람은 현재 기획 단계입니다. 실제 기능과 기관 연계는 개발 및 협력 과정에서 검증될 예정입니다.</p></section>
<section class="journey"><div class="section journey-inner"><div class="section-kicker light"><span>04 / FROM WORDS TO CARE</span><span>대화에서 실제 연결까지</span></div><div class="journey-grid"><div class="journey-copy"><p class="eyebrow coral">AI가 사람을 대신하는 것이 아니라</p><h2>사람이 사람을<br><em>더 잘 돌볼 수 있도록.</em></h2><p>말로 전한 작은 불편이 실제 도움에 닿기까지. 아람은 어르신의 동의를 먼저 확인하고 필요한 내용만 전달합니다.</p><div class="steps"><div><span>01</span><b>이야기하기</b><small>불편과 필요한 도움을 말해요</small></div><div><span>02</span><b>확인하고 동의하기</b><small>무엇을 어디에 전할지 확인해요</small></div><div><span>03</span><b>담당자에게 연결</b><small>사람이 검토하고 답변해요</small></div><div><span>04</span><b>답변 다시 듣기</b><small>결과와 다음 일정을 안내해요</small></div></div></div><div class="phone-scene"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="phone phone-home"><div class="phone-status"><b>9:41</b><span class="phone-island"></span><b>▴ ▮ ▰</b></div><div class="app-head"><div><span class="app-logo-fruit"></span><b>아람</b></div><span>가+ 큰 글씨</span></div><div class="phone-content"><div class="phone-date">6월 12일 금요일 · 송악면</div><div class="phone-greeting">순자님, 반가워요.</div><div class="app-hero"><div class="app-hero-copy"><small>AI 말동무</small><strong>아람이랑<br>이야기해요</strong><span class="app-talk"><span aria-hidden="true">♩</span> 말동무 열기</span></div><div class="app-fruit" aria-hidden="true"><i class="fruit-leaf"></i><i class="fruit-eye eye-left"></i><i class="fruit-eye eye-right"></i><i class="fruit-smile"></i></div></div><div class="today-title">오늘 챙길 일</div><div class="today-card"><div class="today-row"><span class="today-icon meal-icon">♨</span><div><small>낮 12시</small><strong>점심 식사 확인</strong></div></div><div class="today-row"><span class="today-icon weather-icon">☀</span><div><small>나가기 전</small><strong>농사 날씨 살펴보기</strong></div></div></div></div><div class="app-nav"><span class="selected"><i>⌂</i>홈</span><span><i>▤</i>말동무</span><span><i>♡</i>돌봄</span><span><i>⊞</i>전체</span></div></div><div class="chat chat-one"><small>어르신</small><br>혼자 밥 챙겨 먹기가<br>조금 힘들어.</div><div class="chat chat-two"><small>아람</small><br>식사 지원 상담을<br>요청해 드릴까요?</div><span class="demo-label">이해를 돕기 위한 가상 화면입니다</span></div></div></div></section>
<section class="difference section"><div class="section-kicker"><span>05 / OUR APPROACH</span><span>아람이 다가가는 방식</span></div><div class="difference-head"><p class="eyebrow">정보에서 도움까지, 끊어지지 않도록</p><h2>알려주는 것을 넘어,<br><span class="serif-accent">닿을 때까지.</span></h2></div><div class="difference-list"><div><span>01</span><h3>먼저 알려주고</h3><p>무엇을 찾아야 할지 몰라도, 필요한 지역 소식을 먼저 만날 수 있도록.</p></div><div><span>02</span><h3>쉽게 이해하고</h3><p>어려운 제도와 절차를 일상의 언어로 풀고, 궁금한 점을 다시 물을 수 있도록.</p></div><div><span>03</span><h3>사람에게 이어지고</h3><p>동의를 바탕으로 도움 요청을 전달하고 담당자의 답변까지 확인할 수 있도록.</p></div><div><span>04</span><h3>익숙한 하루 속에서</h3><p>기존 스마트폰과 큰 글자, 쉬운 음성 대화로 일상 가까이 다가갈 수 있도록.</p></div></div></section>
<section class="vision" id="vision"><div class="vision-inner"><span class="vision-mark">✳</span><p class="eyebrow">A LITTLE CLOSER, EVERY DAY</p><h2>어느 동네에서든,<br><em>혼자가 아닌 오늘.</em></h2><p>아산에서 시작하는 작은 연결이<br>모두에게 더 가까운 돌봄이 되는 날까지.</p><a class="button button-light" href="#top">처음으로 돌아가기 <span>↑</span></a><div class="vision-bottom"><b>아람 <small>ARAM</small></b><span>따뜻한 연결이 일상이 되도록.</span></div></div></section>
</main><footer><div><a class="logo" href="#top"><span class="logo-mark">✳</span> 아람 <small>ARAM</small></a><p>정보와 사람, 지역의 돌봄을 잇는 AI 생활 동반자</p><p>본 웹사이트는 서비스 기획을 소개합니다. 실제 제공 기능과 기관 협력은 확정되지 않았습니다.</p></div><div class="footer-links"><a href="https://www.asan.go.kr/stat/main/index.php?m_cd=23" target="_blank" rel="noopener">아산시 인구 통계 ↗</a><a href="https://www.asan.go.kr/mayor/news/view.php?a_no=10&amp;cate=news&amp;pds_no=2023032405260602245" target="_blank" rel="noopener">서남권 돌봄 자료 ↗</a><a href="https://www.data.go.kr/data/3078534/fileData.do" target="_blank" rel="noopener">아산시 약국 현황 ↗</a></div><small>© ARAM. Designed for a more connected everyday.</small></footer>`;

initRegion();
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }), {threshold: 0.08, rootMargin: '0px 0px -24px 0px'});
  document.querySelectorAll<HTMLElement>('.pain-grid article,.feature-card,.fact,.difference-list > div,.intro-grid,.features-head,.region-head,.map-panel,.facility-list,.journey-copy,.difference-head,.vision-inner').forEach(el => {
    const siblings = el.parentElement?.children;
    const index = siblings ? Array.from(siblings).indexOf(el) : 0;
    el.style.setProperty('--reveal-delay', `${Math.min(index, 3) * 90}ms`);
    el.classList.add('reveal');
    observer.observe(el);
  });
  const phoneScene = document.querySelector('.phone-scene');
  if (phoneScene) observer.observe(phoneScene);
}
document.querySelector('.header')?.classList.add('ready');
