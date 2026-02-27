/**
 * DigiLitAI - 학습 분석 대시보드
 * Firebase Firestore 연동 + Chart.js 시각화
 * Firebase 미연결 시 로컬 데이터(localStorage)로 폴백
 */

(function () {
  'use strict';

  // Chart.js 기본 설정
  const CHART_COLORS = {
    primary: '#4F46E5',
    primaryLight: '#818CF8',
    cyan: '#06B6D4',
    amber: '#F59E0B',
    green: '#10B981',
    rose: '#F43F5E',
    purple: '#A855F7',
    slate: '#64748B'
  };

  const CATEGORY_COLORS = {
    'digital-literacy': CHART_COLORS.primary,
    'ai-basics': CHART_COLORS.cyan,
    'ai-tools': CHART_COLORS.amber,
    'ai-ethics': CHART_COLORS.rose,
    'data-literacy': CHART_COLORS.green,
    'google-workspace': CHART_COLORS.purple
  };

  const CATEGORY_LABELS = {
    'digital-literacy': '디지털 리터러시',
    'ai-basics': 'AI 기초',
    'ai-tools': 'AI 도구 활용',
    'ai-ethics': 'AI 윤리',
    'data-literacy': '데이터 리터러시',
    'google-workspace': '구글 워크스페이스'
  };

  // Chart instances
  let barChart = null;
  let doughnutChart = null;
  let lineChart = null;

  // ─── 초기화 ───
  function initDashboard() {
    if (typeof Chart === 'undefined') {
      console.warn('[Dashboard] Chart.js가 로드되지 않았습니다');
      return;
    }

    loadDashboardData();
  }

  // ─── 데이터 로드 ───
  async function loadDashboardData() {
    const firebaseAvailable = typeof isFirebaseReady === 'function' && isFirebaseReady();

    if (firebaseAvailable) {
      showFirebaseStatus(true);
      await loadFromFirestore();
    } else {
      showFirebaseStatus(false);
      loadFromLocal();
    }
  }

  // ─── Firebase에서 데이터 로드 ───
  async function loadFromFirestore() {
    try {
      // template_stats 컬렉션에서 집계 데이터 가져오기
      const statsSnapshot = await db.collection('template_stats').get();
      const statsMap = {};
      statsSnapshot.forEach(doc => {
        statsMap[doc.id] = doc.data();
      });

      // template_views 컬렉션에서 최근 기록 가져오기
      const recentSnapshot = await db.collection('template_views')
        .orderBy('timestamp', 'desc')
        .limit(20)
        .get();
      const recentViews = [];
      recentSnapshot.forEach(doc => {
        recentViews.push(doc.data());
      });

      // 7일간 일별 데이터
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      const trendSnapshot = await db.collection('template_views')
        .where('timestamp', '>=', sevenDaysAgo)
        .orderBy('timestamp')
        .get();
      const trendData = [];
      trendSnapshot.forEach(doc => {
        trendData.push(doc.data());
      });

      renderDashboard(statsMap, recentViews, trendData);
    } catch (err) {
      console.warn('[Dashboard] Firestore 로드 실패, 로컬 폴백:', err.message);
      showFirebaseStatus(false);
      loadFromLocal();
    }
  }

  // ─── 로컬 데이터에서 로드 (폴백) ───
  function loadFromLocal() {
    const views = getLocalViews();
    const statsMap = buildStatsFromViews(views);
    const recentViews = views.slice(0, 20);

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const trendData = views.filter(v => new Date(v.timestamp) >= sevenDaysAgo);

    renderDashboard(statsMap, recentViews, trendData);
  }

  // ─── 로컬 조회 기록 (localStorage) ───
  function getLocalViews() {
    try {
      const data = localStorage.getItem('digilit_views');
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  function saveLocalView(viewData) {
    const views = getLocalViews();
    views.unshift(viewData);
    // 최대 500개 유지
    if (views.length > 500) views.length = 500;
    localStorage.setItem('digilit_views', JSON.stringify(views));
  }

  function buildStatsFromViews(views) {
    const statsMap = {};
    views.forEach(v => {
      if (!statsMap[v.templateId]) {
        statsMap[v.templateId] = {
          totalViews: 0,
          title: v.title || v.templateId,
          category: v.category || 'unknown',
          lastViewed: v.timestamp
        };
      }
      statsMap[v.templateId].totalViews++;
    });
    return statsMap;
  }

  // ─── 대시보드 렌더링 ───
  function renderDashboard(statsMap, recentViews, trendData) {
    updateStatCards(statsMap, recentViews);
    renderBarChart(statsMap);
    renderDoughnutChart(statsMap);
    renderLineChart(trendData);
    renderRanking(statsMap);
    renderTimeline(recentViews);
  }

  // ─── 통계 카드 업데이트 ───
  function updateStatCards(statsMap, recentViews) {
    // 총 조회수
    let totalViews = 0;
    Object.values(statsMap).forEach(s => { totalViews += s.totalViews; });
    animateNumber('statTotalViews', totalViews);

    // 오늘 조회수
    const today = new Date().toDateString();
    const todayViews = recentViews.filter(v => {
      const d = v.timestamp instanceof Date ? v.timestamp : new Date(v.timestamp?.seconds ? v.timestamp.seconds * 1000 : v.timestamp);
      return d.toDateString() === today;
    }).length;
    animateNumber('statTodayViews', todayViews);

    // 인기 템플릿
    let topTemplate = '-';
    let maxViews = 0;
    Object.entries(statsMap).forEach(([id, s]) => {
      if (s.totalViews > maxViews) {
        maxViews = s.totalViews;
        topTemplate = s.title || id;
      }
    });
    const topEl = document.getElementById('statTopTemplate');
    if (topEl) {
      // 긴 제목은 줄임
      topEl.textContent = topTemplate.length > 12 ? topTemplate.substring(0, 12) + '...' : topTemplate;
      topEl.title = topTemplate;
    }

    // 카테고리 수
    const categories = new Set();
    Object.values(statsMap).forEach(s => { if (s.category) categories.add(s.category); });
    const catEl = document.getElementById('statCategoryCount');
    if (catEl) catEl.textContent = Math.max(categories.size, 6);
  }

  // ─── 숫자 애니메이션 ───
  function animateNumber(elementId, target) {
    const el = document.getElementById(elementId);
    if (!el) return;

    if (target === 0) {
      el.textContent = '0';
      return;
    }

    let current = 0;
    const step = Math.max(1, Math.ceil(target / 30));
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      el.textContent = current.toLocaleString();
    }, 30);
  }

  // ─── 바 차트: 템플릿별 조회수 ───
  function renderBarChart(statsMap) {
    const canvas = document.getElementById('templateBarChart');
    if (!canvas) return;

    // 템플릿 데이터 - TEMPLATES 배열에서 이름 가져오기
    const entries = [];
    if (typeof TEMPLATES !== 'undefined') {
      TEMPLATES.forEach(t => {
        const stat = statsMap[t.id];
        entries.push({
          label: t.title.length > 20 ? t.title.substring(0, 20) + '...' : t.title,
          value: stat ? stat.totalViews : 0,
          color: CATEGORY_COLORS[t.category] || CHART_COLORS.slate
        });
      });
    } else {
      Object.entries(statsMap).forEach(([id, s]) => {
        entries.push({
          label: (s.title || id).substring(0, 20),
          value: s.totalViews,
          color: CATEGORY_COLORS[s.category] || CHART_COLORS.slate
        });
      });
    }

    // 조회수 기준 내림차순 정렬
    entries.sort((a, b) => b.value - a.value);

    if (barChart) barChart.destroy();
    barChart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: entries.map(e => e.label),
        datasets: [{
          label: '조회수',
          data: entries.map(e => e.value),
          backgroundColor: entries.map(e => e.color + '99'),
          borderColor: entries.map(e => e.color),
          borderWidth: 1,
          borderRadius: 6
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#1E293B',
            titleFont: { family: "'Noto Sans KR', sans-serif" },
            bodyFont: { family: "'Noto Sans KR', sans-serif" }
          }
        },
        scales: {
          x: {
            beginAtZero: true,
            ticks: {
              stepSize: 1,
              font: { family: "'Noto Sans KR', sans-serif", size: 11 }
            },
            grid: { color: '#F1F5F9' }
          },
          y: {
            ticks: {
              font: { family: "'Noto Sans KR', sans-serif", size: 11 }
            },
            grid: { display: false }
          }
        }
      }
    });
  }

  // ─── 도넛 차트: 카테고리별 비율 ───
  function renderDoughnutChart(statsMap) {
    const canvas = document.getElementById('categoryDoughnutChart');
    if (!canvas) return;

    const categoryTotals = {};
    Object.values(statsMap).forEach(s => {
      const cat = s.category || 'unknown';
      categoryTotals[cat] = (categoryTotals[cat] || 0) + s.totalViews;
    });

    // 데이터가 없으면 TEMPLATES에서 카테고리 기본값 생성
    if (Object.keys(categoryTotals).length === 0 && typeof TEMPLATES !== 'undefined') {
      const catSet = new Set(TEMPLATES.map(t => t.category));
      catSet.forEach(cat => { categoryTotals[cat] = 0; });
    }

    const labels = Object.keys(categoryTotals).map(k => CATEGORY_LABELS[k] || k);
    const data = Object.values(categoryTotals);
    const colors = Object.keys(categoryTotals).map(k => CATEGORY_COLORS[k] || CHART_COLORS.slate);

    if (doughnutChart) doughnutChart.destroy();
    doughnutChart = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: labels,
        datasets: [{
          data: data,
          backgroundColor: colors.map(c => c + 'CC'),
          borderColor: colors,
          borderWidth: 2,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '60%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 16,
              usePointStyle: true,
              pointStyleWidth: 10,
              font: { family: "'Noto Sans KR', sans-serif", size: 12 }
            }
          },
          tooltip: {
            backgroundColor: '#1E293B',
            titleFont: { family: "'Noto Sans KR', sans-serif" },
            bodyFont: { family: "'Noto Sans KR', sans-serif" },
            callbacks: {
              label: function (context) {
                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                const pct = total > 0 ? Math.round(context.raw / total * 100) : 0;
                return ` ${context.label}: ${context.raw}회 (${pct}%)`;
              }
            }
          }
        }
      }
    });
  }

  // ─── 라인 차트: 최근 7일 트렌드 ───
  function renderLineChart(trendData) {
    const canvas = document.getElementById('trendLineChart');
    if (!canvas) return;

    // 최근 7일의 날짜 배열 생성
    const days = [];
    const dayCounts = {};
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      days.push(key);
      dayCounts[key] = 0;
    }

    // 데이터 집계
    trendData.forEach(v => {
      const ts = v.timestamp instanceof Date ? v.timestamp : new Date(v.timestamp?.seconds ? v.timestamp.seconds * 1000 : v.timestamp);
      const key = ts.toISOString().split('T')[0];
      if (dayCounts[key] !== undefined) {
        dayCounts[key]++;
      }
    });

    const labels = days.map(d => {
      const date = new Date(d);
      return `${date.getMonth() + 1}/${date.getDate()}`;
    });

    if (lineChart) lineChart.destroy();
    lineChart = new Chart(canvas, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: '일별 조회수',
          data: days.map(d => dayCounts[d]),
          borderColor: CHART_COLORS.primary,
          backgroundColor: CHART_COLORS.primary + '20',
          fill: true,
          tension: 0.4,
          pointBackgroundColor: CHART_COLORS.primary,
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 7
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#1E293B',
            titleFont: { family: "'Noto Sans KR', sans-serif" },
            bodyFont: { family: "'Noto Sans KR', sans-serif" },
            callbacks: {
              label: function (context) {
                return ` ${context.raw}회 조회`;
              }
            }
          }
        },
        scales: {
          x: {
            ticks: { font: { family: "'Noto Sans KR', sans-serif", size: 12 } },
            grid: { color: '#F1F5F9' }
          },
          y: {
            beginAtZero: true,
            ticks: {
              stepSize: 1,
              font: { family: "'Noto Sans KR', sans-serif", size: 12 }
            },
            grid: { color: '#F1F5F9' }
          }
        }
      }
    });
  }

  // ─── 인기 템플릿 랭킹 ───
  function renderRanking(statsMap) {
    const container = document.getElementById('dashRanking');
    if (!container) return;

    const entries = Object.entries(statsMap)
      .map(([id, s]) => ({ id, ...s }))
      .sort((a, b) => b.totalViews - a.totalViews)
      .slice(0, 5);

    if (entries.length === 0) {
      container.innerHTML = '<div class="dash-empty-state"><i class="fas fa-chart-simple"></i><p>아직 조회 데이터가 없습니다.<br>템플릿을 클릭하면 데이터가 수집됩니다.</p></div>';
      return;
    }

    const medals = ['🥇', '🥈', '🥉', '4', '5'];
    container.innerHTML = entries.map((entry, i) => {
      const title = entry.title || entry.id;
      const catLabel = CATEGORY_LABELS[entry.category] || entry.category || '';
      return `
        <div class="rank-item">
          <span class="rank-number">${medals[i]}</span>
          <div class="rank-info">
            <div class="rank-title">${title}</div>
            <div class="rank-category">${catLabel}</div>
          </div>
          <span class="rank-views">${entry.totalViews}회</span>
        </div>
      `;
    }).join('');
  }

  // ─── 최근 접속 타임라인 ───
  function renderTimeline(recentViews) {
    const container = document.getElementById('dashTimeline');
    if (!container) return;

    if (recentViews.length === 0) {
      container.innerHTML = '<div class="dash-empty-state"><i class="fas fa-history"></i><p>아직 접속 기록이 없습니다.<br>템플릿을 열어보면 기록이 쌓입니다.</p></div>';
      return;
    }

    container.innerHTML = recentViews.slice(0, 10).map(v => {
      const ts = v.timestamp instanceof Date ? v.timestamp : new Date(v.timestamp?.seconds ? v.timestamp.seconds * 1000 : v.timestamp);
      const timeStr = formatRelativeTime(ts);
      const title = v.title || v.templateId || '알 수 없는 자료';
      const catLabel = CATEGORY_LABELS[v.category] || '';

      return `
        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <div class="timeline-content">
            <div class="timeline-title">${title}</div>
            <div class="timeline-meta">
              ${catLabel ? `<span class="timeline-category">${catLabel}</span>` : ''}
              <span class="timeline-time"><i class="fas fa-clock"></i> ${timeStr}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // ─── 상대 시간 포맷 ───
  function formatRelativeTime(date) {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return '방금 전';
    if (minutes < 60) return `${minutes}분 전`;
    if (hours < 24) return `${hours}시간 전`;
    if (days < 7) return `${days}일 전`;
    return date.toLocaleDateString('ko-KR');
  }

  // ─── Firebase 상태 표시 ───
  function showFirebaseStatus(connected) {
    const el = document.getElementById('dashFirebaseStatus');
    if (!el) return;

    if (connected) {
      el.classList.add('connected');
      el.innerHTML = '<i class="fas fa-check-circle"></i><span>Firebase 연결됨 - 실시간 데이터를 표시합니다.</span>';
    } else {
      el.classList.remove('connected');
    }
  }

  // ─── 외부 API: 조회 기록 저장 ───
  window.trackTemplateView = async function (templateId, title, category) {
    // sessionStorage 디바운싱 - 같은 세션에서 같은 템플릿 중복 방지
    const sessionKey = `viewed_${templateId}`;
    if (sessionStorage.getItem(sessionKey)) return;
    sessionStorage.setItem(sessionKey, '1');

    const viewData = {
      templateId: templateId,
      title: title,
      category: category,
      timestamp: new Date().toISOString()
    };

    // 항상 로컬에 저장
    saveLocalView(viewData);

    // Firebase 가능하면 Firestore에도 저장
    if (typeof isFirebaseReady === 'function' && isFirebaseReady()) {
      try {
        // 개별 뷰 기록 추가
        await db.collection('template_views').add({
          ...viewData,
          timestamp: firebase.firestore.FieldValue.serverTimestamp()
        });

        // 집계 업데이트 (upsert)
        const statsRef = db.collection('template_stats').doc(templateId);
        await statsRef.set({
          totalViews: firebase.firestore.FieldValue.increment(1),
          title: title,
          category: category,
          lastViewed: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
      } catch (err) {
        console.warn('[Dashboard] Firestore 기록 실패:', err.message);
      }
    }

    // 대시보드가 보이면 리프레시
    const dashSection = document.getElementById('dashboard');
    if (dashSection && isElementInViewport(dashSection)) {
      loadDashboardData();
    }
  };

  function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom > 0;
  }

  // ─── 시작 ───
  document.addEventListener('DOMContentLoaded', () => {
    // 약간의 지연 후 초기화 (다른 스크립트 로드 대기)
    setTimeout(initDashboard, 300);
  });
})();
