/**
 * DigiLitAI - 사전 제작 강의자료 템플릿 데이터
 * 12개의 전문 강의자료 (대학생/성인 대상)
 */

const TEMPLATES = [
  // ─── 디지털 리터러시 ───
  {
    id: 'dl-01',
    title: '디지털 리터러시의 이해와 핵심 역량',
    category: 'digital-literacy',
    categoryLabel: '디지털 리터러시',
    icon: 'fas fa-globe',
    iconColor: 'blue',
    description: '디지털 시대에 필요한 기본 역량을 체계적으로 학습합니다. 정보 탐색, 비판적 사고, 디지털 커뮤니케이션 능력을 다룹니다.',
    tags: ['디지털 역량', '정보 탐색', '비판적 사고'],
    duration: '50분',
    format: '강의 + 토론',
    content: `
<h1>디지털 리터러시의 이해와 핵심 역량</h1>

<h2>1. 학습 목표</h2>
<ul>
  <li>디지털 리터러시의 개념과 중요성을 설명할 수 있다</li>
  <li>디지털 리터러시의 핵심 구성요소를 구분할 수 있다</li>
  <li>자신의 디지털 리터러시 수준을 진단하고 개선 방향을 설정할 수 있다</li>
</ul>

<h2>2. 디지털 리터러시란?</h2>
<p><strong>디지털 리터러시(Digital Literacy)</strong>란 디지털 기술을 이해하고, 정보를 효과적으로 탐색·평가·활용하며, 디지털 환경에서 책임감 있게 소통하고 창작할 수 있는 종합적 능력입니다.</p>

<h3>전통적 리터러시 vs 디지털 리터러시</h3>
<table>
  <thead>
    <tr><th>구분</th><th>전통적 리터러시</th><th>디지털 리터러시</th></tr>
  </thead>
  <tbody>
    <tr><td>매체</td><td>인쇄물 (책, 신문)</td><td>디지털 미디어 (웹, 앱, SNS)</td></tr>
    <tr><td>정보 흐름</td><td>일방향</td><td>쌍방향, 다방향</td></tr>
    <tr><td>필요 역량</td><td>읽기, 쓰기</td><td>탐색, 평가, 창작, 소통, 보안</td></tr>
    <tr><td>정보 신뢰성</td><td>출판 검증 체계</td><td>자가 검증 필요 (팩트체크)</td></tr>
  </tbody>
</table>

<h2>3. 디지털 리터러시의 5대 핵심 역량</h2>

<h3>3.1 정보 리터러시 (Information Literacy)</h3>
<p>원하는 정보를 빠르고 정확하게 찾아내고, 그 정보가 믿을 만한지 판단하는 능력입니다.</p>
<ul>
  <li><strong>효과적인 검색 전략 수립</strong>: 구글 검색 시 따옴표("")로 정확한 문구 검색, site: 명령어로 특정 사이트 내 검색, filetype:pdf로 문서 유형 한정 등 고급 검색 기능 활용</li>
  <li><strong>정보의 신뢰성과 편향 평가</strong>: "이 정보를 누가, 왜 만들었는가?"를 항상 질문하기. 예를 들어, 건강 정보를 검색할 때 개인 블로그보다 서울대학교 의학정보나 질병관리청 자료가 더 신뢰할 수 있음</li>
  <li><strong>다양한 출처의 정보 종합</strong>: 하나의 뉴스 기사만 읽지 말고, 같은 사안에 대해 최소 3개 이상의 언론사 보도를 비교하여 전체 그림을 파악하기</li>
</ul>

<h3>3.2 미디어 리터러시 (Media Literacy)</h3>
<p>뉴스, SNS, 유튜브 등 각종 미디어 콘텐츠를 비판적으로 읽고 분석하는 능력입니다.</p>
<ul>
  <li><strong>미디어 메시지의 비판적 분석</strong>: 뉴스 기사의 제목과 내용이 일치하는지, 자극적인 표현으로 클릭을 유도하는 "낚시 기사(Clickbait)"는 아닌지 확인하기</li>
  <li><strong>허위정보(Fake News) 식별</strong>: AI로 만든 가짜 이미지, 맥락에서 벗어나 재사용된 사진, 출처가 불분명한 "카더라 통신" 등을 구별하는 법 익히기</li>
  <li><strong>미디어 제작자의 의도 파악</strong>: "이 콘텐츠가 나에게 무엇을 하게 하려 하는가?" (구매, 투표, 분노, 공유 등) 의도를 읽는 습관 기르기</li>
</ul>

<h3>3.3 디지털 커뮤니케이션 (Digital Communication)</h3>
<p>온라인 환경에서 다른 사람과 효과적이고 예의 바르게 소통하는 능력입니다.</p>
<ul>
  <li><strong>온라인 예절(네티켓)과 디지털 시민의식</strong>: 익명이라도 상대방을 존중하는 표현 사용, 대문자/느낌표 남용은 소리 지르는 것과 같다는 것을 인식, 답장 시 적절한 시간 내 응답 등</li>
  <li><strong>목적에 맞는 디지털 도구 선택</strong>: 공식적 소통은 이메일, 빠른 업무 소통은 슬랙/팀즈, 브레인스토밍은 패들렛/미로, 파일 공유는 구글 드라이브 등 상황에 맞는 도구 선택</li>
  <li><strong>효과적인 온라인 협업</strong>: Google Docs로 실시간 공동 문서 편집, Notion으로 프로젝트 관리, Zoom/Meet으로 원격 회의 등 협업 도구 실전 활용</li>
</ul>

<h3>3.4 디지털 안전 (Digital Safety)</h3>
<p>온라인에서 자신의 정보와 기기를 안전하게 보호하는 능력입니다.</p>
<ul>
  <li><strong>개인정보 보호와 프라이버시</strong>: SNS에 주민등록번호, 집 주소, 여행 일정 등 민감한 정보를 올리지 않기. 앱 설치 시 불필요한 권한(카메라, 위치, 연락처) 요청을 거부하는 습관</li>
  <li><strong>사이버 보안 기초</strong>: 비밀번호는 최소 12자 이상 + 영문/숫자/특수문자 조합, 서비스마다 다른 비밀번호 사용, "당첨되었습니다" 같은 피싱 메시지를 무시하고 신고하기</li>
  <li><strong>디지털 발자국(Digital Footprint) 관리</strong>: 내가 인터넷에 남긴 모든 흔적(댓글, 사진, 검색 기록 등)은 삭제가 매우 어렵다는 점을 인식하고, 게시 전 "10년 후에도 괜찮을 내용인가?" 자문하기</li>
</ul>

<h3>3.5 디지털 창작 (Digital Creation)</h3>
<p>디지털 도구를 활용하여 유용하고 창의적인 콘텐츠를 만들어내는 능력입니다.</p>
<ul>
  <li><strong>디지털 콘텐츠 제작 능력</strong>: Canva로 카드뉴스/포스터 만들기, CapCut으로 숏폼 영상 편집, Notion으로 포트폴리오 페이지 구성 등 실전 제작 경험</li>
  <li><strong>저작권과 크리에이티브 커먼즈 이해</strong>: 다른 사람의 사진/음악을 사용할 때 반드시 라이선스 확인. Unsplash(무료 사진), Pixabay(무료 미디어), CC 라이선스 검색 등 합법적 자료 활용법</li>
  <li><strong>AI 도구를 활용한 생산성 향상</strong>: ChatGPT로 글쓰기 초안 잡기, Gemini로 정보 요약하기, DALL-E/Midjourney로 삽화 생성하기 등 AI를 창작의 보조 도구로 활용</li>
</ul>

<h2>4. 실습 활동: 나의 디지털 리터러시 진단</h2>
<p>아래 항목에 대해 1(매우 부족) ~ 5(매우 우수)로 자가 평가하세요:</p>
<table>
  <thead>
    <tr><th>역량 영역</th><th>세부 항목</th><th>점수 (1~5)</th></tr>
  </thead>
  <tbody>
    <tr><td rowspan="2">정보 리터러시</td><td>검색 엔진 고급 기능 활용</td><td></td></tr>
    <tr><td>출처의 신뢰성 평가</td><td></td></tr>
    <tr><td rowspan="2">미디어 리터러시</td><td>뉴스 팩트체크 수행</td><td></td></tr>
    <tr><td>미디어 편향 인식</td><td></td></tr>
    <tr><td rowspan="2">디지털 커뮤니케이션</td><td>온라인 협업 도구 활용</td><td></td></tr>
    <tr><td>디지털 프레젠테이션 제작</td><td></td></tr>
    <tr><td rowspan="2">디지털 안전</td><td>강력한 비밀번호 관리</td><td></td></tr>
    <tr><td>개인정보 보호 설정</td><td></td></tr>
    <tr><td rowspan="2">디지털 창작</td><td>멀티미디어 콘텐츠 제작</td><td></td></tr>
    <tr><td>AI 도구 활용 경험</td><td></td></tr>
  </tbody>
</table>

<h2>5. 토론 주제</h2>
<blockquote>
"디지털 네이티브(Digital Native)로 태어났다고 해서 디지털 리터러시가 높은 것은 아니다." 이 주장에 대해 어떻게 생각하십니까? 구체적인 근거를 들어 토론해 봅시다.
</blockquote>

<h2>6. 핵심 정리</h2>
<ul>
  <li>디지털 리터러시는 단순한 기술 사용 능력이 아닌 <strong>비판적 사고 + 윤리적 판단 + 창의적 활용</strong>을 포함하는 종합 역량</li>
  <li>5대 핵심 역량: 정보, 미디어, 커뮤니케이션, 안전, 창작</li>
  <li>자가 진단을 통해 부족한 영역을 인식하고 지속적으로 개발해야 함</li>
</ul>

<h2>7. 과제</h2>
<ol>
  <li>자가 진단 결과에서 가장 낮은 점수의 영역 1가지를 선택하여, 1주일간 개선 계획을 수립하고 실행 결과를 보고서로 제출하세요.</li>
  <li>최근 1주일 내 접한 온라인 뉴스 1건에 대해 팩트체크를 수행하고 결과를 공유하세요.</li>
</ol>
`
  },

  {
    id: 'dl-02',
    title: '온라인 정보 평가와 팩트체크 실전',
    category: 'digital-literacy',
    categoryLabel: '디지털 리터러시',
    icon: 'fas fa-search',
    iconColor: 'cyan',
    description: '허위정보를 식별하고 팩트체크하는 실전 기법을 학습합니다. CRAAP 테스트, 래터럴 리딩 등 검증 방법론을 실습합니다.',
    tags: ['팩트체크', 'CRAAP 테스트', '허위정보'],
    duration: '75분',
    format: '강의 + 실습',
    content: `
<h1>온라인 정보 평가와 팩트체크 실전</h1>

<h2>1. 학습 목표</h2>
<ul>
  <li>CRAAP 테스트를 활용하여 온라인 정보의 신뢰성을 평가할 수 있다</li>
  <li>래터럴 리딩(Lateral Reading) 기법을 실행할 수 있다</li>
  <li>주요 팩트체크 도구와 사이트를 활용할 수 있다</li>
</ul>

<h2>2. 왜 정보 평가가 중요한가?</h2>
<p>디지털 환경에서는 누구나 정보를 생산·배포할 수 있으며, AI 기술의 발전으로 딥페이크, 생성형 AI 콘텐츠 등 <strong>허위정보의 정교함이 급격히 증가</strong>하고 있습니다.</p>

<h3>허위정보의 유형</h3>
<table>
  <thead>
    <tr><th>유형</th><th>설명</th><th>예시</th></tr>
  </thead>
  <tbody>
    <tr><td>오정보(Misinformation)</td><td>실수로 퍼진 잘못된 정보</td><td>확인 없이 공유된 루머</td></tr>
    <tr><td>가짜뉴스(Disinformation)</td><td>의도적으로 만든 거짓 정보</td><td>정치적 목적의 조작 기사</td></tr>
    <tr><td>말정보(Malinformation)</td><td>사실이지만 해를 끼치려는 의도</td><td>맥락 없이 공개된 개인정보</td></tr>
    <tr><td>딥페이크(Deepfake)</td><td>AI로 생성된 가짜 영상/음성</td><td>유명인 합성 영상</td></tr>
  </tbody>
</table>

<h2>3. CRAAP 테스트</h2>
<p>정보의 신뢰성을 체계적으로 평가하는 프레임워크입니다:</p>

<table>
  <thead>
    <tr><th>기준</th><th>핵심 질문</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>C</strong>urrency (최신성)</td><td>정보가 언제 작성/수정되었는가? 해당 주제에 충분히 최신인가?</td></tr>
    <tr><td><strong>R</strong>elevance (관련성)</td><td>내 목적에 적합한 정보인가? 대상 독자는 누구인가?</td></tr>
    <tr><td><strong>A</strong>uthority (권위성)</td><td>저자/출판사의 자격과 전문성은? 연락 정보가 있는가?</td></tr>
    <tr><td><strong>A</strong>ccuracy (정확성)</td><td>출처가 명시되어 있는가? 다른 출처에서 검증 가능한가?</td></tr>
    <tr><td><strong>P</strong>urpose (목적성)</td><td>정보의 의도는? (교육, 판매, 설득, 오락) 편향이 있는가?</td></tr>
  </tbody>
</table>

<h2>4. 래터럴 리딩(Lateral Reading)</h2>
<p>전문 팩트체커들이 사용하는 검증 기법으로, 해당 사이트를 깊이 읽는 대신 <strong>다른 탭을 열어 외부에서 해당 출처를 검증</strong>하는 방법입니다.</p>

<h3>실행 단계</h3>
<ol>
  <li>해당 정보/사이트를 보자마자 <strong>새 탭을 연다</strong></li>
  <li>해당 출처/저자에 대해 <strong>외부 검색</strong>을 수행한다</li>
  <li>위키백과, 학술DB, 뉴스 등에서 <strong>평판을 확인</strong>한다</li>
  <li>확인된 신뢰도를 바탕으로 <strong>원래 정보를 판단</strong>한다</li>
</ol>

<h2>5. 실전 팩트체크 도구</h2>
<table>
  <thead>
    <tr><th>도구</th><th>용도</th><th>URL</th></tr>
  </thead>
  <tbody>
    <tr><td>SNU 팩트체크</td><td>한국어 뉴스 팩트체크</td><td>factcheck.snu.ac.kr</td></tr>
    <tr><td>Google Fact Check</td><td>글로벌 팩트체크 검색</td><td>toolbox.google.com/factcheck</td></tr>
    <tr><td>TinEye / Google 이미지 검색</td><td>이미지 역추적</td><td>tineye.com</td></tr>
    <tr><td>Wayback Machine</td><td>웹페이지 변경 이력</td><td>web.archive.org</td></tr>
    <tr><td>AI 텍스트 탐지기</td><td>AI 생성 텍스트 감별</td><td>다양한 무료 도구 존재</td></tr>
  </tbody>
</table>

<h2>6. 실습: 팩트체크 워크시트</h2>
<p>아래 주어진 정보(강사 제공)에 대해 CRAAP 테스트와 래터럴 리딩을 실행하세요:</p>
<table>
  <thead>
    <tr><th>평가 항목</th><th>나의 평가 (1~5)</th><th>근거</th></tr>
  </thead>
  <tbody>
    <tr><td>최신성 (Currency)</td><td></td><td></td></tr>
    <tr><td>관련성 (Relevance)</td><td></td><td></td></tr>
    <tr><td>권위성 (Authority)</td><td></td><td></td></tr>
    <tr><td>정확성 (Accuracy)</td><td></td><td></td></tr>
    <tr><td>목적성 (Purpose)</td><td></td><td></td></tr>
    <tr><td colspan="3"><strong>종합 판단:</strong> 신뢰할 수 있다 / 주의 필요 / 신뢰하기 어렵다</td></tr>
  </tbody>
</table>

<h2>7. 핵심 정리</h2>
<ul>
  <li>정보를 그대로 받아들이지 말고, <strong>체계적 검증 프레임워크</strong>를 활용하자</li>
  <li>CRAAP 테스트 = 최신성, 관련성, 권위성, 정확성, 목적성</li>
  <li>래터럴 리딩 = 사이트 내부가 아닌 외부에서 출처를 검증</li>
  <li>AI 시대에는 이미지/영상/텍스트 모두 조작 가능성을 고려해야 함</li>
</ul>
`
  },

  // ─── AI 기초 ───
  {
    id: 'ai-01',
    title: 'AI와 머신러닝 기초 개념',
    category: 'ai-basics',
    categoryLabel: 'AI 기초',
    icon: 'fas fa-brain',
    iconColor: 'purple',
    description: 'AI, 머신러닝, 딥러닝의 기본 개념과 차이점을 이해합니다. 비전공자도 이해할 수 있는 수준으로 설명합니다.',
    tags: ['AI 기초', '머신러닝', '딥러닝'],
    duration: '50분',
    format: '강의',
    content: `
<h1>AI와 머신러닝 기초 개념</h1>

<h2>1. 학습 목표</h2>
<ul>
  <li>인공지능(AI), 머신러닝(ML), 딥러닝(DL)의 관계와 차이를 설명할 수 있다</li>
  <li>머신러닝의 주요 학습 유형을 구분할 수 있다</li>
  <li>생성형 AI의 기본 원리를 이해할 수 있다</li>
</ul>

<h2>2. AI의 개념과 역사</h2>
<p><strong>인공지능(Artificial Intelligence)</strong>이란 인간의 학습, 추론, 판단 등 지적 능력을 컴퓨터로 구현하는 기술의 총칭입니다.</p>

<h3>AI 발전의 주요 이정표</h3>
<table>
  <thead>
    <tr><th>시기</th><th>사건</th><th>의의</th></tr>
  </thead>
  <tbody>
    <tr><td>1950</td><td>앨런 튜링의 튜링 테스트 제안</td><td>기계 지능의 기준 제시</td></tr>
    <tr><td>1956</td><td>다트머스 회의</td><td>'인공지능' 용어 탄생</td></tr>
    <tr><td>1997</td><td>딥블루 vs 카스파로프</td><td>체스에서 인간 챔피언 승리</td></tr>
    <tr><td>2016</td><td>알파고 vs 이세돌</td><td>바둑에서 인간 최고수 승리</td></tr>
    <tr><td>2022</td><td>ChatGPT 출시</td><td>생성형 AI의 대중화</td></tr>
    <tr><td>2024~</td><td>멀티모달 AI 시대</td><td>텍스트+이미지+영상+음성 통합</td></tr>
  </tbody>
</table>

<h2>3. AI > 머신러닝 > 딥러닝</h2>
<p>이 세 개념은 <strong>포함 관계</strong>입니다:</p>
<ul>
  <li><strong>AI (인공지능)</strong>: 가장 넓은 개념. 인간의 지능을 모방하는 모든 기술</li>
  <li><strong>ML (머신러닝)</strong>: AI의 하위 분야. 데이터에서 패턴을 학습하는 알고리즘</li>
  <li><strong>DL (딥러닝)</strong>: ML의 하위 분야. 인공신경망을 깊게 쌓아 복잡한 패턴 학습</li>
</ul>

<h3>비유로 이해하기</h3>
<blockquote>
AI = "운동" (넓은 개념)<br>
머신러닝 = "구기 운동" (데이터로 배우는 방식)<br>
딥러닝 = "축구" (신경망이라는 특정 구조 사용)
</blockquote>

<h2>4. 머신러닝의 학습 유형</h2>
<table>
  <thead>
    <tr><th>유형</th><th>설명</th><th>예시</th></tr>
  </thead>
  <tbody>
    <tr><td>지도학습 (Supervised)</td><td>정답이 있는 데이터로 학습</td><td>스팸 메일 분류, 이미지 인식</td></tr>
    <tr><td>비지도학습 (Unsupervised)</td><td>정답 없이 패턴 발견</td><td>고객 세분화, 이상 탐지</td></tr>
    <tr><td>강화학습 (Reinforcement)</td><td>보상/벌칙으로 최적 행동 학습</td><td>게임 AI, 로봇 제어</td></tr>
  </tbody>
</table>

<h2>5. 생성형 AI의 원리</h2>
<p><strong>생성형 AI (Generative AI)</strong>는 기존 데이터를 학습하여 새로운 콘텐츠를 생성하는 AI입니다.</p>

<h3>대규모 언어 모델(LLM)의 동작 원리</h3>
<p>쉽게 비유하면, LLM은 "엄청나게 많은 책을 읽은 후, 빈칸 채우기를 초고속으로 하는 시스템"입니다.</p>
<ol>
  <li><strong>학습 단계(Pre-training)</strong>: 인터넷의 수조 개 문장에서 "어떤 단어 다음에 어떤 단어가 올 확률이 높은지" 패턴을 학습합니다. 예: "오늘 날씨가 정말 ___" → "좋다/덥다/춥다" 등의 확률을 계산</li>
  <li><strong>미세조정(Fine-tuning)</strong>: 특정 작업(질문 응답, 요약, 번역 등)에 맞게 추가 학습을 진행합니다. 마치 의대를 졸업한 후 전문의 수련을 받는 것과 비슷합니다</li>
  <li><strong>추론 단계(Inference)</strong>: 사용자가 입력한 텍스트(프롬프트)의 맥락을 분석하여, 가장 적절한 다음 단어를 하나씩 예측하며 문장을 완성합니다. ChatGPT의 응답이 한 글자씩 나타나는 이유가 바로 이것입니다</li>
  <li><strong>RLHF (인간 피드백 기반 강화학습)</strong>: 인간 평가자들이 AI 응답에 점수를 매기고, AI가 더 좋은 점수를 받는 방향으로 학습합니다. 이 과정 덕분에 AI가 더 자연스럽고 유용한 대답을 할 수 있게 됩니다</li>
</ol>

<h3>주요 생성형 AI 도구</h3>
<table>
  <thead>
    <tr><th>분야</th><th>도구</th><th>특징</th></tr>
  </thead>
  <tbody>
    <tr><td>텍스트</td><td>ChatGPT, Claude, Gemini</td><td>대화형 텍스트 생성</td></tr>
    <tr><td>이미지</td><td>DALL-E, Midjourney, Stable Diffusion</td><td>텍스트→이미지 생성</td></tr>
    <tr><td>영상</td><td>Sora, Runway</td><td>텍스트→영상 생성</td></tr>
    <tr><td>코드</td><td>GitHub Copilot, Cursor</td><td>코드 자동 완성/생성</td></tr>
    <tr><td>음악</td><td>Suno, Udio</td><td>텍스트→음악 생성</td></tr>
  </tbody>
</table>

<h2>6. AI의 한계와 주의점</h2>
<p>AI는 강력한 도구이지만, 완벽하지 않습니다. 아래 한계를 반드시 인식해야 합니다:</p>
<ul>
  <li><strong>환각(Hallucination)</strong>: AI가 실제로 존재하지 않는 정보를 마치 사실처럼 자신 있게 답변하는 현상입니다. 예를 들어, 존재하지 않는 논문 제목과 저자를 지어내거나, 가짜 통계 수치를 제시할 수 있습니다. <em>대응법: AI 답변의 핵심 사실은 반드시 별도로 검증하세요.</em></li>
  <li><strong>편향(Bias)</strong>: AI가 학습한 데이터에 포함된 사회적 편견이 결과에 반영됩니다. 예를 들어, "CEO 이미지 생성"을 요청하면 대부분 중년 백인 남성 이미지를 생성하는 경우가 있습니다. <em>대응법: AI 결과를 비판적으로 살피고, 다양성을 명시적으로 요청하세요.</em></li>
  <li><strong>블랙박스(Black Box)</strong>: AI가 왜 그런 답을 했는지 내부 과정을 설명하기 어렵습니다. 마치 정답을 말하면서도 풀이 과정을 보여주지 못하는 학생과 비슷합니다. <em>대응법: 중요한 의사결정에 AI만 의존하지 마세요.</em></li>
  <li><strong>최신성 한계</strong>: AI는 학습 데이터의 마감일까지만 알고 있습니다. 예를 들어, 어제 발생한 뉴스나 최신 법률 개정 내용은 알지 못할 수 있습니다. <em>대응법: 최신 정보가 필요하면 웹 검색 기능이 있는 AI(Perplexity, Gemini 등)를 활용하세요.</em></li>
</ul>

<h2>7. 핵심 정리</h2>
<ul>
  <li>AI ⊃ 머신러닝 ⊃ 딥러닝 (포함 관계)</li>
  <li>머신러닝: 지도학습, 비지도학습, 강화학습</li>
  <li>생성형 AI: 대규모 데이터 학습 → 새로운 콘텐츠 생성</li>
  <li>AI는 만능이 아님 — 환각, 편향, 블랙박스 등 한계 인식 필요</li>
</ul>
`
  },

  {
    id: 'ai-02',
    title: '생성형 AI 서비스 비교와 활용 전략',
    category: 'ai-basics',
    categoryLabel: 'AI 기초',
    icon: 'fas fa-robot',
    iconColor: 'blue',
    description: 'ChatGPT, Claude, Gemini 등 주요 생성형 AI의 특징을 비교하고, 목적에 맞는 활용 전략을 수립합니다.',
    tags: ['ChatGPT', 'Claude', 'Gemini'],
    duration: '50분',
    format: '강의 + 비교 실습',
    content: `
<h1>생성형 AI 서비스 비교와 활용 전략</h1>

<h2>1. 학습 목표</h2>
<ul>
  <li>주요 생성형 AI 서비스의 특징과 차이점을 비교할 수 있다</li>
  <li>과제/업무 유형에 따라 적합한 AI 도구를 선택할 수 있다</li>
  <li>무료/유료 서비스의 차이를 이해하고 효율적으로 활용할 수 있다</li>
</ul>

<h2>2. 주요 생성형 AI 서비스 비교</h2>
<table>
  <thead>
    <tr><th>서비스</th><th>개발사</th><th>강점</th><th>무료 범위</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>ChatGPT</strong></td><td>OpenAI</td><td>범용성, 플러그인 생태계, 이미지 생성</td><td>GPT-4o mini 무제한</td></tr>
    <tr><td><strong>Claude</strong></td><td>Anthropic</td><td>긴 문서 분석, 정확한 지시 따르기, 코딩</td><td>일일 사용량 제한</td></tr>
    <tr><td><strong>Gemini</strong></td><td>Google</td><td>Google 서비스 연동, 실시간 검색</td><td>Gemini 기본 무료</td></tr>
    <tr><td><strong>Copilot</strong></td><td>Microsoft</td><td>Office 통합, Bing 검색 연동</td><td>기본 무료</td></tr>
    <tr><td><strong>Perplexity</strong></td><td>Perplexity AI</td><td>출처 기반 답변, 연구/검색 특화</td><td>일일 검색 제한</td></tr>
  </tbody>
</table>

<h2>3. 용도별 최적 AI 선택 가이드</h2>
<table>
  <thead>
    <tr><th>용도</th><th>추천 AI</th><th>이유</th></tr>
  </thead>
  <tbody>
    <tr><td>보고서/논문 작성</td><td>Claude, ChatGPT</td><td>긴 문서 처리, 구조화된 출력</td></tr>
    <tr><td>실시간 정보 검색</td><td>Perplexity, Gemini</td><td>웹 검색 통합, 출처 제공</td></tr>
    <tr><td>이미지 생성</td><td>ChatGPT (DALL-E), Midjourney</td><td>텍스트→이미지 변환</td></tr>
    <tr><td>코딩/프로그래밍</td><td>Claude, GitHub Copilot</td><td>정확한 코드 생성, 디버깅</td></tr>
    <tr><td>데이터 분석</td><td>ChatGPT (Code Interpreter)</td><td>파일 업로드, 차트 생성</td></tr>
    <tr><td>프레젠테이션</td><td>Gamma, ChatGPT</td><td>슬라이드 자동 생성</td></tr>
    <tr><td>번역/다국어</td><td>ChatGPT, Claude</td><td>맥락 이해 기반 번역</td></tr>
  </tbody>
</table>

<h2>4. 효과적인 활용 전략</h2>

<h3>4.1 AI 도구 조합 전략</h3>
<ol>
  <li>Perplexity로 최신 정보와 출처를 검색</li>
  <li>Claude/ChatGPT로 수집한 정보를 정리·분석</li>
  <li>ChatGPT/Gamma로 프레젠테이션 초안 생성</li>
  <li>최종적으로 인간이 검토·수정·완성</li>
</ol>

<h3>4.2 AI 활용 시 주의사항</h3>
<ul>
  <li>AI 출력은 반드시 <strong>사실 확인(팩트체크)</strong> 필요</li>
  <li>학술 과제에서 AI 사용 시 <strong>학교/기관 정책</strong> 확인</li>
  <li>개인정보나 기밀정보를 AI에 입력하지 않기</li>
  <li>AI 생성물의 <strong>저작권</strong> 이슈 인식</li>
</ul>

<h2>5. 실습: AI 도구 비교 체험</h2>
<p>동일한 질문을 2개 이상의 AI 서비스에 입력하고 결과를 비교하세요:</p>
<blockquote>
질문 예시: "디지털 트윈(Digital Twin) 기술이 제조업에서 어떻게 활용되고 있는지 최근 사례와 함께 설명해주세요."
</blockquote>

<table>
  <thead>
    <tr><th>비교 항목</th><th>AI 서비스 A</th><th>AI 서비스 B</th></tr>
  </thead>
  <tbody>
    <tr><td>답변의 정확성</td><td></td><td></td></tr>
    <tr><td>출처 제공 여부</td><td></td><td></td></tr>
    <tr><td>답변의 구조화</td><td></td><td></td></tr>
    <tr><td>최신 정보 반영</td><td></td><td></td></tr>
    <tr><td>답변의 깊이</td><td></td><td></td></tr>
    <tr><td>종합 평가</td><td></td><td></td></tr>
  </tbody>
</table>

<h2>6. 핵심 정리</h2>
<ul>
  <li>하나의 AI에 의존하지 말고, <strong>목적에 맞는 AI를 선택</strong>하자</li>
  <li>여러 AI를 <strong>조합하여 사용</strong>하면 더 좋은 결과를 얻을 수 있다</li>
  <li>AI는 <strong>도구</strong>이지 답이 아니다 — 최종 판단은 인간이 해야 한다</li>
</ul>
`
  },

  // ─── AI 도구 활용 ───
  {
    id: 'tool-01',
    title: '프롬프트 엔지니어링 기초와 실전',
    category: 'ai-tools',
    categoryLabel: 'AI 도구 활용',
    icon: 'fas fa-keyboard',
    iconColor: 'amber',
    description: '효과적인 프롬프트 작성법을 학습합니다. 역할 부여, 맥락 제공, 단계적 지시 등 핵심 기법을 실습합니다.',
    tags: ['프롬프트', 'ChatGPT', '효과적 질문'],
    duration: '75분',
    format: '강의 + 실습',
    content: `
<h1>프롬프트 엔지니어링 기초와 실전</h1>

<h2>1. 학습 목표</h2>
<ul>
  <li>효과적인 프롬프트의 핵심 요소를 이해하고 적용할 수 있다</li>
  <li>주요 프롬프트 기법(역할 부여, 맥락, 구조화)을 실행할 수 있다</li>
  <li>다양한 과제 유형에 맞는 프롬프트를 설계할 수 있다</li>
</ul>

<h2>2. 프롬프트 엔지니어링이란?</h2>
<p>AI에게 원하는 결과를 얻기 위해 <strong>입력(프롬프트)을 체계적으로 설계</strong>하는 기술입니다. 같은 AI라도 프롬프트에 따라 결과 품질이 크게 달라집니다.</p>

<h3>나쁜 프롬프트 vs 좋은 프롬프트</h3>
<table>
  <thead>
    <tr><th>나쁜 프롬프트</th><th>좋은 프롬프트</th></tr>
  </thead>
  <tbody>
    <tr>
      <td>"AI에 대해 알려줘"</td>
      <td>"대학교 교양과목 수강생(비전공자)을 대상으로, 인공지능의 역사와 주요 기술을 500자 이내로 요약해줘. 핵심 용어는 볼드 처리하고, 표로 정리해줘."</td>
    </tr>
  </tbody>
</table>

<h2>3. 효과적인 프롬프트의 5대 요소</h2>

<h3>3.1 역할 부여 (Role)</h3>
<p>AI에게 특정 전문가의 역할을 부여하면 답변의 관점과 깊이가 달라집니다.</p>
<blockquote>
"너는 10년 경력의 데이터 분석가야. 비전공자 학생에게..."
</blockquote>

<h3>3.2 맥락 제공 (Context)</h3>
<p>배경 정보, 대상, 상황을 구체적으로 알려줍니다.</p>
<blockquote>
"대학교 3학년 경영학과 학생들을 대상으로 하는 수업에서, 이들은 통계 기초 지식은 있지만 프로그래밍 경험은 없습니다."
</blockquote>

<h3>3.3 구체적 지시 (Instruction)</h3>
<p>원하는 작업을 명확하고 구체적으로 지시합니다.</p>
<blockquote>
"다음 조건으로 강의 개요를 작성해줘: 1) 50분 분량 2) 이론 30분 + 실습 20분 3) 학습 목표 3개 포함"
</blockquote>

<h3>3.4 출력 형식 (Format)</h3>
<p>원하는 결과물의 형태를 지정합니다.</p>
<blockquote>
"표 형식으로 정리해줘" / "마크다운으로 작성해줘" / "번호 목록으로 나열해줘"
</blockquote>

<h3>3.5 예시 제공 (Examples)</h3>
<p>원하는 결과물의 샘플을 제공하면 AI가 패턴을 파악합니다.</p>
<blockquote>
"아래 예시와 같은 형식으로 작성해줘:<br>
[예시] 주제: OO | 난이도: 중 | 소요시간: 30분 | 설명: ..."
</blockquote>

<h2>4. 고급 프롬프트 기법</h2>

<h3>Chain of Thought (단계적 사고)</h3>
<p>"단계별로 생각해서 답해줘" 또는 "이유를 먼저 설명하고 결론을 내려줘"를 추가하면, AI가 논리적으로 사고하여 복잡한 문제에서 더 정확한 답을 제공합니다.</p>
<blockquote>
<strong>예시:</strong><br>
<strong>일반 프롬프트:</strong> "1000명 중 암 검사 양성 판정을 받은 사람이 실제로 암일 확률은?"<br>
<strong>CoT 프롬프트:</strong> "1000명 중 암 검사 양성 판정을 받은 사람이 실제로 암일 확률은 얼마인가? <em>단계별로 계산 과정을 보여주며 풀어줘.</em>"<br>
→ CoT를 사용하면 AI가 유병률, 민감도, 특이도를 순서대로 적용하여 정확한 답을 도출
</blockquote>

<h3>Few-shot Prompting (예시 기반 학습)</h3>
<p>원하는 결과물의 예시를 2~3개 먼저 보여주면, AI가 패턴을 파악하여 같은 스타일로 답합니다. 직접 설명하기 어려운 형식이나 톤을 전달할 때 매우 효과적입니다.</p>
<blockquote>
<strong>예시:</strong><br>
"아래 형식으로 용어를 정리해줘:<br>
<strong>클라우드 컴퓨팅</strong>: 인터넷을 통해 컴퓨팅 자원을 빌려 쓰는 것 | 비유: 전기를 직접 만들지 않고 전력회사에서 공급받는 것과 같음<br>
<strong>빅데이터</strong>: 기존 방식으로 처리하기 어려운 대규모 데이터 | 비유: 모래사장에서 금 알갱이를 찾는 기술<br>
이제 같은 형식으로 아래 용어들을 정리해줘: 블록체인, IoT, 메타버스, 디지털 트윈"
</blockquote>

<h3>반복 개선 (Iterative Refinement)</h3>
<p>한 번에 완벽한 결과를 기대하지 말고, AI와 대화하며 점진적으로 결과를 개선해 가는 전략입니다. 프로 작가도 여러 번 퇴고하듯, AI 활용도 마찬가지입니다.</p>
<ol>
  <li><strong>1차:</strong> 초기 프롬프트로 결과를 확인하고 방향을 잡습니다</li>
  <li><strong>2차:</strong> "더 구체적으로 써줘" / "분량을 500자로 늘려줘" / "표로 바꿔줘" 등 피드백합니다</li>
  <li><strong>3차:</strong> "3번 항목을 사례를 들어 설명해줘" / "전문 용어를 쉽게 풀어줘" 등 세부 수정합니다</li>
  <li><strong>최종:</strong> 만족할 때까지 반복하되, 보통 3~5회 수정이면 충분합니다</li>
</ol>

<h2>5. 실습: 프롬프트 작성 워크시트</h2>
<p>아래 과제에 대해 5대 요소를 포함한 프롬프트를 작성하세요:</p>

<p><strong>과제:</strong> "디지털 디톡스(Digital Detox)의 필요성에 대한 5분 발표 원고를 작성하라"</p>

<table>
  <thead>
    <tr><th>요소</th><th>작성 내용</th></tr>
  </thead>
  <tbody>
    <tr><td>역할 (Role)</td><td></td></tr>
    <tr><td>맥락 (Context)</td><td></td></tr>
    <tr><td>지시 (Instruction)</td><td></td></tr>
    <tr><td>형식 (Format)</td><td></td></tr>
    <tr><td>예시 (Examples)</td><td></td></tr>
  </tbody>
</table>

<p><strong>완성된 프롬프트:</strong></p>
<blockquote>(위 요소들을 조합하여 하나의 프롬프트로 작성하세요)</blockquote>

<h2>6. 핵심 정리</h2>
<ul>
  <li>프롬프트 품질이 AI 출력 품질을 결정한다</li>
  <li>5대 요소: 역할, 맥락, 지시, 형식, 예시</li>
  <li>고급 기법: Chain of Thought, Few-shot, 반복 개선</li>
  <li>한 번에 완벽한 프롬프트를 만들려 하지 말고, 반복적으로 개선하자</li>
</ul>
`
  },

  {
    id: 'tool-02',
    title: 'AI를 활용한 학술 글쓰기',
    category: 'ai-tools',
    categoryLabel: 'AI 도구 활용',
    icon: 'fas fa-pen-fancy',
    iconColor: 'green',
    description: 'AI를 학술 글쓰기의 보조 도구로 활용하는 방법을 배웁니다. 윤리적 사용 가이드라인을 포함합니다.',
    tags: ['학술 글쓰기', '보고서', '윤리'],
    duration: '50분',
    format: '강의 + 토론',
    content: `
<h1>AI를 활용한 학술 글쓰기</h1>

<h2>1. 학습 목표</h2>
<ul>
  <li>학술 글쓰기에서 AI를 보조 도구로 적절히 활용할 수 있다</li>
  <li>AI 활용의 윤리적 경계를 이해하고 지킬 수 있다</li>
  <li>AI를 활용한 글쓰기 워크플로우를 수립할 수 있다</li>
</ul>

<h2>2. AI 활용 학술 글쓰기의 원칙</h2>
<blockquote>
<strong>핵심 원칙:</strong> AI는 "대필자"가 아닌 "편집자/조수"로 활용한다.
최종 결과물에 대한 책임은 100% 작성자에게 있다.
</blockquote>

<h3>허용되는 활용 vs 주의해야 할 활용</h3>
<table>
  <thead>
    <tr><th>허용 (보조 도구)</th><th>주의 필요 (학교 정책 확인)</th><th>금지 (표절)</th></tr>
  </thead>
  <tbody>
    <tr><td>아이디어 브레인스토밍</td><td>초안의 문장 다듬기</td><td>AI 생성 텍스트를 그대로 제출</td></tr>
    <tr><td>개요(아웃라인) 구조 제안</td><td>번역 후 수정</td><td>AI가 작성한 것을 본인이 쓴 것처럼 제출</td></tr>
    <tr><td>문법/맞춤법 검사</td><td>데이터 분석 보조</td><td>출처 없이 AI 정보를 인용</td></tr>
    <tr><td>참고문헌 형식 정리</td><td>코드 생성 보조</td><td>AI로 시험 답안 작성</td></tr>
  </tbody>
</table>

<h2>3. AI 활용 글쓰기 워크플로우</h2>

<h3>단계 1: 주제 탐색 & 브레인스토밍</h3>
<p>AI에게 주제에 대한 다양한 관점과 하위 주제를 요청합니다.</p>
<blockquote>프롬프트 예시: "디지털 격차(Digital Divide)에 대한 학술 보고서를 작성하려고 해. 다룰 수 있는 하위 주제 10가지를 제안해줘."</blockquote>

<h3>단계 2: 아웃라인 설계</h3>
<p>선택한 주제로 논리적 구조를 설계합니다.</p>
<blockquote>프롬프트 예시: "'고령층 디지털 격차와 해소 방안'이라는 주제로 5페이지 분량의 보고서 아웃라인을 제안해줘."</blockquote>

<h3>단계 3: 자료 조사 보조</h3>
<p>관련 키워드, 검색 전략, 참고할 분야를 AI에게 물어봅니다.</p>
<blockquote>프롬프트 예시: "고령층 디지털 격차에 대해 연구하려면 어떤 키워드로 검색하면 좋을까? 학술 DB(Google Scholar, RISS, DBpia)에서 검색할 한국어/영어 키워드를 각각 5개씩 추천해줘."</blockquote>
<blockquote>
<strong>중요 주의사항:</strong> AI가 제시하는 참고문헌(논문 제목, 저자, 출판연도)은 <strong>절대로 그대로 인용하면 안 됩니다.</strong> AI는 실제로 존재하지 않는 가짜 논문을 그럴듯하게 만들어내는 경우(환각)가 매우 흔합니다. 반드시 Google Scholar, RISS 등에서 해당 논문이 실제로 존재하는지 확인하세요.
</blockquote>

<h3>단계 4: 초안 작성 (본인이 직접)</h3>
<p>아웃라인과 조사 내용을 바탕으로 <strong>본인이 직접 초안을 작성</strong>합니다.</p>

<h3>단계 5: AI를 활용한 수정/개선</h3>
<ul>
  <li>문법과 맞춤법 검사</li>
  <li>문장의 명확성 개선 제안 받기</li>
  <li>논리적 흐름 점검</li>
</ul>
<blockquote>프롬프트 예시: "아래 문단의 논리적 흐름을 점검하고 개선 제안을 해줘. 직접 수정하지 말고 제안만 해줘."</blockquote>

<h2>4. AI 활용 시 인용/표기 방법</h2>
<p>AI를 활용했다면 반드시 명시해야 합니다:</p>

<h3>방법론 섹션에 기재</h3>
<blockquote>
"본 보고서의 초안 구조 설계 과정에서 ChatGPT(GPT-4)를 활용하였다. 최종 내용은 필자가 직접 작성하고 검증하였다."
</blockquote>

<h3>APA 7판 스타일 인용 예시</h3>
<blockquote>
OpenAI. (2025). ChatGPT (GPT-4) [Large language model]. https://chat.openai.com
</blockquote>

<h2>5. 토론: AI 시대의 학술 윤리</h2>
<blockquote>
"AI가 보편화된 시대에 '자신의 글'이란 무엇인가?<br>
AI 도움을 받은 글과 AI가 대신 쓴 글의 경계는 어디인가?"
</blockquote>

<h2>6. 핵심 정리</h2>
<ul>
  <li>AI는 글쓰기의 <strong>보조 도구</strong>이지, 대필자가 아니다</li>
  <li><strong>워크플로우</strong>: 브레인스토밍 → 아웃라인 → 조사 → 직접 작성 → AI 검토</li>
  <li>AI 활용 사실은 반드시 <strong>명시적으로 표기</strong>해야 한다</li>
  <li>학교/기관의 <strong>AI 사용 정책</strong>을 반드시 확인하자</li>
</ul>
`
  },

  {
    id: 'tool-03',
    title: 'AI 이미지 생성과 활용',
    category: 'ai-tools',
    categoryLabel: 'AI 도구 활용',
    icon: 'fas fa-image',
    iconColor: 'rose',
    description: 'DALL-E, Midjourney 등 AI 이미지 생성 도구의 사용법과 효과적인 이미지 프롬프트 작성법을 학습합니다.',
    tags: ['이미지 생성', 'DALL-E', 'Midjourney'],
    duration: '75분',
    format: '실습 위주',
    content: `
<h1>AI 이미지 생성과 활용</h1>

<h2>1. 학습 목표</h2>
<ul>
  <li>주요 AI 이미지 생성 도구의 특징을 비교할 수 있다</li>
  <li>효과적인 이미지 프롬프트를 작성할 수 있다</li>
  <li>AI 생성 이미지의 저작권과 윤리적 이슈를 이해한다</li>
</ul>

<h2>2. 주요 AI 이미지 생성 도구</h2>
<table>
  <thead>
    <tr><th>도구</th><th>특징</th><th>가격</th><th>접근성</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>DALL-E 3</strong></td><td>ChatGPT 내장, 텍스트 렌더링 우수</td><td>ChatGPT Plus에 포함</td><td>높음</td></tr>
    <tr><td><strong>Midjourney</strong></td><td>예술적 품질 최고, 스타일 다양</td><td>유료 (월 $10~)</td><td>Discord 기반</td></tr>
    <tr><td><strong>Stable Diffusion</strong></td><td>오픈소스, 로컬 실행 가능</td><td>무료 (하드웨어 필요)</td><td>기술적 지식 필요</td></tr>
    <tr><td><strong>Adobe Firefly</strong></td><td>상업적 안전성, Adobe 통합</td><td>무료 크레딧 제공</td><td>높음</td></tr>
    <tr><td><strong>Canva AI</strong></td><td>디자인 도구 통합, 간편함</td><td>무료/유료</td><td>매우 높음</td></tr>
  </tbody>
</table>

<h2>3. 이미지 프롬프트 작성법</h2>

<h3>기본 구조</h3>
<p>좋은 이미지 프롬프트는 다음 요소를 포함합니다:</p>
<ol>
  <li><strong>주제 (Subject)</strong>: 무엇을 그릴 것인가</li>
  <li><strong>스타일 (Style)</strong>: 어떤 화풍/스타일로</li>
  <li><strong>분위기 (Mood)</strong>: 어떤 느낌으로</li>
  <li><strong>구도 (Composition)</strong>: 어떤 앵글/배치로</li>
  <li><strong>색감 (Color)</strong>: 어떤 색상 톤으로</li>
</ol>

<h3>프롬프트 예시</h3>
<table>
  <thead>
    <tr><th>나쁜 프롬프트</th><th>좋은 프롬프트</th></tr>
  </thead>
  <tbody>
    <tr>
      <td>"고양이 그림"</td>
      <td>"A fluffy orange tabby cat sitting on a windowsill, looking at rain outside, watercolor painting style, warm cozy atmosphere, soft natural lighting"</td>
    </tr>
    <tr>
      <td>"미래 도시"</td>
      <td>"Futuristic cityscape at sunset, flying cars between glass skyscrapers, neon lights reflecting on wet streets, cyberpunk style, wide-angle cinematic shot, vibrant purple and teal color palette"</td>
    </tr>
  </tbody>
</table>

<h2>4. 활용 분야와 구체적 사례</h2>
<table>
  <thead>
    <tr><th>활용 분야</th><th>구체적 활용 사례</th><th>추천 도구</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>프레젠테이션</strong></td><td>추상적 개념(예: "디지털 전환")을 시각적으로 표현, 슬라이드 배경 이미지 맞춤 제작</td><td>DALL-E, Canva AI</td></tr>
    <tr><td><strong>교육 자료</strong></td><td>역사적 장면 재현 삽화, 과학 실험 과정 일러스트, 문학 작품 장면 시각화</td><td>DALL-E, Midjourney</td></tr>
    <tr><td><strong>소셜 미디어</strong></td><td>인스타그램 포스트용 카드뉴스 이미지, 유튜브 썸네일, 블로그 대표 이미지 제작</td><td>Canva AI, Adobe Firefly</td></tr>
    <tr><td><strong>프로토타이핑</strong></td><td>앱/웹사이트 화면 컨셉 디자인, 제품 패키지 목업, 인테리어 시안 생성</td><td>Midjourney, Stable Diffusion</td></tr>
    <tr><td><strong>스토리텔링</strong></td><td>그림책 삽화 시리즈 제작, 웹소설 캐릭터 일러스트, 시각적 에세이 제작</td><td>Midjourney, DALL-E</td></tr>
  </tbody>
</table>

<h2>5. 저작권과 윤리적 이슈</h2>
<p>AI 이미지 생성에는 반드시 알아야 할 법적·윤리적 쟁점이 있습니다:</p>
<table>
  <thead>
    <tr><th>쟁점</th><th>현황</th><th>실천 가이드</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>AI 생성 이미지의 저작권</strong></td><td>미국 저작권청은 "순수 AI 생성물은 저작권 보호 불가"라는 입장. 한국에서는 아직 판례 미확립</td><td>중요한 상업적 용도에는 법적 자문을 받을 것</td></tr>
    <tr><td><strong>학습 데이터 저작권</strong></td><td>Getty Images, 일러스트레이터 등이 AI 기업 상대 소송 진행 중. 아티스트의 화풍을 AI가 모방하는 것에 대한 윤리적 논쟁</td><td>"[작가이름] 스타일로" 같은 프롬프트 사용 자제</td></tr>
    <tr><td><strong>딥페이크 위험</strong></td><td>실존 인물의 얼굴을 합성한 가짜 이미지/영상이 사기, 명예훼손에 악용되는 사례 증가</td><td>실존 인물 이미지 생성은 절대 금지. 대부분 AI 서비스도 이를 차단</td></tr>
    <tr><td><strong>AI 생성 표기</strong></td><td>EU AI Act은 AI 생성물 표기를 의무화하는 방향. 국내에서도 논의 진행 중</td><td>AI로 만든 이미지는 "AI Generated" 또는 "AI로 제작됨"을 항상 표기</td></tr>
  </tbody>
</table>

<h2>6. 실습 과제</h2>
<ol>
  <li>"디지털 리터러시" 개념을 시각적으로 표현하는 이미지 프롬프트를 작성하세요</li>
  <li>작성한 프롬프트로 AI 이미지를 생성하고, 결과물을 평가하세요</li>
  <li>프롬프트를 3회 이상 수정하며 결과를 개선해 보세요</li>
</ol>

<h2>7. 핵심 정리</h2>
<ul>
  <li>이미지 프롬프트 = 주제 + 스타일 + 분위기 + 구도 + 색감</li>
  <li>도구마다 강점이 다르므로 <strong>목적에 맞게 선택</strong></li>
  <li>AI 생성 이미지의 <strong>저작권과 윤리 이슈</strong>를 항상 인식</li>
  <li>반복적인 프롬프트 개선이 좋은 결과의 핵심</li>
</ul>
`
  },

  // ─── AI 윤리 ───
  {
    id: 'ethics-01',
    title: 'AI 윤리와 편향 문제',
    category: 'ai-ethics',
    categoryLabel: 'AI 윤리',
    icon: 'fas fa-balance-scale',
    iconColor: 'rose',
    description: 'AI 시스템의 편향, 공정성, 투명성 문제를 다룹니다. 실제 사례를 통해 윤리적 AI의 필요성을 학습합니다.',
    tags: ['AI 윤리', '편향', '공정성'],
    duration: '50분',
    format: '사례 중심 강의 + 토론',
    content: `
<h1>AI 윤리와 편향 문제</h1>

<h2>1. 학습 목표</h2>
<ul>
  <li>AI 시스템에서 발생하는 편향의 유형과 원인을 설명할 수 있다</li>
  <li>AI 윤리의 핵심 원칙을 이해하고 적용할 수 있다</li>
  <li>실제 사례를 통해 AI 편향의 영향을 분석할 수 있다</li>
</ul>

<h2>2. AI 편향이란?</h2>
<p><strong>AI 편향(AI Bias)</strong>이란 AI 시스템이 특정 집단에 대해 불공정한 결과를 만들어내는 체계적 오류를 말합니다. 이는 의도적이지 않더라도 데이터, 알고리즘, 설계 과정에서 발생합니다.</p>

<h2>3. AI 편향의 원인</h2>
<table>
  <thead>
    <tr><th>원인</th><th>설명</th><th>예시</th></tr>
  </thead>
  <tbody>
    <tr><td>학습 데이터 편향</td><td>훈련 데이터가 특정 집단에 편중</td><td>주로 백인 얼굴로 학습된 안면인식 AI</td></tr>
    <tr><td>라벨링 편향</td><td>데이터 분류 과정의 주관성</td><td>감정 분석에서 문화적 차이 무시</td></tr>
    <tr><td>선택 편향</td><td>데이터 수집 대상의 편중</td><td>온라인 설문만으로 전체 인구 대표</td></tr>
    <tr><td>알고리즘 편향</td><td>모델 설계 자체의 구조적 문제</td><td>특정 변수에 과도한 가중치 부여</td></tr>
    <tr><td>확인 편향</td><td>개발자의 기존 편견이 반영</td><td>편향 테스트를 건너뛰는 경우</td></tr>
  </tbody>
</table>

<h2>4. 실제 사례 분석</h2>

<h3>사례 1: 채용 AI의 성별 편향</h3>
<p>대형 기술 기업 아마존(Amazon)의 AI 채용 시스템이 여성 지원자를 체계적으로 낮게 평가한 사례가 있습니다.</p>
<ul>
  <li><strong>원인:</strong> 과거 10년간의 채용 데이터(주로 남성이 합격)로 학습한 결과, AI가 "남성 = 좋은 지원자" 패턴을 학습</li>
  <li><strong>결과:</strong> 이력서에 "여성 체스 동아리" 같은 단어가 있으면 감점, 여자 대학교 출신도 감점</li>
  <li><strong>교훈:</strong> 과거의 불공정한 데이터로 학습하면 AI가 불공정함을 "자동화"하게 됨. 결국 이 시스템은 폐기됨</li>
</ul>

<h3>사례 2: 안면인식의 인종 편향</h3>
<p>MIT 연구진이 주요 안면인식 AI(IBM, Microsoft, Face++)를 테스트한 결과, 심각한 정확도 차이가 발견되었습니다.</p>
<ul>
  <li><strong>밝은 피부 남성:</strong> 오류율 약 0.8% (매우 정확)</li>
  <li><strong>어두운 피부 여성:</strong> 오류율 최대 34.7% (3명 중 1명 오인식)</li>
  <li><strong>원인:</strong> 학습 데이터에 밝은 피부톤의 남성 얼굴이 압도적으로 많았기 때문</li>
  <li><strong>현실 영향:</strong> 미국에서 안면인식 AI 오류로 무고한 흑인 남성이 체포된 사례가 실제로 발생</li>
</ul>

<h3>사례 3: 생성형 AI의 문화적 편향</h3>
<p>텍스트·이미지 생성 AI가 특정 직업이나 역할에 대해 고정관념적 이미지를 생성하는 경향이 보고되고 있습니다.</p>
<ul>
  <li><strong>예시 1:</strong> "의사" 이미지를 요청하면 주로 백인 남성, "간호사"를 요청하면 주로 여성 이미지 생성</li>
  <li><strong>예시 2:</strong> "아프리카" 관련 이미지를 요청하면 빈곤과 야생 이미지 중심, 현대 도시 모습은 거의 없음</li>
  <li><strong>예시 3:</strong> 한국어보다 영어로 질문할 때 더 정확하고 풍부한 답변을 제공 (언어 편향)</li>
  <li><strong>교훈:</strong> AI 결과물이 세상의 전부가 아님을 인식하고, 다양한 관점으로 보완해야 함</li>
</ul>

<h2>5. AI 윤리의 핵심 원칙</h2>
<table>
  <thead>
    <tr><th>원칙</th><th>설명</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>공정성 (Fairness)</strong></td><td>모든 사용자/집단에 공평한 결과 제공</td></tr>
    <tr><td><strong>투명성 (Transparency)</strong></td><td>AI의 판단 과정을 설명할 수 있어야 함</td></tr>
    <tr><td><strong>책임성 (Accountability)</strong></td><td>AI의 결정에 대해 책임지는 주체가 있어야 함</td></tr>
    <tr><td><strong>프라이버시 (Privacy)</strong></td><td>개인정보와 데이터 권리 보호</td></tr>
    <tr><td><strong>안전성 (Safety)</strong></td><td>AI가 인간에게 해를 끼치지 않아야 함</td></tr>
    <tr><td><strong>포용성 (Inclusivity)</strong></td><td>다양한 집단의 관점과 필요를 반영</td></tr>
  </tbody>
</table>

<h2>6. 토론 활동</h2>
<blockquote>
<strong>시나리오:</strong> 대학 입시에 AI 면접 평가 시스템을 도입하려고 합니다.<br><br>
<strong>토론 질문:</strong><br>
1. 이 시스템이 공정하려면 어떤 조건이 필요한가?<br>
2. AI 면접 평가에서 발생할 수 있는 편향은?<br>
3. 인간 면접관 vs AI 면접관, 어느 쪽이 더 공정할 수 있는가?
</blockquote>

<h2>7. 핵심 정리</h2>
<ul>
  <li>AI 편향은 의도적이지 않아도 발생하며, <strong>데이터·알고리즘·개발 과정</strong> 전반에서 기인</li>
  <li>AI 윤리 6대 원칙: 공정성, 투명성, 책임성, 프라이버시, 안전성, 포용성</li>
  <li>AI를 사용하는 모든 사람이 <strong>편향을 인식하고 비판적으로 평가</strong>할 수 있어야 함</li>
</ul>
`
  },

  {
    id: 'ethics-02',
    title: 'AI 시대의 저작권과 지식재산권',
    category: 'ai-ethics',
    categoryLabel: 'AI 윤리',
    icon: 'fas fa-copyright',
    iconColor: 'purple',
    description: 'AI 생성물의 저작권 문제, 학습 데이터 저작권, 크리에이티브 커먼즈 등을 이해합니다.',
    tags: ['저작권', 'AI 생성물', 'CC 라이선스'],
    duration: '50분',
    format: '강의 + 사례 토론',
    content: `
<h1>AI 시대의 저작권과 지식재산권</h1>

<h2>1. 학습 목표</h2>
<ul>
  <li>AI 생성물의 저작권 쟁점을 이해할 수 있다</li>
  <li>AI 학습 데이터와 저작권의 관계를 설명할 수 있다</li>
  <li>크리에이티브 커먼즈 라이선스를 이해하고 적용할 수 있다</li>
</ul>

<h2>2. 저작권의 기본 개념</h2>
<p><strong>저작권</strong>은 창작물에 대해 창작자가 자동으로 갖는 권리입니다. 별도의 등록 없이 창작 시점에 발생합니다.</p>

<h3>저작권 보호 대상</h3>
<ul>
  <li>문학작품, 논문, 보고서</li>
  <li>음악, 미술, 사진</li>
  <li>영상, 소프트웨어</li>
  <li>데이터베이스 (편집저작물)</li>
</ul>

<h2>3. AI와 저작권의 주요 쟁점</h2>

<h3>쟁점 1: AI 생성물의 저작자는 누구인가?</h3>
<table>
  <thead>
    <tr><th>입장</th><th>주장</th><th>현황</th></tr>
  </thead>
  <tbody>
    <tr><td>AI 사용자</td><td>프롬프트를 작성한 사람이 저작자</td><td>일부 국가에서 논의 중</td></tr>
    <tr><td>AI 개발사</td><td>AI를 만든 기업이 권리 보유</td><td>서비스 약관으로 규정</td></tr>
    <tr><td>저작권 없음</td><td>인간이 아닌 존재의 창작은 보호 불가</td><td>미국 저작권청의 현재 입장</td></tr>
  </tbody>
</table>

<h3>쟁점 2: AI 학습 데이터의 저작권</h3>
<p>AI가 학습에 사용한 텍스트, 이미지, 음악 등이 저작권 있는 작품이라면, 이 학습 자체가 저작권 침해인가?</p>
<ul>
  <li>일부 작가/아티스트들이 AI 기업을 상대로 소송 진행 중</li>
  <li>"공정 이용(Fair Use)" 해당 여부가 핵심 쟁점</li>
  <li>EU AI Act 등 규제 프레임워크 발전 중</li>
</ul>

<h3>쟁점 3: AI를 이용한 표절</h3>
<p>AI가 기존 작품과 매우 유사한 결과물을 생성하는 경우, 표절 판정 기준이 모호합니다.</p>

<h2>4. 크리에이티브 커먼즈(CC) 라이선스</h2>
<p>저작물을 자유롭게 공유하면서도 일정한 조건을 부과할 수 있는 라이선스 체계입니다.</p>

<table>
  <thead>
    <tr><th>라이선스</th><th>조건</th><th>설명</th></tr>
  </thead>
  <tbody>
    <tr><td>CC BY</td><td>저작자 표시</td><td>출처만 밝히면 자유롭게 사용</td></tr>
    <tr><td>CC BY-SA</td><td>저작자 표시 + 동일조건</td><td>같은 라이선스로만 재배포</td></tr>
    <tr><td>CC BY-NC</td><td>저작자 표시 + 비영리</td><td>비영리 목적으로만 사용</td></tr>
    <tr><td>CC BY-ND</td><td>저작자 표시 + 변경금지</td><td>원본 그대로만 사용</td></tr>
    <tr><td>CC0</td><td>제한 없음</td><td>퍼블릭 도메인 (자유 사용)</td></tr>
  </tbody>
</table>

<h2>5. 실무 가이드라인</h2>

<h3>AI 생성물 사용 시 권장 사항</h3>
<ol>
  <li>AI로 생성했음을 <strong>명시적으로 표기</strong></li>
  <li>상업적 사용 시 <strong>서비스 약관</strong> 확인</li>
  <li>타인의 저작물을 AI에 입력할 때 <strong>저작권 확인</strong></li>
  <li>AI 생성 이미지에 <strong>실존 인물·브랜드</strong>가 포함되지 않도록 주의</li>
  <li>학술 목적 사용 시 <strong>학교 정책</strong> 확인</li>
</ol>

<h2>6. 토론 주제</h2>
<blockquote>
"AI가 수천 명의 작가 작품을 학습하여 새로운 소설을 생성했다. 이 소설의 저작권은 누구에게 있는가? AI 개발사? AI 사용자? 아니면 학습에 사용된 원작자들?"
</blockquote>

<h2>7. 핵심 정리</h2>
<ul>
  <li>AI 생성물의 <strong>저작권은 전 세계적으로 아직 불확실</strong>한 상태</li>
  <li>AI 학습 데이터의 저작권 침해 여부는 <strong>핵심 법적 쟁점</strong></li>
  <li>크리에이티브 커먼즈(CC) 라이선스를 이해하고 <strong>적절히 활용</strong>하자</li>
  <li>AI 생성물 사용 시 <strong>출처 표기와 약관 확인</strong>은 필수</li>
</ul>
`
  },

  // ─── 데이터 리터러시 ───
  {
    id: 'data-01',
    title: '데이터 리터러시 기초 - 데이터로 세상 읽기',
    category: 'data-literacy',
    categoryLabel: '데이터 리터러시',
    icon: 'fas fa-chart-bar',
    iconColor: 'cyan',
    description: '데이터를 읽고, 분석하고, 소통하는 기본 능력을 키웁니다. 통계 그래프 해석과 데이터 시각화를 포함합니다.',
    tags: ['데이터 분석', '시각화', '통계 기초'],
    duration: '75분',
    format: '강의 + 실습',
    content: `
<h1>데이터 리터러시 기초 - 데이터로 세상 읽기</h1>

<h2>1. 학습 목표</h2>
<ul>
  <li>데이터 리터러시의 개념과 필요성을 설명할 수 있다</li>
  <li>기본적인 통계 그래프를 올바르게 해석할 수 있다</li>
  <li>데이터 시각화의 오류와 조작을 식별할 수 있다</li>
</ul>

<h2>2. 데이터 리터러시란?</h2>
<p><strong>데이터 리터러시(Data Literacy)</strong>란 데이터를 읽고(Read), 분석하고(Analyze), 해석하고(Interpret), 소통하는(Communicate) 능력입니다.</p>

<h3>왜 데이터 리터러시가 중요한가?</h3>
<ul>
  <li>일상에서 접하는 뉴스, 보고서, SNS가 데이터 기반</li>
  <li>잘못된 데이터 해석이 잘못된 의사결정으로 이어짐</li>
  <li>AI 시대에 데이터를 이해하지 못하면 AI 결과를 검증할 수 없음</li>
  <li>모든 직업군에서 데이터 활용 능력 요구 증가</li>
</ul>

<h2>3. 데이터의 유형</h2>
<table>
  <thead>
    <tr><th>구분</th><th>유형</th><th>예시</th></tr>
  </thead>
  <tbody>
    <tr><td rowspan="2">정량적 데이터</td><td>연속형</td><td>키, 체중, 온도, 매출액</td></tr>
    <tr><td>이산형</td><td>학생 수, 주문 건수</td></tr>
    <tr><td rowspan="2">정성적 데이터</td><td>명목형</td><td>성별, 혈액형, 지역</td></tr>
    <tr><td>순서형</td><td>만족도(매우불만~매우만족), 학년</td></tr>
  </tbody>
</table>

<h2>4. 그래프 올바르게 읽기</h2>

<h3>그래프 해석 체크리스트</h3>
<ol>
  <li><strong>제목</strong>: 무엇에 대한 데이터인가?</li>
  <li><strong>축</strong>: X축과 Y축이 무엇을 나타내는가?</li>
  <li><strong>단위</strong>: 숫자의 단위는? (%, 원, 명 등)</li>
  <li><strong>척도</strong>: Y축이 0에서 시작하는가? 중간이 잘리지 않았는가?</li>
  <li><strong>출처</strong>: 데이터의 출처는 신뢰할 수 있는가?</li>
  <li><strong>기간</strong>: 어떤 기간의 데이터인가?</li>
</ol>

<h3>흔한 데이터 시각화 오류/조작</h3>
<table>
  <thead>
    <tr><th>오류 유형</th><th>설명</th><th>효과</th></tr>
  </thead>
  <tbody>
    <tr><td>Y축 잘림</td><td>Y축을 0이 아닌 값에서 시작</td><td>작은 차이를 크게 보이게 함</td></tr>
    <tr><td>3D 그래프</td><td>불필요한 3D 효과 사용</td><td>비율 왜곡, 크기 오인</td></tr>
    <tr><td>이중 Y축</td><td>두 개의 다른 척도 사용</td><td>상관관계 있는 것처럼 오해</td></tr>
    <tr><td>체리피킹</td><td>유리한 데이터만 선별</td><td>전체 추세를 왜곡</td></tr>
    <tr><td>상관 ≠ 인과</td><td>상관관계를 인과관계로 해석</td><td>잘못된 원인-결과 추론</td></tr>
  </tbody>
</table>

<h2>5. AI를 활용한 데이터 분석</h2>
<p>이제 프로그래밍을 몰라도 AI를 활용하면 데이터 분석이 가능한 시대입니다.</p>

<h3>ChatGPT Advanced Data Analysis 활용법</h3>
<ol>
  <li><strong>데이터 업로드</strong>: ChatGPT에 CSV/Excel 파일을 직접 첨부합니다</li>
  <li><strong>자연어 질문</strong>: "이 데이터에서 월별 매출 추이를 그래프로 보여줘", "가장 매출이 높은 상위 5개 제품은?" 등 일상 언어로 질문</li>
  <li><strong>자동 분석</strong>: AI가 Python 코드를 자동 실행하여 그래프, 통계 요약, 상관관계 분석 등을 수행</li>
  <li><strong>인사이트 도출</strong>: "이 데이터에서 특이한 패턴이 있어?" 같은 질문으로 AI가 놓치기 쉬운 패턴 발견</li>
</ol>

<h3>AI 데이터 분석 프롬프트 예시</h3>
<table>
  <thead>
    <tr><th>분석 목적</th><th>프롬프트 예시</th></tr>
  </thead>
  <tbody>
    <tr><td>기본 통계 요약</td><td>"이 데이터의 기본 통계(평균, 중앙값, 표준편차 등)를 표로 정리해줘"</td></tr>
    <tr><td>추세 분석</td><td>"시간에 따른 매출 변화를 꺾은선 그래프로 보여주고, 증가/감소 추세를 설명해줘"</td></tr>
    <tr><td>비교 분석</td><td>"지역별 판매량을 막대 그래프로 비교하고, 가장 큰 차이가 나는 지역을 알려줘"</td></tr>
    <tr><td>이상치 탐지</td><td>"이 데이터에서 비정상적으로 높거나 낮은 값(이상치)을 찾아줘"</td></tr>
  </tbody>
</table>
<blockquote>
<strong>주의:</strong> AI의 데이터 분석 결과도 반드시 검증이 필요합니다. AI가 잘못된 열을 참조하거나, 결측값을 잘못 처리하는 경우가 있으므로 핵심 수치는 직접 확인하세요.
</blockquote>

<h2>6. 실습 활동</h2>
<p>아래 질문에 답하면서 데이터 해석 능력을 점검하세요:</p>
<ol>
  <li>뉴스에서 본 그래프/통계를 1개 찾아 6가지 체크리스트로 분석하세요</li>
  <li>해당 데이터에서 시각화 오류나 과장이 있는지 평가하세요</li>
  <li>"상관관계 ≠ 인과관계"의 사례를 1가지 찾아보세요</li>
</ol>

<h2>7. 핵심 정리</h2>
<ul>
  <li>데이터 리터러시 = 읽기 + 분석 + 해석 + 소통</li>
  <li>그래프를 볼 때는 <strong>제목, 축, 단위, 척도, 출처, 기간</strong>을 확인</li>
  <li>Y축 잘림, 3D 효과, 체리피킹 등 <strong>시각적 조작</strong>에 주의</li>
  <li><strong>상관관계 ≠ 인과관계</strong>: 데이터 해석의 가장 흔한 오류</li>
</ul>
`
  },

  {
    id: 'data-02',
    title: '개인정보 보호와 디지털 보안',
    category: 'data-literacy',
    categoryLabel: '데이터 리터러시',
    icon: 'fas fa-lock',
    iconColor: 'green',
    description: '개인정보 보호의 중요성, 비밀번호 관리, 피싱 대응, 2단계 인증 등 실전 보안 기법을 학습합니다.',
    tags: ['개인정보', '보안', '비밀번호'],
    duration: '50분',
    format: '강의 + 체험',
    content: `
<h1>개인정보 보호와 디지털 보안</h1>

<h2>1. 학습 목표</h2>
<ul>
  <li>개인정보의 유형과 보호의 중요성을 설명할 수 있다</li>
  <li>안전한 비밀번호 관리 방법을 실천할 수 있다</li>
  <li>피싱, 스미싱 등 사이버 공격을 식별하고 대응할 수 있다</li>
</ul>

<h2>2. 개인정보란?</h2>
<p><strong>개인정보</strong>란 살아 있는 개인에 관한 정보로, 해당 개인을 알아볼 수 있는 정보를 말합니다.</p>

<h3>개인정보의 유형</h3>
<table>
  <thead>
    <tr><th>유형</th><th>예시</th></tr>
  </thead>
  <tbody>
    <tr><td>식별 정보</td><td>이름, 주민등록번호, 여권번호</td></tr>
    <tr><td>연락 정보</td><td>전화번호, 이메일, 주소</td></tr>
    <tr><td>금융 정보</td><td>계좌번호, 카드번호, 소득</td></tr>
    <tr><td>생체 정보</td><td>지문, 얼굴, 홍채, 음성</td></tr>
    <tr><td>온라인 활동 정보</td><td>검색 기록, 쿠키, IP 주소, 위치</td></tr>
    <tr><td>민감 정보</td><td>건강, 정치 성향, 종교, 범죄 이력</td></tr>
  </tbody>
</table>

<h2>3. 디지털 발자국 (Digital Footprint)</h2>
<p>온라인에서 활동할 때 남기는 모든 흔적을 말합니다:</p>
<ul>
  <li><strong>능동적 발자국</strong>: SNS 게시글, 댓글, 이메일 등 의도적으로 남긴 흔적</li>
  <li><strong>수동적 발자국</strong>: 쿠키, 접속 기록, 위치 데이터 등 무의식적으로 남긴 흔적</li>
</ul>
<blockquote>
<strong>실생활 사례:</strong> 취업 면접관의 70% 이상이 지원자의 SNS를 검색한다는 조사 결과가 있습니다. 학생 때 올린 부적절한 게시글이나 사진이 취업에 불이익을 줄 수 있습니다. 한번 인터넷에 올라간 정보는 캡처, 공유, 캐시 등을 통해 <strong>완전히 삭제하기 매우 어렵습니다.</strong> 게시 전 항상 "미래의 내가 봐도 괜찮은 내용인가?"를 자문하세요.
</blockquote>

<h2>4. 비밀번호 보안</h2>

<h3>안전한 비밀번호 원칙</h3>
<table>
  <thead>
    <tr><th>원칙</th><th>설명</th></tr>
  </thead>
  <tbody>
    <tr><td>길이</td><td>최소 12자 이상</td></tr>
    <tr><td>복잡성</td><td>대/소문자 + 숫자 + 특수문자 조합</td></tr>
    <tr><td>고유성</td><td>서비스마다 다른 비밀번호 사용</td></tr>
    <tr><td>비밀번호 관리자</td><td>1Password, Bitwarden 등 전용 도구 사용</td></tr>
    <tr><td>2단계 인증(2FA)</td><td>비밀번호 + 추가 인증 (OTP, 생체인증)</td></tr>
  </tbody>
</table>

<h3>비밀번호 강도 비교</h3>
<table>
  <thead>
    <tr><th>비밀번호</th><th>강도</th><th>해킹 소요 시간 (추정)</th></tr>
  </thead>
  <tbody>
    <tr><td>123456</td><td>매우 약함</td><td>즉시</td></tr>
    <tr><td>password1</td><td>약함</td><td>수 초</td></tr>
    <tr><td>MyDog2024!</td><td>보통</td><td>수 시간</td></tr>
    <tr><td>Tr0ub4dor&3</td><td>강함</td><td>수 년</td></tr>
    <tr><td>correct-horse-battery-staple</td><td>매우 강함</td><td>수백 년 이상</td></tr>
  </tbody>
</table>

<h2>5. 사이버 공격 유형과 대응</h2>
<table>
  <thead>
    <tr><th>유형</th><th>방법</th><th>대응</th></tr>
  </thead>
  <tbody>
    <tr><td>피싱 (Phishing)</td><td>가짜 이메일/웹사이트로 정보 탈취</td><td>발신자 확인, URL 직접 입력</td></tr>
    <tr><td>스미싱 (Smishing)</td><td>문자 메시지를 통한 피싱</td><td>출처 불명 링크 클릭 금지</td></tr>
    <tr><td>소셜 엔지니어링</td><td>심리적 조작으로 정보 탈취</td><td>전화/메시지로 개인정보 요구 시 거부</td></tr>
    <tr><td>랜섬웨어</td><td>파일 암호화 후 금전 요구</td><td>정기 백업, 의심 파일 실행 금지</td></tr>
    <tr><td>공공 Wi-Fi 스니핑</td><td>공공 네트워크에서 정보 가로채기</td><td>VPN 사용, 민감한 작업 자제</td></tr>
  </tbody>
</table>

<h2>6. 실천 체크리스트</h2>
<p>아래 항목을 점검하고 실천하세요:</p>
<ul>
  <li>[ ] 비밀번호 관리자 설치 및 사용</li>
  <li>[ ] 주요 서비스에 2단계 인증(2FA) 설정</li>
  <li>[ ] SNS 프라이버시 설정 점검</li>
  <li>[ ] 구글 계정 보안 점검 수행</li>
  <li>[ ] 사용하지 않는 계정 삭제 또는 비활성화</li>
  <li>[ ] 소프트웨어/앱 자동 업데이트 활성화</li>
</ul>

<h2>7. 핵심 정리</h2>
<ul>
  <li>개인정보는 <strong>식별·연락·금융·생체·온라인활동·민감</strong> 정보를 포함</li>
  <li>디지털 발자국은 한번 남으면 <strong>완전 삭제가 매우 어렵다</strong></li>
  <li>비밀번호: <strong>길게, 복잡하게, 서비스마다 다르게</strong> + 비밀번호 관리자 사용</li>
  <li><strong>2단계 인증</strong>은 가장 효과적인 계정 보호 방법</li>
</ul>
`
  },

  {
    id: 'tool-04',
    title: 'AI를 활용한 프레젠테이션 제작',
    category: 'ai-tools',
    categoryLabel: 'AI 도구 활용',
    icon: 'fas fa-tv',
    iconColor: 'amber',
    description: 'AI 도구를 활용해 효과적인 프레젠테이션을 빠르게 제작하는 방법을 학습합니다. Gamma, Canva AI 등을 다룹니다.',
    tags: ['프레젠테이션', 'Gamma', 'Canva AI'],
    duration: '75분',
    format: '실습 위주',
    content: `
<h1>AI를 활용한 프레젠테이션 제작</h1>

<h2>1. 학습 목표</h2>
<ul>
  <li>AI 프레젠테이션 도구의 특징을 비교하고 선택할 수 있다</li>
  <li>AI를 활용해 효과적인 프레젠테이션을 제작할 수 있다</li>
  <li>AI 생성 프레젠테이션을 개선하고 커스터마이징할 수 있다</li>
</ul>

<h2>2. AI 프레젠테이션 도구 비교</h2>
<table>
  <thead>
    <tr><th>도구</th><th>특징</th><th>무료 범위</th><th>강점</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Gamma</strong></td><td>텍스트→PPT 자동 생성</td><td>무료 크레딧 제공</td><td>디자인 품질, 웹 프레젠테이션</td></tr>
    <tr><td><strong>Canva AI</strong></td><td>템플릿 기반 + AI 보조</td><td>기본 무료</td><td>디자인 커스터마이징 용이</td></tr>
    <tr><td><strong>Beautiful.ai</strong></td><td>스마트 레이아웃</td><td>14일 무료 체험</td><td>자동 레이아웃 조정</td></tr>
    <tr><td><strong>ChatGPT + DALL-E</strong></td><td>내용 생성 + 이미지</td><td>무료/유료</td><td>내용 구성 능력</td></tr>
    <tr><td><strong>MS Copilot (PPT)</strong></td><td>PowerPoint 내장 AI</td><td>유료 (Microsoft 365)</td><td>기존 PPT 워크플로우</td></tr>
  </tbody>
</table>

<h2>3. AI 프레젠테이션 제작 워크플로우</h2>

<h3>단계 1: 내용 구성 (ChatGPT/Claude)</h3>
<p>프레젠테이션의 구조와 핵심 내용을 AI로 생성합니다.</p>
<blockquote>
프롬프트 예시: "'디지털 리터러시의 중요성'이라는 주제로 10분 발표용 프레젠테이션 구조를 만들어줘. 슬라이드별 제목, 핵심 포인트(3개씩), 발표자 노트를 포함해줘."
</blockquote>

<h3>단계 2: 슬라이드 생성 (Gamma/Canva)</h3>
<p>AI가 생성한 내용을 바탕으로 시각적 슬라이드를 자동 생성합니다.</p>

<h3>단계 3: 이미지 보강 (DALL-E/Midjourney)</h3>
<p>필요한 삽화나 다이어그램을 AI로 생성하여 추가합니다.</p>

<h3>단계 4: 검토 및 수정 (인간)</h3>
<ul>
  <li>내용의 정확성 확인</li>
  <li>발표 흐름 조정</li>
  <li>디자인 미세 조정</li>
  <li>발표 연습</li>
</ul>

<h2>4. 효과적인 슬라이드 디자인 원칙</h2>
<table>
  <thead>
    <tr><th>원칙</th><th>설명</th></tr>
  </thead>
  <tbody>
    <tr><td>10-20-30 법칙</td><td>10장 이내, 20분 이내, 30pt 이상 글씨</td></tr>
    <tr><td>하나의 메시지</td><td>슬라이드당 핵심 메시지 1개만</td></tr>
    <tr><td>시각적 우위</td><td>텍스트보다 이미지/그래프 활용</td></tr>
    <tr><td>일관된 디자인</td><td>색상, 폰트, 레이아웃 통일</td></tr>
    <tr><td>여백의 미</td><td>빽빽하게 채우지 말고 여백 활용</td></tr>
  </tbody>
</table>

<h2>5. 실습 과제</h2>
<ol>
  <li>자유 주제 또는 "AI가 바꾸는 교육의 미래"로 5분 발표용 프레젠테이션 제작</li>
  <li>최소 2가지 AI 도구를 조합하여 사용</li>
  <li>AI 생성 결과를 최소 3곳 이상 직접 수정</li>
  <li>발표자 노트 포함</li>
</ol>

<h2>6. 핵심 정리</h2>
<ul>
  <li>AI는 프레젠테이션 제작 시간을 <strong>크게 단축</strong>시킬 수 있다</li>
  <li><strong>내용 생성 → 슬라이드 생성 → 이미지 보강 → 인간 검토</strong> 순서가 효과적</li>
  <li>AI 생성물을 그대로 쓰지 말고 반드시 <strong>검토·수정</strong>하자</li>
  <li>좋은 프레젠테이션의 핵심은 도구가 아니라 <strong>메시지의 명확성</strong></li>
</ul>
`
  },

  {
    id: 'dl-03',
    title: '디지털 웰빙과 건강한 기술 사용',
    category: 'digital-literacy',
    categoryLabel: '디지털 리터러시',
    icon: 'fas fa-heart',
    iconColor: 'rose',
    description: '디지털 기기 과의존, SNS의 심리적 영향, 디지털 디톡스 전략 등 건강한 기술 사용법을 학습합니다.',
    tags: ['디지털 웰빙', '디톡스', '기술 과의존'],
    duration: '50분',
    format: '강의 + 자가진단',
    content: `
<h1>디지털 웰빙과 건강한 기술 사용</h1>

<h2>1. 학습 목표</h2>
<ul>
  <li>디지털 웰빙의 개념과 중요성을 이해한다</li>
  <li>디지털 기기 과의존의 증상과 영향을 인식할 수 있다</li>
  <li>건강한 디지털 사용 습관을 설계하고 실천할 수 있다</li>
</ul>

<h2>2. 디지털 웰빙이란?</h2>
<p><strong>디지털 웰빙(Digital Wellbeing)</strong>이란 디지털 기술을 사용하면서도 신체적·정신적·사회적 건강을 유지하는 상태를 말합니다.</p>
<blockquote>
<strong>쉬운 비유:</strong> 음식처럼 생각하면 됩니다. 음식 자체는 나쁘지 않지만, 과식하거나 정크푸드만 먹으면 건강에 해롭듯, 디지털 기술도 <strong>"얼마나", "어떻게"</strong> 사용하느냐가 핵심입니다. 우리에게 필요한 것은 "디지털 금식"이 아니라 "디지털 식단 관리"입니다.
</blockquote>

<h2>3. 디지털 과의존의 현실</h2>
<table>
  <thead>
    <tr><th>지표</th><th>통계</th></tr>
  </thead>
  <tbody>
    <tr><td>하루 평균 스마트폰 사용 시간</td><td>성인 기준 약 4~5시간</td></tr>
    <tr><td>하루 평균 스마트폰 확인 횟수</td><td>약 80~150회</td></tr>
    <tr><td>스마트폰 과의존 위험군</td><td>성인의 약 20% 이상</td></tr>
  </tbody>
</table>

<h3>디지털 과의존 자가진단</h3>
<p>아래 항목에 해당하는 수를 체크하세요:</p>
<ul>
  <li>[ ] 스마트폰 없이 불안감을 느낀다</li>
  <li>[ ] 의미 없이 SNS를 반복적으로 확인한다</li>
  <li>[ ] 자기 전 스마트폰을 1시간 이상 사용한다</li>
  <li>[ ] 스마트폰 사용 시간이 계획보다 항상 길다</li>
  <li>[ ] 대면 대화 중에도 스마트폰을 확인한다</li>
  <li>[ ] 스마트폰 때문에 수면 부족을 경험한다</li>
  <li>[ ] 알림 소리에 즉각 반응하지 않으면 불편하다</li>
  <li>[ ] 디지털 기기 사용을 줄이려 해도 잘 안 된다</li>
</ul>
<p><strong>결과:</strong> 5개 이상 → 과의존 위험, 3~4개 → 주의 필요, 0~2개 → 양호</p>

<h2>4. SNS가 정신건강에 미치는 영향</h2>
<table>
  <thead>
    <tr><th>영향</th><th>설명</th></tr>
  </thead>
  <tbody>
    <tr><td>사회적 비교</td><td>타인의 '하이라이트'와 자신의 '일상'을 비교 → 자존감 저하</td></tr>
    <tr><td>FOMO</td><td>Fear Of Missing Out, 소외될까 불안한 감정</td></tr>
    <tr><td>도파민 루프</td><td>좋아요/알림이 보상 체계를 자극 → 중독성</td></tr>
    <tr><td>수면 방해</td><td>블루라이트 + 자극적 콘텐츠 → 수면의 질 저하</td></tr>
    <tr><td>주의력 저하</td><td>짧은 콘텐츠 반복 소비 → 집중력 감소</td></tr>
  </tbody>
</table>

<h2>5. 건강한 디지털 습관 전략</h2>

<h3>실천 가이드</h3>
<table>
  <thead>
    <tr><th>전략</th><th>구체적 방법</th></tr>
  </thead>
  <tbody>
    <tr><td>시간 관리</td><td>스크린 타임 앱으로 사용 시간 모니터링, 앱별 시간 제한 설정</td></tr>
    <tr><td>알림 관리</td><td>불필요한 알림 끄기, 방해금지 모드 활용</td></tr>
    <tr><td>수면 보호</td><td>취침 1시간 전 디지털 기기 사용 중단, 나이트 모드 활성화</td></tr>
    <tr><td>디지털 디톡스</td><td>주 1회 이상 의도적으로 기기 사용 자제 시간 마련</td></tr>
    <tr><td>물리적 분리</td><td>식사 시간, 대화 중 스마트폰을 시야 밖에 두기</td></tr>
    <tr><td>대안 활동</td><td>독서, 운동, 대면 만남 등 오프라인 활동 계획</td></tr>
  </tbody>
</table>

<h2>6. 실습: 나의 디지털 웰빙 계획</h2>
<table>
  <thead>
    <tr><th>항목</th><th>현재 상태</th><th>개선 목표</th><th>실천 방법</th></tr>
  </thead>
  <tbody>
    <tr><td>하루 스마트폰 사용 시간</td><td></td><td></td><td></td></tr>
    <tr><td>취침 전 기기 사용</td><td></td><td></td><td></td></tr>
    <tr><td>SNS 사용 패턴</td><td></td><td></td><td></td></tr>
    <tr><td>알림 설정</td><td></td><td></td><td></td></tr>
  </tbody>
</table>

<h2>7. 핵심 정리</h2>
<ul>
  <li>디지털 웰빙 = 기술을 활용하면서도 <strong>건강한 균형</strong>을 유지하는 것</li>
  <li>SNS의 <strong>비교 문화, FOMO, 도파민 루프</strong>가 정신건강에 영향</li>
  <li>시간 관리, 알림 관리, 수면 보호, 디지털 디톡스로 <strong>의식적 사용</strong> 실천</li>
  <li>기술은 나쁜 것이 아니다 — <strong>어떻게 사용하느냐</strong>가 핵심</li>
</ul>
`
  },

  // ─── 구글 워크스페이스 ───
  {
    id: 'gw-01',
    title: '구글 워크스페이스 핵심 서비스 완전 정복',
    category: 'google-workspace',
    categoryLabel: '구글 워크스페이스',
    icon: 'fab fa-google',
    iconColor: 'blue',
    description: 'Gmail, Google Drive, Docs, Slides, Meet 등 구글 워크스페이스 핵심 서비스를 체계적으로 학습하고 업무/학습에 활용하는 방법을 배웁니다.',
    tags: ['Google Drive', 'Docs', 'Slides', 'Meet'],
    duration: '100분',
    format: '강의 + 실습',
    content: `
<h1>구글 워크스페이스 핵심 서비스 완전 정복</h1>

<h2>1. 학습 목표</h2>
<ul>
  <li>구글 워크스페이스의 주요 서비스를 이해하고 목적에 맞게 선택할 수 있다</li>
  <li>Google Drive를 활용한 파일 관리 및 협업 워크플로우를 구축할 수 있다</li>
  <li>Google Docs, Slides, Meet 등 핵심 도구를 업무/학습에 효과적으로 활용할 수 있다</li>
  <li>Gemini AI 기능을 워크스페이스 내에서 활용할 수 있다</li>
</ul>

<h2>2. 구글 워크스페이스 개요</h2>
<p><strong>구글 워크스페이스(Google Workspace)</strong>는 Google이 제공하는 클라우드 기반 생산성 및 협업 도구 모음입니다. 기존 G Suite에서 발전한 형태로, 개인부터 기업까지 폭넓게 사용됩니다.</p>

<h3>핵심 서비스 한눈에 보기</h3>
<table>
  <thead>
    <tr><th>서비스</th><th>주요 기능</th><th>활용 장면</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Gmail</strong></td><td>이메일 송수신, 라벨 관리, 필터 자동화</td><td>공식 커뮤니케이션, 알림 관리</td></tr>
    <tr><td><strong>Google Drive</strong></td><td>클라우드 저장소, 파일 공유, 동기화</td><td>파일 관리, 팀 자료 공유</td></tr>
    <tr><td><strong>Google Docs</strong></td><td>문서 작성, 실시간 공동 편집</td><td>보고서, 회의록, 공동 문서 작성</td></tr>
    <tr><td><strong>Google Sheets</strong></td><td>스프레드시트, 수식, 차트</td><td>데이터 정리, 분석, 예산 관리</td></tr>
    <tr><td><strong>Google Slides</strong></td><td>프레젠테이션 제작, 협업</td><td>발표 자료, 수업 자료 제작</td></tr>
    <tr><td><strong>Google Meet</strong></td><td>화상회의, 화면 공유, 녹화</td><td>원격 수업, 온라인 회의</td></tr>
    <tr><td><strong>Google Forms</strong></td><td>설문조사, 퀴즈 제작</td><td>수업 평가, 피드백 수집</td></tr>
    <tr><td><strong>Google Calendar</strong></td><td>일정 관리, 공유 캘린더</td><td>팀 일정 조율, 마감일 관리</td></tr>
  </tbody>
</table>

<h2>3. Google Drive — 클라우드 파일 관리의 중심</h2>

<h3>3.1 기본 구조</h3>
<ul>
  <li><strong>내 드라이브</strong>: 개인 파일 저장 공간</li>
  <li><strong>공유 드라이브</strong>: 팀/조직 공유 공간 (소유권이 조직에 귀속)</li>
  <li><strong>공유 문서함</strong>: 다른 사람이 나에게 공유한 파일</li>
  <li><strong>최근 문서</strong>: 최근 열어본 파일 빠른 접근</li>
</ul>

<h3>3.2 효율적인 폴더 구조 예시</h3>
<table>
  <thead>
    <tr><th>1단계 (대분류)</th><th>2단계 (중분류)</th><th>설명</th></tr>
  </thead>
  <tbody>
    <tr><td rowspan="3">📁 2026-1학기</td><td>📁 디지털리터러시</td><td>수업 자료, 과제</td></tr>
    <tr><td>📁 프로젝트</td><td>팀 프로젝트 자료</td></tr>
    <tr><td>📁 행정서류</td><td>신청서, 증명서 등</td></tr>
    <tr><td rowspan="2">📁 개인</td><td>📁 이력서_포트폴리오</td><td>취업 준비 자료</td></tr>
    <tr><td>📁 자격증</td><td>자격증 관련 자료</td></tr>
  </tbody>
</table>

<h3>3.3 파일 공유 설정</h3>
<table>
  <thead>
    <tr><th>공유 수준</th><th>설명</th><th>사용 사례</th></tr>
  </thead>
  <tbody>
    <tr><td>뷰어 (Viewer)</td><td>보기만 가능</td><td>완성된 자료 배포</td></tr>
    <tr><td>댓글 작성자 (Commenter)</td><td>보기 + 댓글 가능</td><td>피드백 받기</td></tr>
    <tr><td>편집자 (Editor)</td><td>보기 + 편집 가능</td><td>공동 작업</td></tr>
    <tr><td>링크가 있는 모든 사용자</td><td>링크만으로 접근</td><td>외부 공유</td></tr>
  </tbody>
</table>
<blockquote>
<strong>보안 팁:</strong> "링크가 있는 모든 사용자"로 공유 시 민감한 정보가 포함되지 않았는지 반드시 확인하세요. 공유 후에는 만료 날짜를 설정하는 것이 좋습니다.
</blockquote>

<h2>4. Google Docs — 실시간 문서 협업</h2>

<h3>4.1 핵심 기능</h3>
<table>
  <thead>
    <tr><th>기능</th><th>단축키/방법</th><th>활용 팁</th></tr>
  </thead>
  <tbody>
    <tr><td>실시간 공동 편집</td><td>파일 공유 후 동시 접속</td><td>팀 회의록, 브레인스토밍에 활용</td></tr>
    <tr><td>제안 모드</td><td>편집 → 제안 모드 전환</td><td>수정 제안 후 승인/거절로 관리</td></tr>
    <tr><td>댓글</td><td>텍스트 선택 → Ctrl+Alt+M</td><td>특정 부분에 피드백 남기기</td></tr>
    <tr><td>버전 기록</td><td>파일 → 버전 기록 → 버전 기록 보기</td><td>이전 버전으로 복원 가능</td></tr>
    <tr><td>음성 입력</td><td>도구 → 음성 입력</td><td>빠른 초안 작성에 유용</td></tr>
    <tr><td>목차 자동 생성</td><td>삽입 → 목차</td><td>제목 스타일(H1~H3) 적용 후 사용</td></tr>
  </tbody>
</table>

<h3>4.2 Gemini AI 활용 (Docs 내장)</h3>
<ul>
  <li><strong>"도와주세요(Help me write)"</strong>: AI가 문서 초안 생성</li>
  <li><strong>요약</strong>: 긴 문서를 자동으로 요약</li>
  <li><strong>톤 변경</strong>: 공식적/비공식적 톤으로 자동 변환</li>
  <li><strong>길이 조절</strong>: 문서 내용을 확장하거나 축약</li>
</ul>

<h2>5. Google Slides — 프레젠테이션 제작</h2>

<h3>핵심 기능</h3>
<ul>
  <li><strong>테마/템플릿</strong>: 일관된 디자인을 위한 테마 적용</li>
  <li><strong>마스터 슬라이드</strong>: 레이아웃을 한 번에 관리</li>
  <li><strong>발표자 노트</strong>: 슬라이드별 발표 메모 작성</li>
  <li><strong>공동 편집</strong>: 팀 프레젠테이션 실시간 제작</li>
  <li><strong>Q&A 기능</strong>: 발표 중 청중의 질문을 실시간 수집</li>
  <li><strong>웹 게시</strong>: URL로 슬라이드를 웹에 공개</li>
</ul>

<h2>6. Google Meet — 화상 회의/원격 수업</h2>
<table>
  <thead>
    <tr><th>기능</th><th>설명</th><th>활용 팁</th></tr>
  </thead>
  <tbody>
    <tr><td>화면 공유</td><td>전체 화면, 특정 창, 특정 탭 공유</td><td>"탭 공유"로 영상+소리 동시 공유</td></tr>
    <tr><td>실시간 자막</td><td>자동 음성 인식 자막</td><td>한국어/영어 자막 지원</td></tr>
    <tr><td>녹화</td><td>회의 내용 녹화 (유료)</td><td>결석자를 위한 수업 녹화</td></tr>
    <tr><td>소회의실</td><td>참가자를 소그룹으로 분리</td><td>조별 토론, 그룹 활동에 활용</td></tr>
    <tr><td>설문/Q&A</td><td>회의 중 실시간 투표·질문</td><td>수업 중 이해도 확인</td></tr>
  </tbody>
</table>

<h2>7. Google Forms — 설문조사 & 퀴즈</h2>
<ul>
  <li><strong>설문 유형</strong>: 객관식, 단답형, 체크박스, 선형 배율, 그리드 등</li>
  <li><strong>퀴즈 모드</strong>: 자동 채점, 정답/오답 피드백 설정</li>
  <li><strong>조건부 분기</strong>: 응답에 따라 다른 질문으로 이동</li>
  <li><strong>응답 분석</strong>: 자동 요약 차트 + Google Sheets 연동</li>
</ul>

<h2>8. 실습 활동</h2>

<h3>실습 1: Google Drive 정리 (10분)</h3>
<ol>
  <li>자신의 Google Drive에 체계적인 폴더 구조를 만들어보세요</li>
  <li>기존 파일을 3개 이상 적절한 폴더로 이동하세요</li>
  <li>1개 파일을 옆 사람에게 "뷰어" 권한으로 공유해보세요</li>
</ol>

<h3>실습 2: Google Docs 공동 편집 (15분)</h3>
<ol>
  <li>강사가 공유한 Google Docs에 접속합니다</li>
  <li>자신의 이름 아래에 "디지털 리터러시가 나에게 중요한 이유" 1문장 작성</li>
  <li>다른 사람의 문장에 "제안 모드"로 수정 제안 또는 댓글 추가</li>
</ol>

<h3>실습 3: Google Forms 퀴즈 만들기 (15분)</h3>
<ol>
  <li>오늘 배운 내용으로 3문항의 퀴즈를 Google Forms로 제작</li>
  <li>퀴즈 모드로 설정하고 자동 채점 기능 활성화</li>
  <li>완성된 퀴즈 링크를 옆 사람에게 공유하여 풀어보기</li>
</ol>

<h2>9. 구글 워크스페이스 단축키 모음</h2>
<table>
  <thead>
    <tr><th>동작</th><th>Windows/ChromeOS</th><th>Mac</th></tr>
  </thead>
  <tbody>
    <tr><td>굵게</td><td>Ctrl + B</td><td>Cmd + B</td></tr>
    <tr><td>기울임</td><td>Ctrl + I</td><td>Cmd + I</td></tr>
    <tr><td>링크 삽입</td><td>Ctrl + K</td><td>Cmd + K</td></tr>
    <tr><td>댓글 삽입</td><td>Ctrl + Alt + M</td><td>Cmd + Option + M</td></tr>
    <tr><td>검색 및 바꾸기</td><td>Ctrl + H</td><td>Cmd + Shift + H</td></tr>
    <tr><td>목록 (번호)</td><td>Ctrl + Shift + 7</td><td>Cmd + Shift + 7</td></tr>
    <tr><td>목록 (글머리)</td><td>Ctrl + Shift + 8</td><td>Cmd + Shift + 8</td></tr>
  </tbody>
</table>

<h2>10. 핵심 정리</h2>
<ul>
  <li>구글 워크스페이스는 <strong>클라우드 기반 협업 도구 모음</strong>으로, 어디서든 접근 가능</li>
  <li>Google Drive로 <strong>체계적 파일 관리</strong>, 적절한 공유 권한 설정이 중요</li>
  <li>Google Docs/Slides의 <strong>실시간 공동 편집</strong>은 팀 프로젝트의 핵심 기능</li>
  <li>Google Forms로 <strong>설문·퀴즈를 간편하게</strong> 제작하고 자동 분석 가능</li>
  <li>Gemini AI 통합으로 <strong>문서 작성 생산성</strong>이 크게 향상됨</li>
</ul>
`
  },

  {
    id: 'gw-02',
    title: '구글 스프레드시트 실전 활용',
    category: 'google-workspace',
    categoryLabel: '구글 워크스페이스',
    icon: 'fas fa-table',
    iconColor: 'green',
    description: '구글 스프레드시트의 핵심 기능부터 수식, 차트, 피벗 테이블, 데이터 정리까지 실무에 바로 쓸 수 있는 기법을 실습합니다.',
    tags: ['스프레드시트', '수식', '차트', '데이터 분석'],
    duration: '100분',
    format: '실습 위주',
    content: `
<h1>구글 스프레드시트 실전 활용</h1>

<h2>1. 학습 목표</h2>
<ul>
  <li>구글 스프레드시트의 인터페이스와 기본 조작법을 익힌다</li>
  <li>핵심 수식과 함수를 실무에 적용할 수 있다</li>
  <li>데이터를 정리, 분석, 시각화(차트)할 수 있다</li>
  <li>피벗 테이블과 조건부 서식으로 데이터 인사이트를 도출할 수 있다</li>
</ul>

<h2>2. 구글 스프레드시트 vs 엑셀</h2>
<table>
  <thead>
    <tr><th>구분</th><th>구글 스프레드시트</th><th>Microsoft Excel</th></tr>
  </thead>
  <tbody>
    <tr><td>비용</td><td>무료</td><td>유료 (Microsoft 365)</td></tr>
    <tr><td>접근성</td><td>브라우저에서 바로 사용</td><td>설치 필요 (온라인 버전 있음)</td></tr>
    <tr><td>실시간 협업</td><td>기본 내장, 매우 우수</td><td>온라인 버전에서 지원</td></tr>
    <tr><td>자동 저장</td><td>실시간 자동 저장</td><td>수동 저장 (온라인은 자동)</td></tr>
    <tr><td>고급 기능</td><td>웹 연동, Apps Script</td><td>VBA 매크로, Power Query</td></tr>
    <tr><td>AI 기능</td><td>Gemini AI 내장</td><td>Copilot (유료)</td></tr>
    <tr><td>오프라인</td><td>Chrome 확장프로그램 필요</td><td>기본 지원</td></tr>
  </tbody>
</table>

<h2>3. 기본 조작 & 데이터 입력</h2>

<h3>3.1 셀 참조 방식</h3>
<table>
  <thead>
    <tr><th>참조 유형</th><th>표기</th><th>설명</th><th>예시</th></tr>
  </thead>
  <tbody>
    <tr><td>상대 참조</td><td>A1</td><td>복사 시 자동으로 위치 변경</td><td>=A1+B1 → 아래로 복사하면 =A2+B2</td></tr>
    <tr><td>절대 참조</td><td>$A$1</td><td>복사해도 위치 고정</td><td>=$A$1*B1 → 항상 A1 참조</td></tr>
    <tr><td>혼합 참조</td><td>$A1 또는 A$1</td><td>행 또는 열만 고정</td><td>=$A1*B$1</td></tr>
  </tbody>
</table>
<blockquote>
<strong>핵심 팁:</strong> 셀 참조에서 F4 키를 누르면 상대 → 절대 → 혼합 참조가 순환 전환됩니다.
</blockquote>

<h3>3.2 데이터 입력 효율화</h3>
<ul>
  <li><strong>자동 채우기</strong>: 셀 우하단 파란 점을 드래그 (연속 숫자, 날짜, 패턴 자동 인식)</li>
  <li><strong>데이터 유효성 검사</strong>: 데이터 → 데이터 확인 → 드롭다운 목록 생성</li>
  <li><strong>붙여넣기 옵션</strong>: Ctrl+Shift+V로 "값만 붙여넣기" (서식 제외)</li>
</ul>

<h2>4. 필수 함수 마스터</h2>

<h3>4.1 기본 수식</h3>
<table>
  <thead>
    <tr><th>함수</th><th>용도</th><th>사용 예시</th><th>결과 예시</th></tr>
  </thead>
  <tbody>
    <tr><td>=SUM()</td><td>합계</td><td>=SUM(A1:A10)</td><td>A1~A10의 합</td></tr>
    <tr><td>=AVERAGE()</td><td>평균</td><td>=AVERAGE(B1:B10)</td><td>B1~B10의 평균</td></tr>
    <tr><td>=COUNT()</td><td>숫자 셀 개수</td><td>=COUNT(C1:C10)</td><td>숫자가 있는 셀 수</td></tr>
    <tr><td>=COUNTA()</td><td>비어있지 않은 셀 개수</td><td>=COUNTA(D1:D10)</td><td>값이 있는 셀 수</td></tr>
    <tr><td>=MAX() / =MIN()</td><td>최댓값 / 최솟값</td><td>=MAX(A1:A10)</td><td>A1~A10 중 최대</td></tr>
    <tr><td>=ROUND()</td><td>반올림</td><td>=ROUND(A1, 2)</td><td>소수점 둘째 자리까지</td></tr>
  </tbody>
</table>

<h3>4.2 조건 함수</h3>
<table>
  <thead>
    <tr><th>함수</th><th>용도</th><th>사용 예시</th></tr>
  </thead>
  <tbody>
    <tr><td>=IF()</td><td>조건 판단</td><td>=IF(A1>=60, "합격", "불합격")</td></tr>
    <tr><td>=IFS()</td><td>다중 조건</td><td>=IFS(A1>=90,"A", A1>=80,"B", A1>=70,"C", TRUE,"F")</td></tr>
    <tr><td>=COUNTIF()</td><td>조건에 맞는 셀 개수</td><td>=COUNTIF(B:B, "합격")</td></tr>
    <tr><td>=SUMIF()</td><td>조건에 맞는 합계</td><td>=SUMIF(A:A, "서울", B:B)</td></tr>
    <tr><td>=AVERAGEIF()</td><td>조건에 맞는 평균</td><td>=AVERAGEIF(C:C, ">60", D:D)</td></tr>
  </tbody>
</table>

<h3>4.3 텍스트 함수</h3>
<table>
  <thead>
    <tr><th>함수</th><th>용도</th><th>사용 예시</th></tr>
  </thead>
  <tbody>
    <tr><td>=LEFT() / =RIGHT()</td><td>왼쪽/오른쪽에서 추출</td><td>=LEFT(A1, 3) → 앞 3글자</td></tr>
    <tr><td>=MID()</td><td>중간 추출</td><td>=MID(A1, 2, 4) → 2번째부터 4글자</td></tr>
    <tr><td>=LEN()</td><td>글자 수</td><td>=LEN(A1)</td></tr>
    <tr><td>=TRIM()</td><td>앞뒤 공백 제거</td><td>=TRIM(A1)</td></tr>
    <tr><td>=CONCATENATE() / &</td><td>텍스트 합치기</td><td>=A1&" "&B1</td></tr>
    <tr><td>=SPLIT()</td><td>텍스트 분리</td><td>=SPLIT(A1, ",")</td></tr>
  </tbody>
</table>

<h3>4.4 검색/참조 함수</h3>
<table>
  <thead>
    <tr><th>함수</th><th>용도</th><th>사용 예시</th></tr>
  </thead>
  <tbody>
    <tr><td>=VLOOKUP()</td><td>세로 검색</td><td>=VLOOKUP(A1, 시트2!A:C, 3, FALSE)</td></tr>
    <tr><td>=XLOOKUP()</td><td>고급 검색 (VLOOKUP 개선)</td><td>=XLOOKUP(A1, B:B, C:C)</td></tr>
    <tr><td>=INDEX() + MATCH()</td><td>유연한 검색 조합</td><td>=INDEX(C:C, MATCH(A1, B:B, 0))</td></tr>
    <tr><td>=UNIQUE()</td><td>고유값 추출</td><td>=UNIQUE(A1:A100)</td></tr>
    <tr><td>=FILTER()</td><td>조건 필터</td><td>=FILTER(A:B, B:B>60)</td></tr>
    <tr><td>=SORT()</td><td>정렬</td><td>=SORT(A1:C10, 2, FALSE)</td></tr>
  </tbody>
</table>

<h2>5. 데이터 시각화 (차트)</h2>

<h3>차트 유형 선택 가이드</h3>
<table>
  <thead>
    <tr><th>데이터 유형</th><th>추천 차트</th><th>사용 사례</th></tr>
  </thead>
  <tbody>
    <tr><td>시간에 따른 변화</td><td>꺾은선형 차트</td><td>월별 매출 추이, 기온 변화</td></tr>
    <tr><td>카테고리 비교</td><td>막대형 차트</td><td>부서별 매출, 과목별 점수</td></tr>
    <tr><td>비율/구성</td><td>원형 차트</td><td>예산 배분, 시장 점유율</td></tr>
    <tr><td>분포/상관관계</td><td>분산형 차트</td><td>키-몸무게 관계, 광고비-매출</td></tr>
    <tr><td>목표 대비 실적</td><td>게이지/막대</td><td>KPI 달성률</td></tr>
  </tbody>
</table>

<h3>차트 만들기</h3>
<ol>
  <li>데이터 범위를 선택합니다</li>
  <li><strong>삽입 → 차트</strong>를 클릭합니다</li>
  <li>차트 편집기에서 차트 유형, 제목, 색상 등을 설정합니다</li>
  <li>"맞춤설정" 탭에서 세부 디자인을 조정합니다</li>
</ol>

<h2>6. 조건부 서식</h2>
<p>데이터의 값에 따라 셀 배경색, 글자색 등을 자동으로 변경하는 기능입니다.</p>

<h3>활용 예시</h3>
<table>
  <thead>
    <tr><th>규칙</th><th>설정</th><th>효과</th></tr>
  </thead>
  <tbody>
    <tr><td>점수 60 미만</td><td>서식 → 조건부 서식 → "보다 작음" 60</td><td>빨간 배경으로 표시</td></tr>
    <tr><td>점수 90 이상</td><td>"크거나 같음" 90</td><td>초록 배경으로 표시</td></tr>
    <tr><td>중복 값 표시</td><td>맞춤 수식: =COUNTIF(A:A, A1)>1</td><td>중복 데이터 강조</td></tr>
    <tr><td>색상 스케일</td><td>조건부 서식 → 색상 스케일</td><td>값의 크기를 그라데이션으로 표현</td></tr>
  </tbody>
</table>

<h2>7. 피벗 테이블</h2>
<p>대량의 데이터를 요약·분석하는 강력한 도구입니다.</p>

<h3>피벗 테이블 만들기</h3>
<ol>
  <li>데이터 범위를 선택합니다</li>
  <li><strong>삽입 → 피벗 테이블</strong>을 클릭합니다</li>
  <li>새 시트 또는 기존 시트에 삽입을 선택합니다</li>
  <li>피벗 테이블 편집기에서 행, 열, 값, 필터를 설정합니다</li>
</ol>

<h3>피벗 테이블 구성 요소</h3>
<table>
  <thead>
    <tr><th>요소</th><th>역할</th><th>예시</th></tr>
  </thead>
  <tbody>
    <tr><td>행 (Rows)</td><td>그룹화 기준</td><td>부서명, 지역, 학과</td></tr>
    <tr><td>열 (Columns)</td><td>교차 분석 기준</td><td>월, 분기, 연도</td></tr>
    <tr><td>값 (Values)</td><td>집계할 데이터</td><td>매출 합계, 점수 평균, 인원 수</td></tr>
    <tr><td>필터 (Filters)</td><td>전체 데이터 필터링</td><td>특정 연도만, 특정 부서만</td></tr>
  </tbody>
</table>

<h2>8. 구글 스프레드시트 × AI</h2>

<h3>Gemini in Sheets</h3>
<ul>
  <li><strong>"도와주세요(Help me organize)"</strong>: 데이터 정리 도우미</li>
  <li><strong>자동 수식 생성</strong>: 원하는 작업을 자연어로 설명하면 수식 추천</li>
  <li><strong>데이터 인사이트</strong>: "탐색" 패널에서 데이터 관련 질문을 자연어로 입력</li>
</ul>

<h3>탐색(Explore) 기능</h3>
<p>우측 하단의 <strong>"탐색"</strong> 버튼을 클릭하면:</p>
<ul>
  <li>데이터에 대한 질문을 자연어로 입력 가능 (예: "월별 매출 합계는?")</li>
  <li>차트를 자동으로 추천</li>
  <li>서식 제안 및 피벗 테이블 추천</li>
</ul>

<h2>9. 실습 과제</h2>

<h3>실습 1: 성적 관리표 만들기 (20분)</h3>
<ol>
  <li>학생 10명의 이름, 중간고사, 기말고사 점수를 입력하세요</li>
  <li>=AVERAGE()로 각 학생의 평균 점수를 계산하세요</li>
  <li>=IF()로 60점 이상이면 "합격", 미만이면 "불합격" 표시하세요</li>
  <li>=IFS()로 학점(A/B/C/D/F)을 자동 부여하세요</li>
  <li>조건부 서식으로 "불합격"을 빨간색으로 강조하세요</li>
  <li>평균 점수를 막대형 차트로 시각화하세요</li>
</ol>

<h3>실습 2: 설문 데이터 분석 (15분)</h3>
<ol>
  <li>강사가 제공하는 설문 데이터(Google Sheets)를 열어보세요</li>
  <li>=COUNTIF()로 각 응답 항목별 인원 수를 집계하세요</li>
  <li>원형 차트로 응답 분포를 시각화하세요</li>
  <li>피벗 테이블로 성별/연령대별 교차 분석을 수행하세요</li>
</ol>

<h2>10. 유용한 단축키</h2>
<table>
  <thead>
    <tr><th>동작</th><th>Windows/ChromeOS</th><th>Mac</th></tr>
  </thead>
  <tbody>
    <tr><td>셀 서식 지정</td><td>Ctrl + 1</td><td>Cmd + 1</td></tr>
    <tr><td>행 삽입</td><td>Ctrl + Shift + =</td><td>Cmd + Shift + =</td></tr>
    <tr><td>행 삭제</td><td>Ctrl + -</td><td>Cmd + -</td></tr>
    <tr><td>절대 참조 전환</td><td>F4</td><td>F4 (또는 Cmd + T)</td></tr>
    <tr><td>현재 날짜 입력</td><td>Ctrl + ;</td><td>Cmd + ;</td></tr>
    <tr><td>현재 시간 입력</td><td>Ctrl + Shift + ;</td><td>Cmd + Shift + ;</td></tr>
    <tr><td>시트 이동</td><td>Ctrl + Page Up/Down</td><td>Cmd + Shift + Page Up/Down</td></tr>
    <tr><td>범위 선택 확장</td><td>Ctrl + Shift + 방향키</td><td>Cmd + Shift + 방향키</td></tr>
  </tbody>
</table>

<h2>11. 핵심 정리</h2>
<ul>
  <li>셀 참조: <strong>상대($없음) / 절대($A$1) / 혼합($A1)</strong> — F4로 전환</li>
  <li>필수 함수: <strong>SUM, AVERAGE, IF, COUNTIF, VLOOKUP/XLOOKUP</strong></li>
  <li>데이터 시각화: 목적에 맞는 <strong>차트 유형 선택</strong>이 핵심</li>
  <li><strong>조건부 서식</strong>으로 데이터의 패턴을 시각적으로 파악</li>
  <li><strong>피벗 테이블</strong>은 대량 데이터 분석의 핵심 도구</li>
  <li>Gemini AI + 탐색 기능으로 <strong>자연어 데이터 분석</strong> 가능</li>
</ul>
`
  }
];
