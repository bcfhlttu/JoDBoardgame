
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { languageStore } from '../../store/languageStore';

const translations = {
  ko: {
    title: 'SKULLKING MATE',
    scorekeeper: '점수 기록',
    scorekeeperDesc: '2-8명 플레이어 점수를 자동 계산으로 추적',
    simulator: '트릭 시뮬레이터',
    simulatorDesc: '모든 경우의 수에 대한 시뮬레이션 테스트',
    guide: '규칙 가이드',
    guideDesc: '헷갈리는 규칙과 상황을 빠르게 찾기',
    settings: '커스텀 규칙',
    settingsDesc: '점수 규칙과 게임 설정 커스터마이징',
    quickActions: '빠른 실행',
    newGame: '새 게임 시작',
    trickSim: '트릭 시뮬레이션',
    developerInfo: '이스터 에그!',
    developer: '개발자: 조기홍',
    email: '이메일: bcfhlttu@naver.com',
    close: '닫기'
  },
  en: {
    title: 'SKULLKING MATE',
    scorekeeper: 'Score Keeper',
    scorekeeperDesc: 'Track 2-8 player scores with auto calculation',
    simulator: 'Trick Simulator',
    simulatorDesc: 'Simulation test for all possible scenarios',
    guide: 'Rule Guide',
    guideDesc: 'Quick lookup for confusing rules and situations',
    settings: 'Custom Rules',
    settingsDesc: 'Customize scoring rules and game settings',
    quickActions: 'Quick Actions',
    newGame: 'Start New Game',
    trickSim: 'Trick Simulation',
    developerInfo: 'Developer Info',
    developer: 'Developer: Jo Gi Hong',
    email: 'Email: bcfhlttu@naver.com',
    close: 'Close'
  },
  ja: {
    title: 'SKULLKING MATE',
    scorekeeper: 'スコアキーパー',
    scorekeeperDesc: '2-8人のプレイヤースコアを自動計算で追跡',
    simulator: 'トリックシミュレーター',
    simulatorDesc: 'すべての可能性に対するシミュレーションテスト',
    guide: 'ルールガイド',
    guideDesc: '混乱しやすいルールと状況を素早く検索',
    settings: 'カスタムルール',
    settingsDesc: 'スコアルールとゲーム設定をカスタマイズ',
    quickActions: 'クイックアクション',
    newGame: '新しいゲームを開始',
    trickSim: 'トリックシミュレーション',
    developerInfo: '開発者情報',
    developer: '開発者: 조기홍',
    email: 'メール: bcfhlttu@naver.com',
    close: '閉じる'
  },
  zh: {
    title: 'SKULLKING MATE',
    scorekeeper: '计分器',
    scorekeeperDesc: '自动计算追踪2-8名玩家分数',
    simulator: '技巧模拟器',
    simulatorDesc: '所有可能情况的模拟测试',
    guide: '规则指南',
    guideDesc: '快速查找令人困惑的规则和情况',
    settings: '自定义规则',
    settingsDesc: '自定义计分规则和游戏设置',
    quickActions: '快速操作',
    newGame: '开始新游戏',
    trickSim: '技巧模拟',
    developerInfo: '开发者信息',
    developer: '开发者: 조기홍',
    email: '邮箱: bcfhlttu@naver.com',
    close: '关闭'
  }
};

export default function Home() {
  const navigate = useNavigate();

  // Guard against possible undefined state from the store
  const initialLangState = languageStore.getState() ?? { currentLanguage: 'en' };
  const [languageState, setLanguageState] = useState(initialLangState);
  const [skullTapCount, setSkullTapCount] = useState(0);
  const [showDeveloperInfo, setShowDeveloperInfo] = useState(false);

  // Fallback to English if the requested language is missing
  const t = translations[languageState.currentLanguage] ?? translations.en;

  useEffect(() => {
    const unsubscribe = languageStore.subscribe(() => {
      try {
        setLanguageState(languageStore.getState() ?? { currentLanguage: 'en' });
      } catch (err) {
        console.error('Failed to update language state:', err);
        // Keep current state, avoid breaking UI
      }
    });
    // Cleanup subscription on unmount
    return () => {
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }, []);

  const handleSkullTap = () => {
    const newCount = skullTapCount + 1;
    setSkullTapCount(newCount);

    if (newCount >= 10) {
      setShowDeveloperInfo(true);
      setSkullTapCount(0);
    }
  };

  const features = [
    {
      id: 'scorekeeper',
      title: t.scorekeeper,
      description: t.scorekeeperDesc,
      icon: 'ri-calculator-line',
      color: 'bg-gradient-primary'
    },
    {
      id: 'simulator',
      title: t.simulator,
      description: t.simulatorDesc,
      icon: 'ri-magic-line',
      color: 'bg-gradient-to-br from-purple-500 to-purple-600'
    },
    {
      id: 'guide',
      title: t.guide,
      description: t.guideDesc,
      icon: 'ri-book-open-line',
      // Fixed broken string literal
      color: 'bg-gradient-to-br from-green-500 to-green-600'
    },
    {
      id: 'settings',
      title: t.settings,
      description: t.settingsDesc,
      icon: 'ri-settings-3-line',
      color: 'bg-gradient-to-br from-orange-500 to-orange-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-slate-200/50 dark:border-gray-700/50 sticky top-0 z-10">
        <div className="px-6 py-2">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-white" style={{ fontFamily: '"Inter", sans-serif' }}>
                {t.title}
              </h1>
            </div>
            <div
              className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center cursor-pointer active:scale-95 transition-all duration-200"
              onClick={handleSkullTap}
            >
              <i className="ri-skull-line text-white text-xl"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 py-6 pb-24">
        {/* Feature Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {features.map((feature) => (
            <div
              key={feature.id}
              onClick={() => navigate(`/${feature.id}`)}
              className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-4 border border-white/50 dark:border-gray-700/50 shadow-lg active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-3`}>
                <i className={`${feature.icon} text-white text-xl`}></i>
              </div>
              <h3 className="font-semibold text-slate-800 dark:text-white text-sm mb-1">{feature.title}</h3>
              <p className="text-xs text-slate-600 dark:text-gray-300 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-white/50 dark:border-gray-700/50 shadow-lg">
          <h3 className="font-semibold text-slate-800 dark:text-white mb-4 flex items-center">
            <i className="ri-flash-line text-primary mr-2"></i>
            {t.quickActions}
          </h3>
          <div className="space-y-3">
            <button
              onClick={() => navigate('/scorekeeper')}
              className="w-full bg-gradient-primary text-white rounded-xl py-3 px-4 font-medium active:scale-95 transition-all duration-200 flex items-center justify-center"
            >
              <i className="ri-play-circle-line mr-2"></i>
              {t.newGame}
            </button>
            <button
              onClick={() => navigate('/simulator')}
              className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl py-3 px-4 font-medium active:scale-95 transition-all duration-200 flex items-center justify-center"
            >
              <i className="ri-magic-line mr-2"></i>
              {t.trickSim}
            </button>
          </div>
        </div>
      </div>

      {/* Developer Info Modal */}
      {showDeveloperInfo && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 px-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-full max-w-sm border border-white/50 dark:border-gray-700/50 shadow-xl">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-skull-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4">{t.developerInfo}</h3>
              <div className="space-y-2 mb-6">
                <p className="text-slate-600 dark:text-gray-300">{t.developer}</p>
                <p className="text-slate-600 dark:text-gray-300">{t.email}</p>
              </div>
              <button
                onClick={() => setShowDeveloperInfo(false)}
                className="w-full bg-gradient-primary text-white rounded-xl py-3 px-4 font-medium active:scale-95 transition-all duration-200"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border-t border-slate-200/50 dark:border-gray-700/50">
        <div className="grid grid-cols-4 h-16">
          <button className="flex flex-col items-center justify-center text-primary">
            <i className="ri-home-5-fill text-lg"></i>
            <span className="text-xs mt-1 font-medium">홈</span>
          </button>
          <button
            onClick={() => navigate('/theme')}
            className="flex flex-col items-center justify-center text-slate-400 dark:text-gray-400 active:text-primary transition-colors"
          >
            <i className="ri-palette-line text-lg"></i>
            <span className="text-xs mt-1">테마</span>
          </button>
          <button
            onClick={() => navigate('/settings')}
            className="flex flex-col items-center justify-center text-slate-400 dark:text-gray-400 active:text-primary transition-colors"
          >
            <i className="ri-settings-3-line text-lg"></i>
            <span className="text-xs mt-1">설정</span>
          </button>
          <button
            onClick={() => navigate('/guide')}
            className="flex flex-col items-center justify-center text-slate-400 dark:text-gray-400 active:text-primary transition-colors"
          >
            <i className="ri-book-open-line text-lg"></i>
            <span className="text-xs mt-1">가이드</span>
          </button>
        </div>
      </div>
    </div>
  );
}
