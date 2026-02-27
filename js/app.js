/**
 * DigiLitAI - 메인 애플리케이션
 * 강의자료 플랫폼 핵심 로직
 */

(function () {
  'use strict';

  // ─── DOM 요소 ───
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  // Header
  const mobileMenuBtn = $('.mobile-menu-btn');
  const nav = $('.nav');

  // Templates
  const templateGrid = $('#templateGrid');
  const filterBtns = $$('.filter-btn');

  // Generator
  const topicSelect = $('#topicSelect');
  const customTopic = $('#customTopic');
  const duration = $('#duration');
  const format = $('#format');
  const additionalReq = $('#additionalReq');
  const apiKeyInput = $('#apiKey');
  const toggleKeyBtn = $('.toggle-key-btn');
  const generateBtn = $('#generateBtn');
  const generateDemoBtn = $('#generateDemoBtn');

  // Output
  const outputPlaceholder = $('#outputPlaceholder');
  const outputLoading = $('#outputLoading');
  const outputContent = $('#outputContent');
  const outputTitle = $('#outputTitle');
  const outputBody = $('#outputBody');
  const copyBtn = $('#copyBtn');
  const printBtn = $('#printBtn');
  const downloadBtn = $('#downloadBtn');
  const shareBtn = $('#shareBtn');

  // Modal
  const modalOverlay = $('#modalOverlay');
  const modalTitle = $('#modalTitle');
  const modalBody = $('#modalBody');
  const modalClose = $('#modalClose');
  const modalCopyBtn = $('#modalCopyBtn');
  const modalPrintBtn = $('#modalPrintBtn');
  const modalDownloadBtn = $('#modalDownloadBtn');
  const modalSaveBtn = $('#modalSaveBtn');

  // Share Modal
  const shareModalOverlay = $('#shareModalOverlay');
  const shareModalClose = $('#shareModalClose');
  const shareLinkInput = $('#shareLinkInput');
  const shareLinkCopy = $('#shareLinkCopy');

  // Library
  const libraryGrid = $('#libraryGrid');
  const libraryEmpty = $('#libraryEmpty');
  const librarySearch = $('#librarySearch');
  const clearLibraryBtn = $('#clearLibraryBtn');

  // Toast
  const toast = $('#toast');
  const toastMessage = $('#toastMessage');

  // ─── 상태 ───
  let currentGeneratedContent = null;
  let currentModalContent = null;

  // ─── 초기화 ───
  function init() {
    renderTemplates('all');
    loadLibrary();
    bindEvents();
    restoreApiKey();
    checkSharedContent();
  }

  // ─── 이벤트 바인딩 ───
  function bindEvents() {
    // Mobile menu
    mobileMenuBtn.addEventListener('click', () => {
      nav.classList.toggle('open');
    });

    // Nav smooth scroll
    $$('.nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        nav.classList.remove('open');
        $$('.nav-link').forEach(l => l.classList.remove('active'));
        e.target.classList.add('active');
      });
    });

    // Filter buttons
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderTemplates(btn.dataset.category);
      });
    });

    // API Key toggle
    toggleKeyBtn.addEventListener('click', () => {
      const type = apiKeyInput.type === 'password' ? 'text' : 'password';
      apiKeyInput.type = type;
      toggleKeyBtn.querySelector('i').className = type === 'password' ? 'fas fa-eye' : 'fas fa-eye-slash';
    });

    // API Key save
    apiKeyInput.addEventListener('change', () => {
      if (apiKeyInput.value) {
        localStorage.setItem('digilit_gemini_key', apiKeyInput.value);
      }
    });

    // Generate buttons
    generateBtn.addEventListener('click', () => generateContent(false));
    generateDemoBtn.addEventListener('click', () => generateContent(true));

    // Output actions
    copyBtn.addEventListener('click', () => copyToClipboard(outputBody.innerHTML, '강의자료가 클립보드에 복사되었습니다'));
    printBtn.addEventListener('click', () => printContent(outputBody.innerHTML, outputTitle.textContent));
    downloadBtn.addEventListener('click', () => downloadPDF(outputBody.innerHTML, outputTitle.textContent));
    shareBtn.addEventListener('click', () => shareContent(currentGeneratedContent));

    // Modal
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });
    modalCopyBtn.addEventListener('click', () => copyToClipboard(modalBody.innerHTML, '강의자료가 클립보드에 복사되었습니다'));
    modalPrintBtn.addEventListener('click', () => printContent(modalBody.innerHTML, modalTitle.textContent));
    modalDownloadBtn.addEventListener('click', () => downloadPDF(modalBody.innerHTML, modalTitle.textContent));
    modalSaveBtn.addEventListener('click', () => {
      if (currentModalContent) {
        saveToLibrary(currentModalContent.title, currentModalContent.content);
        showToast('자료실에 저장되었습니다');
      }
    });

    // Share Modal
    shareModalClose.addEventListener('click', () => shareModalOverlay.classList.add('hidden'));
    shareModalOverlay.addEventListener('click', (e) => { if (e.target === shareModalOverlay) shareModalOverlay.classList.add('hidden'); });
    shareLinkCopy.addEventListener('click', () => {
      shareLinkInput.select();
      document.execCommand('copy');
      showToast('공유 링크가 복사되었습니다');
    });

    // Library
    librarySearch.addEventListener('input', filterLibrary);
    clearLibraryBtn.addEventListener('click', () => {
      if (confirm('저장된 모든 자료를 삭제하시겠습니까?')) {
        localStorage.removeItem('digilit_library');
        loadLibrary();
        showToast('자료실이 비워졌습니다');
      }
    });

    // Keyboard
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        shareModalOverlay.classList.add('hidden');
      }
    });
  }

  // ─── 템플릿 렌더링 ───
  function renderTemplates(category) {
    const filtered = category === 'all'
      ? TEMPLATES
      : TEMPLATES.filter(t => t.category === category);

    templateGrid.innerHTML = filtered.map(t => `
      <div class="template-card" data-id="${t.id}">
        <div class="card-header">
          <div class="card-icon ${t.iconColor}">
            <i class="${t.icon}"></i>
          </div>
          <div>
            <div class="card-title">${t.title}</div>
            <div class="card-category">${t.categoryLabel}</div>
          </div>
        </div>
        <div class="card-body">
          <div class="card-desc">${t.description}</div>
          <div class="card-tags">
            ${t.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
          </div>
        </div>
        <div class="card-footer">
          <span class="card-meta">
            <i class="fas fa-clock"></i> ${t.duration} &nbsp;
            <i class="fas fa-file-alt"></i> ${t.format}
          </span>
          <span class="card-action">
            보기 <i class="fas fa-arrow-right"></i>
          </span>
        </div>
      </div>
    `).join('');

    // Bind card clicks
    $$('.template-card').forEach(card => {
      card.addEventListener('click', () => {
        const tmpl = TEMPLATES.find(t => t.id === card.dataset.id);
        if (tmpl) openModal(tmpl.title, tmpl.content, tmpl);
      });
    });
  }

  // ─── 모달 ───
  function openModal(title, content, templateObj) {
    modalTitle.textContent = title;
    modalBody.innerHTML = content;
    currentModalContent = { title, content };
    modalOverlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    // 조회수 추적
    if (templateObj && typeof trackTemplateView === 'function') {
      trackTemplateView(templateObj.id, templateObj.title, templateObj.category);
    }
  }

  function closeModal() {
    modalOverlay.classList.add('hidden');
    document.body.style.overflow = '';
  }

  // ─── AI 콘텐츠 생성 ───
  async function generateContent(isDemo) {
    const topic = topicSelect.value;
    const custom = customTopic.value.trim();
    const dur = duration.value;
    const fmt = format.value;
    const extra = additionalReq.value.trim();
    const apiKey = apiKeyInput.value.trim();

    if (!isDemo && !apiKey) {
      showToast('Google Gemini API 키를 입력해주세요');
      apiKeyInput.focus();
      return;
    }

    if (!topic && !custom) {
      showToast('주제를 선택하거나 입력해주세요');
      customTopic.focus();
      return;
    }

    // UI 전환
    outputPlaceholder.classList.add('hidden');
    outputContent.classList.add('hidden');
    outputLoading.classList.remove('hidden');

    const topicLabel = topic
      ? topicSelect.options[topicSelect.selectedIndex].text + (custom ? ' - ' + custom : '')
      : custom;

    const formatLabels = {
      lecture: '강의 슬라이드 요약',
      handout: '학습 핸드아웃',
      worksheet: '실습 워크시트',
      quiz: '퀴즈/평가문항',
      'lesson-plan': '수업 지도안'
    };

    if (isDemo) {
      // Demo: 사전 제작 데모 콘텐츠
      await delay(2000);
      const demoContent = generateDemoContent(topicLabel, dur, formatLabels[fmt], extra);
      displayGeneratedContent(topicLabel, demoContent);
    } else {
      // Real: Google Gemini API 호출
      try {
        const prompt = buildPrompt(topicLabel, dur, formatLabels[fmt], extra);
        const result = await callGemini(apiKey, prompt);
        displayGeneratedContent(topicLabel, result);
      } catch (err) {
        outputLoading.classList.add('hidden');
        outputPlaceholder.classList.remove('hidden');
        showToast('생성 실패: ' + (err.message || '알 수 없는 오류'));
      }
    }
  }

  function buildPrompt(topic, duration, format, extra) {
    const isQuiz = format === '퀴즈/평가문항';

    const quizInstructions = isQuiz ? `

## 퀴즈/평가문항 작성 지침 (필수)
- 객관식(4지선다) 문항을 최소 5개 이상 작성하세요
- 단답형 또는 서술형 문항을 2~3개 포함하세요
- OX(참/거짓) 문항을 2~3개 포함하세요
- 각 문항의 난이도를 [기초/중급/심화]로 표시하세요
- 모든 문항 아래에 <strong>정답</strong>과 <strong>해설</strong>을 반드시 포함하세요
- 정답과 해설은 각 문항 바로 아래에 아래 형식으로 작성하세요:
  <div style="background:#f0f7ff;padding:10px;border-left:3px solid #4F46E5;margin:8px 0;">
    ✅ 정답: (정답 내용)
    💡 해설: (왜 이 답이 맞는지 간결하게 설명)
  </div>
- 문항을 유형별(객관식/OX/단답형/서술형)로 그룹화하여 구성하세요` : '';

    return `당신은 대학교 교수이자 디지털 리터러시 & AI 활용 교육 전문가입니다.
아래 조건에 맞는 강의자료를 HTML 형식으로 작성해주세요.

## 조건
- 주제: ${topic}
- 강의 시간: ${duration}분
- 자료 형태: ${format}
- 대상: 대학생 및 성인 학습자
${extra ? '- 추가 요구사항: ' + extra : ''}

## 작성 지침
1. HTML 태그를 사용하여 구조화된 문서를 작성하세요 (h1, h2, h3, p, ul, ol, table, blockquote 등)
2. h1 태그로 제목을 시작하세요
3. 학습 목표를 먼저 제시하세요
4. 핵심 내용을 체계적으로 구성하세요
5. 표(table)를 활용하여 비교/정리하세요
6. 실습 활동이나 토론 주제를 포함하세요
7. 핵심 정리를 마지막에 포함하세요
8. 전문적이면서도 이해하기 쉬운 언어를 사용하세요
9. HTML만 반환하세요 (markdown이나 코드블록 없이)
${quizInstructions}

HTML 형식으로 강의자료를 작성해주세요:`;
  }

  async function callGemini(apiKey, prompt) {
    const systemInstruction = '당신은 디지털 리터러시와 AI 활용 교육 전문 교수입니다. 강의자료를 HTML 형식으로 작성합니다. markdown이나 코드블록(```) 없이 순수 HTML만 반환하세요.';

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: systemInstruction }]
        },
        contents: [{
          parts: [{ text: prompt }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 8192
        }
      })
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      const errMsg = err.error?.message || `API 오류 (${response.status})`;
      throw new Error(errMsg);
    }

    const data = await response.json();

    // Gemini 응답 구조에서 텍스트 추출
    const candidate = data.candidates?.[0];
    if (!candidate || !candidate.content?.parts?.length) {
      throw new Error('Gemini API에서 유효한 응답을 받지 못했습니다');
    }

    let content = candidate.content.parts.map(p => p.text).join('');

    // Clean up markdown code blocks if present
    content = content.replace(/```html\n?/gi, '').replace(/```\n?/g, '');

    return content;
  }

  function displayGeneratedContent(title, html) {
    outputLoading.classList.add('hidden');
    outputContent.classList.remove('hidden');
    outputTitle.textContent = title;
    outputBody.innerHTML = html;
    currentGeneratedContent = { title, content: html };

    // Auto-save to library
    saveToLibrary(title, html);
    showToast('강의자료가 생성되어 자료실에 저장되었습니다');
  }

  // ─── 데모 콘텐츠 생성 ───
  function generateDemoContent(topic, duration, format, extra) {
    // 퀴즈/평가문항 전용 데모 콘텐츠
    if (format === '퀴즈/평가문항') {
      return generateQuizDemoContent(topic, duration, extra);
    }

    return `
<h1>${topic} - ${format}</h1>

<h2>1. 학습 목표</h2>
<ul>
  <li>${topic}의 핵심 개념과 원리를 이해하고 설명할 수 있다</li>
  <li>관련 도구와 기술을 실제 상황에 적용할 수 있다</li>
  <li>비판적 관점에서 해당 기술의 장단점을 분석할 수 있다</li>
</ul>

<h2>2. 강의 개요</h2>
<table>
  <thead>
    <tr><th>시간</th><th>내용</th><th>활동</th></tr>
  </thead>
  <tbody>
    <tr><td>0~${Math.round(duration*0.1)}분</td><td>도입 및 동기부여</td><td>사례 영상 시청</td></tr>
    <tr><td>${Math.round(duration*0.1)}~${Math.round(duration*0.5)}분</td><td>핵심 개념 강의</td><td>이론 설명 + 예시</td></tr>
    <tr><td>${Math.round(duration*0.5)}~${Math.round(duration*0.8)}분</td><td>실습 활동</td><td>개인/그룹 실습</td></tr>
    <tr><td>${Math.round(duration*0.8)}~${duration}분</td><td>정리 및 Q&A</td><td>핵심 요약 + 질의응답</td></tr>
  </tbody>
</table>

<h2>3. 핵심 내용</h2>

<h3>3.1 기본 개념</h3>
<p><strong>${topic}</strong>은(는) 디지털 시대를 살아가는 현대인에게 필수적인 역량입니다. 이 영역은 기술적 이해뿐만 아니라 비판적 사고와 윤리적 판단을 포함합니다.</p>

<h3>3.2 주요 구성요소</h3>
<table>
  <thead>
    <tr><th>구성요소</th><th>설명</th><th>중요도</th></tr>
  </thead>
  <tbody>
    <tr><td>이론적 이해</td><td>기본 원리와 작동 방식의 이해</td><td>높음</td></tr>
    <tr><td>실무 활용</td><td>실제 업무/학습에서의 적용</td><td>매우 높음</td></tr>
    <tr><td>윤리적 판단</td><td>기술 사용의 윤리적 측면</td><td>높음</td></tr>
    <tr><td>비판적 평가</td><td>결과물에 대한 비판적 검토</td><td>높음</td></tr>
  </tbody>
</table>

<h3>3.3 실제 사례</h3>
<blockquote>
최근 다양한 산업 분야에서 디지털 리터러시와 AI 활용이 필수 역량으로 부상하고 있습니다. 특히 ${topic}은(는) 교육, 비즈니스, 연구 등 다양한 맥락에서 활용되고 있습니다.
</blockquote>

<h2>4. 실습 활동</h2>
<p><strong>활동 목표:</strong> ${topic} 관련 도구를 직접 사용해보고, 그 효과를 평가합니다.</p>

<h3>실습 단계</h3>
<ol>
  <li>주어진 시나리오를 읽고 과제를 파악합니다</li>
  <li>적절한 도구/방법을 선택합니다</li>
  <li>실습을 수행하고 결과를 기록합니다</li>
  <li>동료와 결과를 비교하고 토론합니다</li>
</ol>

<h3>실습 결과 기록</h3>
<table>
  <thead>
    <tr><th>항목</th><th>내용</th></tr>
  </thead>
  <tbody>
    <tr><td>사용한 도구/방법</td><td></td></tr>
    <tr><td>수행 과정</td><td></td></tr>
    <tr><td>결과</td><td></td></tr>
    <tr><td>느낀 점</td><td></td></tr>
    <tr><td>개선할 점</td><td></td></tr>
  </tbody>
</table>

${extra ? `<h2>5. 추가 내용</h2><p>요청하신 내용: ${extra}</p><p>실제 AI 생성에서는 이 요구사항이 자세히 반영됩니다. 데모 모드에서는 기본 구조만 제공됩니다.</p>` : ''}

<h2>${extra ? '6' : '5'}. 토론 주제</h2>
<blockquote>
"${topic}이(가) 우리의 일상과 직업에 미치는 영향은 무엇이며, 어떻게 준비해야 하는가?"<br><br>
각자의 경험과 관점을 공유하고, 그룹별로 핵심 논점을 정리하여 발표하세요.
</blockquote>

<h2>${extra ? '7' : '6'}. 핵심 정리</h2>
<ul>
  <li>${topic}은(는) 현대인의 <strong>필수 역량</strong>이다</li>
  <li>이론적 이해 + 실무 활용 + 윤리적 판단의 <strong>균형</strong>이 중요하다</li>
  <li>지속적인 학습과 실습을 통해 역량을 <strong>개발</strong>해야 한다</li>
  <li>비판적 사고를 바탕으로 기술을 <strong>주체적으로 활용</strong>하자</li>
</ul>

<hr>
<p><em>이 자료는 데모 모드로 생성되었습니다. Google Gemini API 키를 입력하면 주제에 맞는 전문적인 강의자료가 AI로 생성됩니다.</em></p>
`;
  }

  function generateQuizDemoContent(topic, duration, extra) {
    return `
<h1>${topic} - 퀴즈/평가문항</h1>
<p><strong>평가 시간:</strong> ${duration}분 | <strong>대상:</strong> 대학생 및 성인 학습자</p>
<p><strong>평가 목표:</strong> ${topic}에 대한 핵심 개념 이해도와 실제 적용 능력을 평가합니다.</p>

<hr>

<h2>📝 Part 1. 객관식 (4지선다)</h2>

<h3>문항 1. [기초]</h3>
<p>디지털 리터러시에서 가장 중요한 핵심 역량으로 적절하지 <strong>않은</strong> 것은?</p>
<ol type="a">
  <li>정보의 비판적 평가 능력</li>
  <li>디지털 도구 활용 능력</li>
  <li>모든 온라인 정보를 무조건 신뢰하는 태도</li>
  <li>디지털 환경에서의 윤리적 판단 능력</li>
</ol>
<div style="background:#f0f7ff;padding:10px;border-left:3px solid #4F46E5;margin:8px 0;">
  ✅ <strong>정답:</strong> c) 모든 온라인 정보를 무조건 신뢰하는 태도<br>
  💡 <strong>해설:</strong> 디지털 리터러시의 핵심은 정보를 비판적으로 평가하는 것입니다. 모든 정보를 무조건 신뢰하는 것은 오히려 디지털 리터러시 부족을 나타냅니다.
</div>

<h3>문항 2. [기초]</h3>
<p>${topic}과(와) 관련하여 '팩트체크'의 올바른 방법은?</p>
<ol type="a">
  <li>하나의 출처만 확인하면 충분하다</li>
  <li>소셜 미디어에서 공유가 많으면 사실이다</li>
  <li>복수의 신뢰할 수 있는 출처를 교차 검증한다</li>
  <li>작성자의 직함만 확인하면 된다</li>
</ol>
<div style="background:#f0f7ff;padding:10px;border-left:3px solid #4F46E5;margin:8px 0;">
  ✅ <strong>정답:</strong> c) 복수의 신뢰할 수 있는 출처를 교차 검증한다<br>
  💡 <strong>해설:</strong> 팩트체크의 기본 원칙은 다수의 신뢰할 수 있는 출처(공식 기관, 학술 자료, 언론 등)를 통해 교차 검증하는 것입니다.
</div>

<h3>문항 3. [중급]</h3>
<p>AI 생성 콘텐츠를 학술 자료에 활용할 때 가장 올바른 태도는?</p>
<ol type="a">
  <li>AI가 생성한 내용은 항상 정확하므로 그대로 사용한다</li>
  <li>AI 생성 내용을 사실 검증 없이 인용한다</li>
  <li>AI를 초안 작성 보조 도구로 활용하되, 사실 확인과 수정을 거친다</li>
  <li>AI 활용 사실을 밝히지 않고 자신의 것으로 제출한다</li>
</ol>
<div style="background:#f0f7ff;padding:10px;border-left:3px solid #4F46E5;margin:8px 0;">
  ✅ <strong>정답:</strong> c) AI를 초안 작성 보조 도구로 활용하되, 사실 확인과 수정을 거친다<br>
  💡 <strong>해설:</strong> AI는 유용한 보조 도구이지만 '할루시네이션(환각)' 현상으로 사실이 아닌 내용을 생성할 수 있습니다. 반드시 검증 과정을 거쳐야 하며, AI 활용 사실도 명시해야 합니다.
</div>

<h3>문항 4. [중급]</h3>
<p>프롬프트 엔지니어링에서 더 나은 결과를 얻기 위한 전략으로 가장 효과적인 것은?</p>
<ol type="a">
  <li>가능한 짧고 모호하게 질문한다</li>
  <li>역할, 맥락, 형식, 제약조건을 구체적으로 명시한다</li>
  <li>항상 같은 프롬프트를 반복 사용한다</li>
  <li>전문 용어를 최대한 많이 사용한다</li>
</ol>
<div style="background:#f0f7ff;padding:10px;border-left:3px solid #4F46E5;margin:8px 0;">
  ✅ <strong>정답:</strong> b) 역할, 맥락, 형식, 제약조건을 구체적으로 명시한다<br>
  💡 <strong>해설:</strong> 효과적인 프롬프트는 AI에게 역할(Role), 맥락(Context), 출력 형식(Format), 제약조건(Constraints)을 명확하게 전달하여 원하는 결과를 이끌어냅니다.
</div>

<h3>문항 5. [심화]</h3>
<p>AI 편향(Bias)에 대한 설명으로 가장 올바른 것은?</p>
<ol type="a">
  <li>AI는 객관적이므로 편향이 존재하지 않는다</li>
  <li>학습 데이터에 편향이 있으면 AI 결과물에도 편향이 반영될 수 있다</li>
  <li>AI 편향은 기술적으로 완전히 제거 가능하다</li>
  <li>AI 편향은 텍스트에서만 발생하고 이미지에서는 발생하지 않는다</li>
</ol>
<div style="background:#f0f7ff;padding:10px;border-left:3px solid #4F46E5;margin:8px 0;">
  ✅ <strong>정답:</strong> b) 학습 데이터에 편향이 있으면 AI 결과물에도 편향이 반영될 수 있다<br>
  💡 <strong>해설:</strong> AI는 학습 데이터를 기반으로 작동하므로 데이터에 포함된 성별, 인종, 문화적 편향이 그대로 결과에 반영될 수 있습니다. 이를 인지하고 비판적으로 평가하는 자세가 필요합니다.
</div>

<hr>

<h2>⭕ Part 2. OX (참/거짓) 문항</h2>

<h3>문항 6. [기초]</h3>
<p>"디지털 리터러시는 단순히 컴퓨터를 잘 다루는 기술적 능력만을 의미한다." (O / X)</p>
<div style="background:#f0f7ff;padding:10px;border-left:3px solid #4F46E5;margin:8px 0;">
  ✅ <strong>정답:</strong> X (거짓)<br>
  💡 <strong>해설:</strong> 디지털 리터러시는 기술적 능력뿐만 아니라 정보 평가, 비판적 사고, 디지털 윤리, 온라인 소통 능력 등을 포괄하는 종합적 역량입니다.
</div>

<h3>문항 7. [중급]</h3>
<p>"생성형 AI가 만든 이미지는 저작권법상 항상 자유롭게 상업적으로 사용할 수 있다." (O / X)</p>
<div style="background:#f0f7ff;padding:10px;border-left:3px solid #4F46E5;margin:8px 0;">
  ✅ <strong>정답:</strong> X (거짓)<br>
  💡 <strong>해설:</strong> AI 생성 이미지의 저작권은 국가별로 법적 판단이 다르며, 학습 데이터의 저작권 문제도 존재합니다. 상업적 사용 시 반드시 해당 AI 서비스의 이용약관과 관련 법규를 확인해야 합니다.
</div>

<h3>문항 8. [기초]</h3>
<p>"강력한 비밀번호는 영문, 숫자, 특수문자를 조합하여 12자 이상으로 만드는 것이 권장된다." (O / X)</p>
<div style="background:#f0f7ff;padding:10px;border-left:3px solid #4F46E5;margin:8px 0;">
  ✅ <strong>정답:</strong> O (참)<br>
  💡 <strong>해설:</strong> 보안 전문가들은 영문 대소문자, 숫자, 특수문자를 조합한 12자 이상의 비밀번호를 권장하며, 서비스마다 다른 비밀번호를 사용하고 2단계 인증을 활성화할 것을 추천합니다.
</div>

<hr>

<h2>✍️ Part 3. 단답형 / 서술형</h2>

<h3>문항 9. [단답형 - 중급]</h3>
<p>AI가 실제로는 존재하지 않는 정보를 마치 사실인 것처럼 그럴듯하게 생성하는 현상을 무엇이라 하는가?</p>
<div style="background:#f0f7ff;padding:10px;border-left:3px solid #4F46E5;margin:8px 0;">
  ✅ <strong>정답:</strong> 할루시네이션 (Hallucination)<br>
  💡 <strong>해설:</strong> AI 할루시네이션은 생성형 AI가 학습 데이터에 없는 내용을 마치 사실인 것처럼 만들어내는 현상입니다. 이 때문에 AI 생성 결과물은 항상 사실 검증이 필요합니다.
</div>

<h3>문항 10. [서술형 - 심화]</h3>
<p>대학 과제에서 AI를 활용할 때 지켜야 할 윤리적 원칙 3가지를 설명하고, 각각에 대한 구체적인 실천 방법을 서술하시오.</p>
<div style="background:#f0f7ff;padding:10px;border-left:3px solid #4F46E5;margin:8px 0;">
  ✅ <strong>모범 답안 예시:</strong><br>
  <strong>1) 투명성:</strong> AI를 사용한 사실을 명확히 밝혀야 합니다. → 보고서에 "본 과제는 ChatGPT를 활용하여 초안을 작성하였습니다" 등의 문구를 기재합니다.<br>
  <strong>2) 검증 책임:</strong> AI 생성 내용의 정확성을 반드시 확인해야 합니다. → 인용된 통계, 연구 결과, 사실 관계를 학술 데이터베이스 등에서 교차 검증합니다.<br>
  <strong>3) 독창성 유지:</strong> AI는 보조 도구로만 활용하고 자신만의 분석과 사고를 담아야 합니다. → AI의 초안을 토대로 자신의 관점, 분석, 비판적 견해를 추가하여 재구성합니다.<br>
  💡 <strong>채점 기준:</strong> 원칙 3가지 제시(3점), 각 실천 방법의 구체성(3점), 논리적 서술(2점), 자신의 견해 포함(2점) = 총 10점
</div>

${extra ? `<hr><h2>추가 요구사항 반영</h2><p>요청하신 내용: ${extra}</p><p>실제 AI 생성에서는 이 요구사항이 반영된 퀴즈가 생성됩니다. 데모에서는 기본 문항만 제공됩니다.</p>` : ''}

<hr>

<h2>📊 평가 기준표</h2>
<table>
  <thead>
    <tr><th>영역</th><th>문항</th><th>배점</th><th>난이도</th></tr>
  </thead>
  <tbody>
    <tr><td>객관식</td><td>1~5번</td><td>각 2점 (10점)</td><td>기초~심화</td></tr>
    <tr><td>OX</td><td>6~8번</td><td>각 2점 (6점)</td><td>기초~중급</td></tr>
    <tr><td>단답형</td><td>9번</td><td>4점</td><td>중급</td></tr>
    <tr><td>서술형</td><td>10번</td><td>10점</td><td>심화</td></tr>
    <tr><td colspan="2"><strong>합계</strong></td><td colspan="2"><strong>30점</strong></td></tr>
  </tbody>
</table>

<hr>
<p><em>이 자료는 데모 모드로 생성되었습니다. Google Gemini API 키를 입력하면 "${topic}" 주제에 맞는 전문적인 퀴즈/평가문항이 정답 및 해설과 함께 AI로 생성됩니다.</em></p>
`;
  }

  // ─── 라이브러리 ───
  function getLibrary() {
    const data = localStorage.getItem('digilit_library');
    return data ? JSON.parse(data) : [];
  }

  function saveToLibrary(title, content) {
    const library = getLibrary();
    library.unshift({
      id: Date.now().toString(),
      title,
      content,
      date: new Date().toLocaleDateString('ko-KR'),
      preview: stripHtml(content).substring(0, 150)
    });
    localStorage.setItem('digilit_library', JSON.stringify(library));
    loadLibrary();
  }

  function loadLibrary() {
    const library = getLibrary();
    if (library.length === 0) {
      libraryGrid.innerHTML = '';
      libraryGrid.appendChild(libraryEmpty);
      libraryEmpty.classList.remove('hidden');
      return;
    }

    libraryEmpty.classList.add('hidden');
    libraryGrid.innerHTML = library.map(item => `
      <div class="library-item" data-id="${item.id}">
        <div class="library-item-header">
          <div class="library-item-title">${item.title}</div>
          <button class="library-item-delete" data-id="${item.id}" title="삭제">
            <i class="fas fa-trash"></i>
          </button>
        </div>
        <div class="library-item-meta">
          <i class="fas fa-calendar"></i> ${item.date}
        </div>
        <div class="library-item-preview">${item.preview}...</div>
      </div>
    `).join('');

    // Bind library item clicks
    $$('.library-item').forEach(item => {
      item.addEventListener('click', (e) => {
        if (e.target.closest('.library-item-delete')) return;
        const lib = getLibrary().find(l => l.id === item.dataset.id);
        if (lib) openModal(lib.title, lib.content);
      });
    });

    // Bind delete buttons
    $$('.library-item-delete').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.id;
        const library = getLibrary().filter(l => l.id !== id);
        localStorage.setItem('digilit_library', JSON.stringify(library));
        loadLibrary();
        showToast('자료가 삭제되었습니다');
      });
    });
  }

  function filterLibrary() {
    const query = librarySearch.value.toLowerCase();
    $$('.library-item').forEach(item => {
      const title = item.querySelector('.library-item-title').textContent.toLowerCase();
      const preview = item.querySelector('.library-item-preview').textContent.toLowerCase();
      item.style.display = (title.includes(query) || preview.includes(query)) ? '' : 'none';
    });
  }

  // ─── 공유 기능 ───
  function shareContent(data) {
    if (!data) {
      showToast('공유할 내용이 없습니다');
      return;
    }

    // Compress content for URL
    const shareData = {
      t: data.title,
      c: data.content
    };

    try {
      const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(shareData))));
      const url = window.location.origin + window.location.pathname + '?share=' + encoded;

      if (url.length > 8000) {
        // Too long for URL, offer copy instead
        showToast('내용이 길어 공유 링크를 생성할 수 없습니다. 복사 기능을 이용해주세요.');
        return;
      }

      shareLinkInput.value = url;
      shareModalOverlay.classList.remove('hidden');
    } catch (e) {
      showToast('공유 링크 생성에 실패했습니다');
    }
  }

  function checkSharedContent() {
    const params = new URLSearchParams(window.location.search);
    const shareData = params.get('share');
    if (!shareData) return;

    try {
      const decoded = JSON.parse(decodeURIComponent(escape(atob(shareData))));
      if (decoded.t && decoded.c) {
        // Clear URL
        window.history.replaceState({}, '', window.location.pathname);
        // Show content
        setTimeout(() => openModal(decoded.t, decoded.c), 500);
      }
    } catch (e) {
      // Invalid share data, ignore
    }
  }

  // ─── PDF 다운로드 ───
  function downloadPDF(html, title) {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>${title}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700&display=swap');
    body {
      font-family: 'Noto Sans KR', sans-serif;
      max-width: 800px;
      margin: 40px auto;
      padding: 0 40px;
      color: #1E293B;
      line-height: 1.8;
      font-size: 14px;
    }
    h1 { font-size: 24px; color: #3730A3; border-bottom: 2px solid #818CF8; padding-bottom: 8px; margin: 30px 0 16px; }
    h2 { font-size: 18px; margin: 24px 0 12px; }
    h3 { font-size: 15px; margin: 18px 0 8px; }
    table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 13px; }
    th, td { padding: 8px 12px; border: 1px solid #E2E8F0; text-align: left; }
    th { background: #F8FAFC; font-weight: 600; }
    blockquote { border-left: 4px solid #4F46E5; padding: 12px 16px; background: #F8FAFC; margin: 12px 0; }
    ul, ol { margin: 8px 0 16px 20px; }
    li { margin-bottom: 4px; }
    hr { border: none; border-top: 1px solid #E2E8F0; margin: 20px 0; }
    .footer { text-align: center; color: #94A3B8; font-size: 12px; margin-top: 40px; padding-top: 16px; border-top: 1px solid #E2E8F0; }
  </style>
</head>
<body>
  ${html}
  <div class="footer">
    DigiLitAI - 디지털 리터러시 & AI 활용 강의자료 플랫폼 | ${new Date().toLocaleDateString('ko-KR')}
  </div>
  <script>
    window.onload = function() {
      window.print();
    };
  <\/script>
</body>
</html>`);
    printWindow.document.close();
  }

  // ─── 인쇄 ───
  function printContent(html, title) {
    downloadPDF(html, title); // Same logic, opens print dialog
  }

  // ─── 클립보드 복사 ───
  function copyToClipboard(html, message) {
    const text = stripHtml(html);
    navigator.clipboard.writeText(text).then(() => {
      showToast(message);
    }).catch(() => {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      showToast(message);
    });
  }

  // ─── 유틸리티 ───
  function stripHtml(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return doc.body.textContent || '';
  }

  function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.remove('hidden');
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.classList.add('hidden'), 300);
    }, 3000);
  }

  function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  function restoreApiKey() {
    const saved = localStorage.getItem('digilit_gemini_key');
    if (saved) apiKeyInput.value = saved;
  }

  // ─── 시작 ───
  document.addEventListener('DOMContentLoaded', init);
})();
