
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { languageStore } from '../../store/languageStore';

const translations = {
  ko: {
    title: '테마 선택',
    subtitle: '앱 색상 테마 변경',
    themeSelection: '테마 선택',
    oceanBlue: '오션 블루',
    forestGreen: '숲 그린',
    pirateRed: '파이럿 레드',
    seaTeal: '씨 틸',
    darkMode: '다크 모드',
    selected: '선택됨',
    apply: '적용하기'
  },
  en: {
    title: 'Theme Selection',
    subtitle: 'Change app color theme',
    themeSelection: 'Theme Selection',
    oceanBlue: 'Ocean Blue',
    forestGreen: 'Forest Green',
    pirateRed: 'Pirate Red',
    seaTeal: 'Sea Teal',
    darkMode: 'Dark Mode',
    selected: 'Selected',
    apply: 'Apply'
  },
  ja: {
    title: 'テーマ選択',
    subtitle: 'アプリカラーテーマ変更',
    themeSelection: 'テーマ選択',
    oceanBlue: 'オーシャンブルー',
    forestGreen: 'フォレストグリーン',
    pirateRed: 'パイレットレッド',
    seaTeal: 'シーティール',
    darkMode: 'ダークモード',
    selected: '選択済み',
    apply: '適用'
  },
  zh: {
    title: '主题选择',
    subtitle: '更改应用颜色主题',
    themeSelection: '主题选择',
    oceanBlue: '海洋蓝',
    forestGreen: '森林绿',
    pirateRed: '海盗红',
    seaTeal: '海蓝绿',
    darkMode: '深色模式',
    selected: '已选择',
    apply: '应用'
  }
};

export default function Theme() {
  const navigate = useNavigate();
  const [selectedTheme, setSelectedTheme] = useState('blue');
  const [languageState, setLanguageState] = useState(languageStore.getState());

  const t = translations[languageState.currentLanguage];

  useEffect(() => {
    const unsubscribe = languageStore.subscribe(() => {
      setLanguageState(languageStore.getState());
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('selectedTheme') || 'blue';
    setSelectedTheme(savedTheme);
    applyTheme(savedTheme);
  }, []);

  const themes = [
    { 
      id: 'blue', 
      name: t.oceanBlue, 
      color: 'bg-blue-500',
      gradient: 'from-blue-500 to-blue-600',
      primary: '#3b82f6',
      primaryDark: '#2563eb'
    },
    { 
      id: 'green', 
      name: t.forestGreen, 
      color: 'bg-green-500',
      gradient: 'from-green-500 to-green-600',
      primary: '#10b981',
      primaryDark: '#059669'
    },
    { 
      id: 'dark', 
      name: t.darkMode, 
      color: 'bg-gray-800',
      gradient: 'from-gray-800 to-gray-900',
      primary: '#374151',
      primaryDark: '#1f2937'
    }
  ];

  const applyTheme = (themeId: string) => {
    const theme = themes.find(t => t.id === themeId);
    if (theme) {
      const root = document.documentElement;
      root.style.setProperty('--primary-color', theme.primary);
      root.style.setProperty('--primary-dark', theme.primaryDark);
      localStorage.setItem('selectedTheme', themeId);
      setSelectedTheme(themeId);
      
      // Apply dark mode
      if (themeId === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      
      // Force a re-render by updating a class on the body
      document.body.className = `theme-${themeId}`;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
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
        {/* Theme Selection */}
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-white/50 dark:border-gray-700/50 shadow-lg">
          <h3 className="font-semibold text-slate-800 dark:text-white mb-4 flex items-center">
            <i className="ri-palette-line text-primary mr-2"></i>
            {t.themeSelection}
          </h3>
          
          <div className="space-y-4">
            {themes.map((theme) => (
              <div
                key={theme.id}
                onClick={() => applyTheme(theme.id)}
                className={`p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                  selectedTheme === theme.id 
                    ? 'border-primary bg-primary/10' 
                    : 'border-slate-200 dark:border-gray-600 bg-white dark:bg-gray-700 hover:border-slate-300 dark:hover:border-gray-500'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`w-12 h-12 ${theme.color} rounded-xl mr-4`}></div>
                    <div>
                      <h4 className="font-semibold text-slate-800 dark:text-white">{theme.name}</h4>
                    </div>
                  </div>
                  <div className="flex items-center">
                    {selectedTheme === theme.id && (
                      <i className="ri-check-circle-fill text-primary text-xl mr-2"></i>
                    )}
                    <div
                      className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                        selectedTheme === theme.id
                          ? 'bg-gradient-primary text-white'
                          : 'bg-slate-100 dark:bg-gray-600 text-slate-600 dark:text-gray-300'
                      }`}
                    >
                      {selectedTheme === theme.id ? t.selected : t.apply}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border-t border-slate-200/50 dark:border-gray-700/50">
        <div className="grid grid-cols-4 h-16">
          <button
            onClick={() => navigate('/')}
            className="flex flex-col items-center justify-center text-slate-400 dark:text-gray-400 active:text-primary transition-colors"
          >
            <i className="ri-home-5-line text-lg"></i>
            <span className="text-xs mt-1">홈</span>
          </button>
          <button className="flex flex-col items-center justify-center text-primary">
            <i className="ri-palette-fill text-lg"></i>
            <span className="text-xs mt-1 font-medium">테마</span>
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
