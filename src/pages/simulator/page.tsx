
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { languageStore } from '../../store/languageStore';

const translations = {
  ko: {
    title: '트릭 시뮬레이터',
    subtitle: '특수 카드로 카드 시나리오 시뮬레이션',
    playerCount: '플레이어 수',
    selectCards: '카드 선택',
    simulate: '시뮬레이션 실행',
    result: '결과',
    winner: '승자',
    reset: '초기화',
    leadPlayer: '선 플레이어',
    cards: {
      skulking: '스컬킹',
      pirate: '해적',
      mermaid: '인어',
      escape: '탈출',
      tigress: '티그리스',
      loot: '약탈품',
      kraken: '크라켄',
      whiteWhale: '흰고래'
    },
    suits: {
      green: '초록',
      purple: '보라',
      yellow: '노랑',
      black: '검정'
    }
  },
  en: {
    title: 'Trick Simulator',
    subtitle: 'Simulate card scenarios with special cards',
    playerCount: 'Player Count',
    selectCards: 'Select Cards',
    simulate: 'Run Simulation',
    result: 'Result',
    winner: 'Winner',
    reset: 'Reset',
    leadPlayer: 'Lead Player',
    cards: {
      skulking: 'Skull King',
      pirate: 'Pirate',
      mermaid: 'Mermaid',
      escape: 'Escape',
      tigress: 'Tigress',
      loot: 'Loot',
      kraken: 'Kraken',
      whiteWhale: 'White Whale'
    },
    suits: {
      green: 'Green',
      purple: 'Purple',
      yellow: 'Yellow',
      black: 'Black'
    }
  },
  ja: {
    title: 'トリックシミュレーター',
    subtitle: '特殊カードでカードシナリオをシミュレーション',
    playerCount: 'プレイヤー数',
    selectCards: 'カード選択',
    simulate: 'シミュレーション実行',
    result: '結果',
    winner: '勝者',
    reset: 'リセット',
    leadPlayer: 'リードプレイヤー',
    cards: {
      skulking: 'スカルキング',
      pirate: '海賊',
      mermaid: '人魚',
      escape: 'エスケープ',
      tigress: 'ティグリス',
      loot: '略奪品',
      kraken: 'クラーケン',
      whiteWhale: '白鯨'
    },
    suits: {
      green: '緑',
      purple: '紫',
      yellow: '黄',
      black: '黒'
    }
  },
  zh: {
    title: '技巧模拟器',
    subtitle: '使用特殊卡牌模拟卡牌场景',
    playerCount: '玩家数量',
    selectCards: '选择卡牌',
    simulate: '运行模拟',
    result: '结果',
    winner: '获胜者',
    reset: '重置',
    leadPlayer: '领先玩家',
    cards: {
      skulking: '骷髅王',
      pirate: '海盗',
      mermaid: '美人鱼',
      escape: '逃脱',
      tigress: '虎女',
      loot: '战利品',
      kraken: '海妖',
      whiteWhale: '白鲸'
    },
    suits: {
      green: '绿色',
      purple: '紫色',
      yellow: '黄色',
      black: '黑色'
    }
  }
};

interface Card {
  type: 'number' | 'special';
  suit?: string;
  value?: number;
  special?: string;
  tigressChoice?: 'pirate' | 'escape';
}

interface Player {
  id: number;
  name: string;
  card: Card | null;
  position: { x: number; y: number };
  playOrder: number;
}

export default function Simulator() {
  const navigate = useNavigate();
  const [playerCount, setPlayerCount] = useState(4);
  const [players, setPlayers] = useState<Player[]>([]);
  const [selectedPlayer, setSelectedPlayer] = useState<number | null>(null);
  const [leadPlayer, setLeadPlayer] = useState(1);
  const [winner, setWinner] = useState<Player | null>(null);
  const [languageState, setLanguageState] = useState(languageStore.getState());
  const [tigressChoice, setTigressChoice] = useState<'pirate' | 'escape'>('pirate');

  const t = translations[languageState.currentLanguage];

  useEffect(() => {
    const unsubscribe = languageStore.subscribe(() => {
      setLanguageState(languageStore.getState());
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    initializePlayers();
  }, [playerCount]);

  const initializePlayers = () => {
    const newPlayers: Player[] = [];
    const centerX = 140; // 왼쪽으로 이동 (150 -> 140)
    const centerY = 160; // 아래로 이동 (150 -> 160)
    const radius = 75; // 간격을 더 넓힘 (65 -> 75)

    for (let i = 0; i < playerCount; i++) {
      const angle = (i * 2 * Math.PI) / playerCount - Math.PI / 2;
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);

      newPlayers.push({
        id: i + 1,
        name: `P${i + 1}`,
        card: null,
        position: { x, y },
        playOrder: 0
      });
    }

    setPlayers(newPlayers);
    setSelectedPlayer(null);
    setWinner(null);
  };

  const specialCards = [
    { id: 'skulking', name: t.cards.skulking, icon: '💀', color: 'bg-gray-800' },
    { id: 'pirate', name: t.cards.pirate, icon: '🏴‍☠️', color: 'bg-red-600' },
    { id: 'mermaid', name: t.cards.mermaid, icon: '🧜‍♀️', color: 'bg-blue-500' },
    { id: 'escape', name: t.cards.escape, icon: '🏃‍♂️', color: 'bg-yellow-500' },
    { id: 'tigress', name: t.cards.tigress, icon: '🐅', color: 'bg-orange-600' },
    { id: 'loot', name: t.cards.loot, icon: '💰', color: 'bg-amber-600' },
    { id: 'kraken', name: t.cards.kraken, icon: '🐙', color: 'bg-purple-600' },
    { id: 'whiteWhale', name: t.cards.whiteWhale, icon: '🐋', color: 'bg-cyan-500' }
  ];

  const suits = [
    { id: 'green', name: t.suits.green, color: 'bg-green-500', icon: '🦜' },
    { id: 'purple', name: t.suits.purple, color: 'bg-purple-500', icon: '🗺️' },
    { id: 'yellow', name: t.suits.yellow, color: 'bg-yellow-500', icon: '📦' },
    { id: 'black', name: t.suits.black, color: 'bg-gray-800', icon: '🏴‍☠️' }
  ];

  const assignCard = (card: Card) => {
    if (selectedPlayer === null) return;

    const updatedCard = card.special === 'tigress' 
      ? { ...card, tigressChoice } 
      : card;

    setPlayers(prev => prev.map(p => 
      p.id === selectedPlayer ? { ...p, card: updatedCard } : p
    ));
    setSelectedPlayer(null);
  };

  const calculateWinner = () => {
    const playersWithCards = players.filter(p => p.card !== null);
    if (playersWithCards.length === 0) return;

    const orderedPlayers = playersWithCards.map((player, index) => {
      const orderFromLead = (player.id - leadPlayer + playerCount) % playerCount;
      return { ...player, playOrder: orderFromLead };
    }).sort((a, b) => a.playOrder - b.playOrder);

    const krakenPlayer = orderedPlayers.find(p => p.card?.special === 'kraken');
    const whiteWhalePlayer = orderedPlayers.find(p => p.card?.special === 'whiteWhale');
    
    if (krakenPlayer && whiteWhalePlayer) {
      const krakenOrder = krakenPlayer.playOrder;
      const whiteWhaleOrder = whiteWhalePlayer.playOrder;
      
      if (whiteWhaleOrder > krakenOrder) {
        return calculateWhiteWhaleEffect(orderedPlayers);
      } else {
        return calculateKrakenEffect(orderedPlayers);
      }
    }

    if (krakenPlayer) {
      return calculateKrakenEffect(orderedPlayers);
    }

    if (whiteWhalePlayer) {
      return calculateWhiteWhaleEffect(orderedPlayers);
    }

    return calculateNormalTrick(orderedPlayers);
  };

  const calculateKrakenEffect = (orderedPlayers: Player[]) => {
    const krakenPlayer = orderedPlayers.find(p => p.card?.special === 'kraken');
    setWinner(krakenPlayer || null);
    return krakenPlayer;
  };

  const calculateWhiteWhaleEffect = (orderedPlayers: Player[]) => {
    const transformedPlayers = orderedPlayers.map(p => {
      if (p.card?.type === 'special' && p.card.special !== 'whiteWhale') {
        return { ...p, card: { ...p.card, special: 'escape' } };
      }
      return p;
    });

    const numberCards = transformedPlayers.filter(p => p.card?.type === 'number');
    const escapeCards = transformedPlayers.filter(p => p.card?.special === 'escape');

    if (numberCards.length > 0 && escapeCards.length === transformedPlayers.length - numberCards.length) {
      const numberGroups = numberCards.reduce((acc, p) => {
        const value = p.card!.value!;
        if (!acc[value]) acc[value] = [];
        acc[value].push(p);
        return acc;
      }, {} as Record<number, Player[]>);

      for (const [value, playersWithSameNumber] of Object.entries(numberGroups)) {
        if (playersWithSameNumber.length >= 2) {
          const winner = playersWithSameNumber.sort((a, b) => a.playOrder - b.playOrder)[0];
          setWinner(winner);
          return winner;
        }
      }

      const highestNumber = Math.max(...numberCards.map(p => p.card!.value!));
      const winner = numberCards.find(p => p.card!.value === highestNumber)!;
      setWinner(winner);
      return winner;
    }

    const whiteWhalePlayer = orderedPlayers.find(p => p.card?.special === 'whiteWhale');
    setWinner(whiteWhalePlayer || null);
    return whiteWhalePlayer;
  };

  const calculateNormalTrick = (orderedPlayers: Player[]) => {
    const leadCard = orderedPlayers[0].card!;
    let leadSuit: string | null = null;

    if (leadCard.type === 'number') {
      leadSuit = leadCard.suit!;
    } else if (leadCard.special === 'escape' || 
               (leadCard.special === 'tigress' && leadCard.tigressChoice === 'escape') ||
               leadCard.special === 'loot') {
      for (let i = 1; i < orderedPlayers.length; i++) {
        const nextCard = orderedPlayers[i].card!;
        if (nextCard.type === 'number') {
          leadSuit = nextCard.suit!;
          break;
        } else if (nextCard.special !== 'escape' && 
                   !(nextCard.special === 'tigress' && nextCard.tigressChoice === 'escape') &&
                   nextCard.special !== 'loot') {
          leadSuit = null;
          break;
        }
      }
    } else {
      leadSuit = null;
    }

    let winner = orderedPlayers[0];

    const specialPriorities = {
      skulking: 6,
      pirate: 5,
      mermaid: 4,
      escape: 0,
      loot: 0
    };

    for (const player of orderedPlayers) {
      const card = player.card!;
      const winnerCard = winner.card!;

      let effectiveCard = card;
      let effectiveWinnerCard = winnerCard;

      if (card.special === 'tigress') {
        effectiveCard = { ...card, special: card.tigressChoice! };
      }
      if (winnerCard.special === 'tigress') {
        effectiveWinnerCard = { ...winnerCard, special: winnerCard.tigressChoice! };
      }

      if (effectiveCard.type === 'special' && effectiveWinnerCard.type === 'special') {
        const cardPriority = specialPriorities[effectiveCard.special as keyof typeof specialPriorities] || 0;
        const winnerPriority = specialPriorities[effectiveWinnerCard.special as keyof typeof specialPriorities] || 0;

        if (cardPriority > winnerPriority) {
          winner = player;
        } else if (cardPriority === winnerPriority) {
          if (player.playOrder < winner.playOrder) {
            winner = player;
          }
        }

        const hasAllThree = orderedPlayers.some(p => {
          const eff = p.card!.special === 'tigress' ? p.card!.tigressChoice : p.card!.special;
          return eff === 'mermaid';
        }) && orderedPlayers.some(p => {
          const eff = p.card!.special === 'tigress' ? p.card!.tigressChoice : p.card!.special;
          return eff === 'skulking';
        }) && orderedPlayers.some(p => {
          const eff = p.card!.special === 'tigress' ? p.card!.tigressChoice : p.card!.special;
          return eff === 'pirate';
        });

        if (hasAllThree && effectiveCard.special === 'mermaid') {
          winner = player;
        }
      } else if (effectiveCard.type === 'special' && effectiveWinnerCard.type !== 'special') {
        if (effectiveCard.special !== 'escape' && effectiveCard.special !== 'loot') {
          winner = player;
        }
      } else if (effectiveCard.type !== 'special' && effectiveWinnerCard.type === 'special') {
        if (effectiveWinnerCard.special === 'escape' || effectiveWinnerCard.special === 'loot') {
          winner = player;
        }
      } else {
        const cardSuit = effectiveCard.suit!;
        const winnerSuit = effectiveWinnerCard.suit!;
        const cardValue = effectiveCard.value!;
        const winnerValue = effectiveWinnerCard.value!;

        if (cardSuit === 'black' && winnerSuit !== 'black') {
          winner = player;
        } else if (cardSuit === 'black' && winnerSuit === 'black') {
          if (cardValue > winnerValue) {
            winner = player;
          }
        } else if (cardSuit !== 'black' && winnerSuit === 'black') {
          // 현재 승자가 검정색이면 유지
        } else {
          if (leadSuit) {
            if (cardSuit === leadSuit && winnerSuit !== leadSuit) {
              winner = player;
            } else if (cardSuit === leadSuit && winnerSuit === leadSuit) {
              if (cardValue > winnerValue) {
                winner = player;
              }
            }
          } else {
            if (cardValue > winnerValue) {
              winner = player;
            }
          }
        }
      }
    }

    const allEscape = orderedPlayers.every(p => {
      const card = p.card!;
      return card.special === 'escape' || 
             card.special === 'loot' ||
             (card.special === 'tigress' && card.tigressChoice === 'escape');
    });

    if (allEscape) {
      winner = orderedPlayers[0];
    }

    setWinner(winner);
    return winner;
  };

  const resetSimulation = () => {
    setPlayers(prev => prev.map(p => ({ ...p, card: null, playOrder: 0 })));
    setWinner(null);
    setSelectedPlayer(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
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
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-white/50 dark:border-gray-700/50 shadow-lg">
          <h3 className="font-semibold text-slate-800 dark:text-white mb-4">{t.playerCount}</h3>
          <div className="grid grid-cols-4 gap-2">
            {[3, 4, 5, 6, 7, 8].map(count => (
              <button
                key={count}
                onClick={() => setPlayerCount(count)}
                className={`aspect-square rounded-xl font-semibold transition-all duration-200 ${
                  playerCount === count
                    ? 'bg-purple-500 text-white'
                    : 'bg-slate-100 dark:bg-gray-700 text-slate-600 dark:text-gray-300 active:bg-slate-200 dark:active:bg-gray-600'
                }`}
              >
                {count}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-white/50 dark:border-gray-700/50 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800 dark:text-white">{t.selectCards}</h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-slate-600 dark:text-gray-300">{t.leadPlayer}:</span>
              <select
                value={leadPlayer}
                onChange={(e) => setLeadPlayer(parseInt(e.target.value))}
                className="px-3 py-1 bg-slate-100 dark:bg-gray-700 border dark:border-gray-600 rounded-lg text-sm font-medium text-slate-800 dark:text-white"
              >
                {players.map(p => (
                  <option key={p.id} value={p.id}>P{p.id}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="relative w-full h-80 bg-green-100 dark:bg-green-900 rounded-xl overflow-hidden">
            <div className="absolute inset-6 bg-green-200 dark:bg-green-800 rounded-full border-4 border-green-300 dark:border-green-700"></div>
            
            {players.map(player => (
              <div
                key={player.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${player.position.x}px`, top: `${player.position.y}px` }}
              >
                <button
                  onClick={() => setSelectedPlayer(player.id)}
                  className={`w-14 h-14 rounded-full border-3 transition-all duration-200 ${
                    selectedPlayer === player.id
                      ? 'border-purple-500 bg-purple-100 dark:bg-purple-899'
                      : player.card
                      ? 'border-green-500 bg-white dark:bg-gray-800'
                      : 'border-slate-300 dark:border-gray-600 bg-slate-100 dark:bg-gray-700'
                  } ${leadPlayer === player.id ? 'ring-2 ring-yellow-400' : ''}`}
                >
                  {player.card ? (
                    <div className="text-center">
                      {player.card.type === 'special' ? (
                        <div className="text-lg">
                          {specialCards.find(c => c.id === player.card?.special)?.icon}
                          {player.card.special === 'tigress' && (
                            <div className="text-xs text-slate-600 dark:text-gray-300">
                              {player.card.tigressChoice === 'pirate' ? '해적' : '탈출'}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div>
                          <div className="text-xs dark:text-white">{player.card.value}</div>
                          <div className="text-xs">
                            {suits.find(s => s.id === player.card?.suit)?.icon}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <span className="text-xs font-semibold text-slate-600 dark:text-gray-300">{player.name}</span>
                  )}
                </button>
                {winner?.id === player.id && (
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                    <i className="ri-trophy-line text-white text-xs"></i>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {selectedPlayer && (
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-white/50 dark:border-gray-700/50 shadow-lg">
            <h3 className="font-semibold text-slate-800 dark:text-white mb-4">
              P{selectedPlayer} 카드 선택
            </h3>
            
            <div className="mb-4">
              <h4 className="text-sm font-medium text-slate-600 dark:text-gray-300 mb-2">특수 카드</h4>
              
              <div className="mb-3 p-3 bg-slate-50 dark:bg-gray-700 rounded-xl">
                <h5 className="text-xs font-medium text-slate-600 dark:text-gray-300 mb-2">티그리스 선택</h5>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setTigressChoice('pirate')}
                    className={`p-2 rounded-lg text-xs font-medium transition-all ${
                      tigressChoice === 'pirate'
                        ? 'bg-red-500 text-white'
                        : 'bg-slate-200 dark:bg-gray-600 text-slate-700 dark:text-gray-300'
                    }`}
                  >
                    해적
                  </button>
                  <button
                    onClick={() => setTigressChoice('escape')}
                    className={`p-2 rounded-lg text-xs font-medium transition-all ${
                      tigressChoice === 'escape'
                        ? 'bg-yellow-500 text-white'
                        : 'bg-slate-200 dark:bg-gray-600 text-slate-700 dark:text-gray-300'
                    }`}
                  >
                    탈출
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                {specialCards.map(card => (
                  <button
                    key={card.id}
                    onClick={() => assignCard({ type: 'special', special: card.id })}
                    className={`p-3 rounded-xl ${card.color} text-white font-medium transition-all duration-200 active:scale-95 flex items-center`}
                  >
                    <span className="text-lg mr-2">{card.icon}</span>
                    <span className="text-xs">{card.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-slate-600 dark:text-gray-300 mb-2">숫자 카드</h4>
              <div className="space-y-3">
                {suits.map(suit => (
                  <div key={suit.id}>
                    <h5 className="text-xs font-medium text-slate-500 dark:text-gray-400 mb-2 flex items-center">
                      <span className="mr-1">{suit.icon}</span>
                      {suit.name}
                    </h5>
                    <div className="grid grid-cols-7 gap-1">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(value => (
                        <button
                          key={`${suit.id}-${value}`}
                          onClick={() => assignCard({ type: 'number', suit: suit.id, value })}
                          className={`aspect-square rounded-lg ${suit.color} text-white text-xs font-semibold transition-all duration-200 active:scale-95`}
                        >
                          {value}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={resetSimulation}
            className="bg-gradient-to-r from-slate-500 to-slate-600 text-white rounded-xl py-3 font-semibold active:scale-95 transition-all duration-200"
          >
            {t.reset}
          </button>
          <button
            onClick={calculateWinner}
            className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl py-3 font-semibold active:scale-95 transition-all duration-200"
          >
            {t.simulate}
          </button>
        </div>

        {winner && (
          <div className="bg-gradient-to-r from-yellow-400 to-yellow-5 0 rounded-2xl p-6 text-center">
            <div className="text-white">
              <i className="ri-trophy-line text-3xl mb-2"></i>
              <h3 className="text-xl font-bold mb-1">{t.winner}</h3>
              <p className="text-lg font-semibold">{winner.name}</p>
            </div>
          </div>
        )}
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
          <button
            onClick={() => navigate('/settings')}
            className="flex flex-col items-center justify-center text-slate-400 dark:text-gray-500 active:text-blue-500 transition-colors"
          >
            <i className="ri-settings-3-line text-lg"></i>
            <span className="text-xs mt-1">설정</span>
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
