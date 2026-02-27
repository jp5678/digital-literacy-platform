/**
 * DigiLitAI - Firebase Configuration
 * Firestore 연동을 위한 Firebase 설정
 */

// Firebase 프로젝트 설정 - 본인의 Firebase 프로젝트 정보로 교체하세요
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.firebasestorage.app",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Firebase 초기화
let db = null;
let firebaseReady = false;

try {
  firebase.initializeApp(firebaseConfig);
  db = firebase.firestore();
  firebaseReady = true;
  console.log('[DigiLitAI] Firebase 연결 완료');
} catch (e) {
  console.warn('[DigiLitAI] Firebase 초기화 실패 - 대시보드가 오프라인 모드로 동작합니다:', e.message);
}

/**
 * Firebase 연결 상태 확인
 */
function isFirebaseReady() {
  return firebaseReady && db !== null && firebaseConfig.apiKey !== 'YOUR_API_KEY';
}
