
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { languageStore } from '../../store/languageStore';

const languages = [
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'zh', name: '中文', flag: '🇨🇳' }
];

const translations = {
  ko: {
    title: '설정',
    subtitle: '앱 설정 및 커스터마이징',
    language: '언어 설정',
    customRules: '커스텀 규칙',
    scoring: '점수 계산',
    rounds: '라운드 설정',
    bidSuccess: '비딩 성공 점수',
    trickBonus: '트릭 보너스',
    failPenalty: '실패 패널티',
    zeroBidSuccess: '0비딩 성공',
    zeroBidFail: '0비딩 실패',
    trickValidation: '트릭 합계 검증',
    save: '저장',
    reset: '초기화'
  },
  en: {
    title: 'Settings',
    subtitle: 'App settings and customization',
    language: 'Language Settings',
    customRules: 'Custom Rules',
    scoring: 'Scoring System',
    rounds: 'Round Settings',
    bidSuccess: 'Bid Success Score',
    trickBonus: 'Trick Bonus',
    failPenalty: 'Failure Penalty',
    zeroBidSuccess: 'Zero Bid Success',
    zeroBidFail: 'Zero Bid Failure',
    trickValidation: 'Trick Total Validation',
    save: 'Save',
    reset: 'Reset'
  },
  ja: {
    title: '設定',
    subtitle: 'アプリ設定とカスタマイズ',
    language: '言語設定',
    customRules: 'カスタムルール',
    scoring: 'スコアリングシステム',
    rounds: 'ラウンド設定',
    bidSuccess: 'ビッド成功スコア',
    trickBonus: 'トリックボーナス',
    failPenalty: '失敗ペナルティ',
    zeroBidSuccess: 'ゼロビッド成功',
    zeroBidFail: 'ゼロビッド失敗',
    trickValidation: 'トリック合計検証',
    save: '保存',
    reset: 'リセット'
  },
  zh: {
    title: '设置',
    subtitle: '应用设置和自定义',
    language: '语言设置',
    customRules: '自定义规则',
    scoring: '计分系统',
    rounds: '回合设置',
    bidSuccess: '竞标成功分数',
    trickBonus: '技巧奖励',
    failPenalty: '失败惩罚',
    zeroBidSuccess: '零竞标成功',
    zeroBidFail: '零竞标失败',
    trickValidation: '技巧总数验证',
    save: '保存',
    reset: '重置'
  }
};

export default function Settings() {
  const navigate = useNavigate();
  const [languageState, setLanguageState] = useState(languageStore.getState());
  const [customRules, setCustomRules] = useState({
    bidSuccessMultiplier: 20,
    trickBonus: 0,
    failPenalty: 10,
    zeroBidSuccessMultiplier: 10,
    zeroBidFailPenalty: 10,
    trickValidation: true
  });

  const t = translations[languageState.currentLanguage];

  useEffect(() => {
    const unsubscribe = languageStore.subscribe(() => {
      setLanguageState(languageStore.getState());
    });
    return unsubscribe;
  }, []);

  const changeLanguage = (langCode: 'ko' | 'en' | 'ja' | 'zh') => {
    languageStore.setLanguage(langCode);
  };

  const saveSettings = () => {
    // Save custom rules to localStorage or state management
    localStorage.setItem('customRules', JSON.stringify(customRules));
    // Show success message or navigate back
  };

  const resetSettings = () => {
    setCustomRules({
      bidSuccessMultiplier: 20,
      trickBonus: 0,
      failPenalty: 10,
      zeroBidSuccessMultiplier: 10,
      zeroBidFailPenalty: 10,
      trickValidation: true
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-orange-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-slate-200/50 dark:border-gray-700/50 sticky top-0 z-10">
        <div className="px-6 py-4">
          <div className="flex items-center">
            <button
              onClick={() => navigate('/')}
              className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-gray-700 flex items-center justify-center mr-3"
            >
              <i className="ri-arrow-left-line text-slate-600 dark:text-gray-300"></i>
            </button>
            <div>
              <h1 className="text-xl font-semibold text-slate-800 dark:text-white">{t.title}</h1>
              <p className="text-sm text-slate-600 dark:text-gray-300">{t.subtitle}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 pb-24">
        {/* Language Settings */}
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-white/50 dark:border-gray-700/50 shadow-lg">
          <h3 className="font-semibold text-slate-800 dark:text-white mb-4 flex items-center">
            <i className="ri-global-line text-orange-500 mr-2"></i>
            {t.language}
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {languages.map(lang => (
              <button
                key={lang.code}
                onClick={() => changeLanguage(lang.code as any)}
                className={`p-3 rounded-xl font-medium transition-all duration-200 flex items-center ${
                  languageState.currentLanguage === lang.code
                    ? 'bg-orange-500 text-white'
                    : 'bg-slate-100 dark:bg-gray-700 text-slate-600 dark:text-gray-300 active:bg-slate-200 dark:active:bg-gray-600'
                }`}
              >
                <span className="mr-2">{lang.flag}</span>
                {lang.name}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Rules */}
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-white/50 dark:border-gray-700/50 shadow-lg">
          <h3 className="font-semibold text-slate-800 dark:text-white mb-4 flex items-center">
            <i className="ri-settings-3-line text-orange-500 mr-2"></i>
            {t.customRules}
          </h3>
          
          <div className="space-y-4">
            {/* Bid Success Multiplier */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-2">
                {t.bidSuccess}
              </label>
              <input
                type="number"
                value={customRules.bidSuccessMultiplier}
                onChange={(e) => setCustomRules(prev => ({
                  ...prev,
                  bidSuccessMultiplier: parseInt(e.target.value) || 0
                }))}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-gray-700 border border-slate-200 dark:border-gray-600 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            {/* Trick Bonus */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-2">
                {t.trickBonus}
              </label>
              <input
                type="number"
                value={customRules.trickBonus}
                onChange={(e) => setCustomRules(prev => ({
                  ...prev,
                  trickBonus: parseInt(e.target.value) || 0
                }))}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-gray-700 border border-slate-200 dark:border-gray-600 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            {/* Fail Penalty */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-2">
                {t.failPenalty}
              </label>
              <input
                type="number"
                value={customRules.failPenalty}
                onChange={(e) => setCustomRules(prev => ({
                  ...prev,
                  failPenalty: parseInt(e.target.value) || 0
                }))}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-gray-700 border border-slate-200 dark:border-gray-600 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-5
0 focus:border-transparent"
              />
            </div>

            {/* Zero Bid Success */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-2">
                {t.zeroBidSuccess}
              </label>
              <input
                type="number"
                value={customRules.zeroBidSuccessMultiplier}
                onChange={(e) => setCustomRules(prev => ({
                  ...prev,
                  zeroBidSuccessMultiplier: parseInt(e.target.value) || 0
                }))}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-gray-700 border border-slate-200 dark:border-gray-600 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            {/* Zero Bid Fail */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-2">
                {t.zeroBidFail}
              </label>
              <input
                type="number"
                value={customRules.zeroBidFailPenalty}
                onChange={(e) => setCustomRules(prev => ({
                  ...prev,
                  zeroBidFailPenalty: parseInt(e.target.value) || 0
                }))}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-gray-700 border border-slate-200 dark:border-gray-600 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            {/* Trick Validation Toggle */}
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-slate-700 dark:text-gray-300">
                {t.trickValidation}
              </label>
              <button
                onClick={() => setCustomRules(prev => ({
                  ...prev,
                  trickValidation: !prev.trickValidation
                }))}
                className={`w-12 h-6 rounded-full transition-all duration-200 ${
                  customRules.trickValidation ? 'bg-orange-500' : 'bg-slate-300 dark:bg-gray-600'
                }`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-all duration-200 ${
                  customRules.trickValidation ? 'translate-x-6' : 'translate-x-0.5'
                }`}></div>
              </button>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={resetSettings}
            className="bg-gradient-to-r from-slate-500 to-slate-600 text-white rounded-xl py-3 font-semibold active:scale-95 transition-all duration-200"
          >
            {t.reset}
          </button>
          <button
            onClick={saveSettings}
            className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl py-3 font-semibold active:scale-95 transition-all duration-200"
          >
            {t.save}
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border-t border-slate-200/50 dark:border-gray-700/50">
        <div className="grid grid-cols-4 h-16">
          <button
            onClick={() => navigate('/')}
            className="flex flex-col items-center justify-center text-slate-400 dark:text-gray-500 active:text-blue-500 transition-colors"
          >
            <i className="ri-home-5-line text-lg"></i>
            <span className="text-xs mt-1">홈</span>
          </button>
          <button
            onClick={() => navigate('/theme')}
            className="flex flex-col items-center justify-center text-slate-400 dark:text-gray-500 active:text-blue-500 transition-colors"
          >
            <i className="ri-palette-line text-lg"></i>
            <span className="text-xs mt-1">테마</span>
          </button>
          <button className="flex flex-col items-center justify-center text-blue-500">
            <i className="ri-settings-3-fill text-lg"></i>
            <span className="text-xs mt-1 font-medium">설정</span>
          </button>
          <button
            onClick={() => navigate('/guide')}
            className="flex flex-col items-center justify-center text-slate-400 dark:text-gray-500 active:text-blue-500 transition-colors"
          >
            <i className="ri-book-open-line text-lg"></i>
            <span className="text-xs mt-1">가이드</span>
          </button>
        </div>
      </div>
    </div>
  );
}
