interface LanguageState {
  currentLanguage: 'ko' | 'en' | 'ja' | 'zh';
}

class LanguageStore {
  private state: LanguageState = {
    currentLanguage: 'ko'
  };

  private listeners: (() => void)[] = [];

  subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(listener => listener());
  }

  getState() {
    return { ...this.state };
  }

  setLanguage(language: 'ko' | 'en' | 'ja' | 'zh') {
    this.state.currentLanguage = language;
    this.notify();
  }
}

export const languageStore = new LanguageStore();
export type { LanguageState };