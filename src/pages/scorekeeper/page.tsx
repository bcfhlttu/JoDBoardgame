
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { gameStore } from '../../store/gameStore';

interface Player {
  id: number;
  name: string;
  totalScore: number;
  roundScores: number[];
  bids: number[];
  tricks: number[];
  bonuses: number[];
}

export default function Scorekeeper() {
  const navigate = useNavigate();
  const [gameState, setGameState] = useState(gameStore.getState());
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showTurnRules, setShowTurnRules] = useState(false);
  const [gameHistory, setGameHistory] = useState<any[]>([]);
  const [showFireworks, setShowFireworks] = useState(false);

  useEffect(() => {
    const unsubscribe = gameStore.subscribe(() => {
      setGameState(gameStore.getState());
    });
    return unsubscribe;
  }, []);

  const {
    gameStarted,
    playerCount,
    currentRound,
    maxRounds,
    players,
    currentPhase,
    gameComplete,
  } = gameState;

  const startGame = () => {
    gameStore.setGameStarted(true);
    gameStore.setCurrentPhase('bidding');
    setGameHistory([{ ...gameState }]);
  };

  const updatePlayerName = (playerId: number, name: string) => {
    gameStore.updatePlayerName(playerId, name);
  };

  const updateBid = (playerId: number, bid: number) => {
    gameStore.updateBid(playerId, bid);
  };

  const updateTricks = (playerId: number, tricks: number) => {
    gameStore.updateTricks(playerId, tricks);
  };

  const updateBonus = (playerId: number, bonus: number) => {
    gameStore.updateBonus(playerId, bonus);
  };

  const calculateRoundScore = (player: Player, round: number) => {
    const bid = player.bids[round - 1] || 0;
    const tricks = player.tricks[round - 1] || 0;
    const bonus = player.bonuses[round - 1] || 0;

    if (bid === 0) {
      if (tricks === 0) {
        return round * 10 + bonus;
      } else {
        return -(round * 10);
      }
    } else {
      if (bid === tricks) {
        return tricks * 20 + bonus;
      } else {
        return -(Math.abs(bid - tricks) * 10);
      }
    }
  };

  const saveGameState = () => {
    setGameHistory((prev) => [...prev, { ...gameState }]);
  };

  const goBack = () => {
    if (gameHistory.length > 1) {
      const previousState = gameHistory[gameHistory.length - 2];
      gameStore.setState(previousState);
      setGameHistory((prev) => prev.slice(0, -1));
    }
  };

  const nextPhase = () => {
    saveGameState();

    if (currentPhase === 'bidding') {
      gameStore.setCurrentPhase('tricks');
    } else if (currentPhase === 'tricks') {
      gameStore.setCurrentPhase('bonus');
    } else {
      const updatedPlayers = players.map((p) => {
        const roundScore = calculateRoundScore(p, currentRound);
        const newRoundScores = [...p.roundScores];
        newRoundScores[currentRound - 1] = roundScore;
        return {
          ...p,
          roundScores: newRoundScores,
          totalScore: p.totalScore + roundScore,
        };
      });

      gameStore.setPlayers(updatedPlayers);

      if (currentRound >= maxRounds) {
        gameStore.setGameComplete(true);
        setShowFireworks(true);
        setTimeout(() => setShowFireworks(false), 3000);
      } else {
        gameStore.setCurrentRound(currentRound + 1);
        gameStore.setCurrentPhase('bidding');
      }
    }
  };

  const previousPhase = () => {
    if (currentPhase === 'tricks') {
      gameStore.setCurrentPhase('bidding');
    } else if (currentPhase === 'bonus') {
      gameStore.setCurrentPhase('tricks');
    }
  };

  const getLeader = () => {
    if (players.length === 0) {
      return {
        id: 0,
        name: '',
        totalScore: 0,
        roundScores: [],
        bids: [],
        tricks: [],
        bonuses: [],
      };
    }
    return players.reduce((leader, player) =>
      player.totalScore > leader.totalScore ? player : leader
    );
  };

  const getCurrentLeader = () => getLeader().name;

  const getSortedPlayers = () => {
    return [...players].sort((a, b) => b.totalScore - a.totalScore);
  };

  const BonusSelector = ({
    playerId,
    currentBonus,
  }: {
    playerId: number;
    currentBonus: number;
  }) => {
    const decreaseBonus = () => {
      const newBonus = Math.max(currentBonus - 10, -50);
      updateBonus(playerId, newBonus);
    };

    const increaseBonus = () => {
      const newBonus = Math.min(currentBonus + 10, 100);
      updateBonus(playerId, newBonus);
    };

    return (
      <div className="flex items-center justify-between bg-slate-50 rounded-xl p-3">
        <span className="text-sm text-slate-600 font-medium">가산점:</span>
        <div className="flex items-center space-x-3">
          <button
            onClick={decreaseBonus}
            className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center active:scale-95 transition-all duration-200"
          >
            <i className="ri-subtract-line text-sm"></i>
          </button>
          <span className="text-lg font-bold text-slate-800 min-w-[50px] text-center">
            {currentBonus >= 0 ? '+' : ''}
            {currentBonus}
          </span>
          <button
            onClick={increaseBonus}
            className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center active:scale-95 transition-all duration-200"
          >
            <i className="ri-add-line text-sm"></i>
          </button>
        </div>
      </div>
    );
  };

  const BiddingSelector = ({
    playerId,
    currentBid,
  }: {
    playerId: number;
    currentBid: number;
  }) => {
    const [showExtended, setShowExtended] = useState(false);

    const basicBids = [0, 1, 2, 3, 4, 5];
    const extendedBids = [6, 7, 8, 9, 10];

    return (
      <div className="space-y-2">
        <div className="grid grid-cols-6 gap-2">
          {basicBids.map((value) => (
            <button
              key={value}
              onClick={() => updateBid(playerId, value)}
              className={`aspect-square rounded-xl font-semibold transition-all duration-200 active:scale-95 ${
                currentBid === value
                  ? 'bg-blue-500 text-white'
                  : 'bg-slate-100 text-slate-600 active:bg-slate-200 hover:bg-slate-200'
              }`}
            >
              {value}
            </button>
          ))}
        </div>

        <div
          className={`grid grid-cols-5 gap-2 transition-all duration-300 ease-in-out overflow-hidden ${
            showExtended ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          {extendedBids.map((value) => (
            <button
              key={value}
              onClick={() => updateBid(playerId, value)}
              className={`aspect-square rounded-xl font-semibold transition-all duration-200 active:scale-95 ${
                currentBid === value
                  ? 'bg-blue-500 text-white'
                  : 'bg-slate-100 text-slate-600 active:bg-slate-200 hover:slate-200'
              }`}
            >
              {value}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowExtended(!showExtended)}
          className="w-full py-2 text-sm text-blue-500 font-medium transition-all duration-200 hover:text-blue-600 active:scale-95"
        >
          {showExtended ? '접기' : '더 보기 (6-10)'}
          <i
            className={`ri-arrow-${showExtended ? 'up' : 'down'}-s-line ml-1 transition-transform duration-300 ${
              showExtended ? 'rotate-180' : 'rotate-0'
            }`}
          ></i>
        </button>
      </div>
    );
  };

  /* --------------------------------------------------------------
   * UI Rendering
   * -------------------------------------------------------------- */
  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
        {/* Header */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-slate-200/50 dark:border-gray-700/50 sticky top-0 z-10">
          {/* Header */}
          <div className="px-6 py-4">
            <div className="flex items-center">
              <button
                onClick={() => navigate('/')}
                className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-gray-700 flex items-center justify-center mr-3"
              >
                <i className="ri-arrow-left-line text-slate-600 dark:text-gray-3"></i>
              </button>
              <div>
                <h1 className="text-lg font-semibold text-slate-800 dark:text-white">
                  새 게임 생성
                </h1>
                <p className="text-sm text-slate-600 dark:text-gray-300">
                  게임 설정를 완료하세요
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="px-6 py-6 pb-24">
          {/* Player Count */}
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-white/50 dark:border-gray-700/50 shadow-lg">
            <h3 className="font-semibold text-slate-800 dark:text-white mb-4">
              플레이어 수
            </h3>
            <div className="grid grid-cols-4 gap-2">
              {[2, 3, 4, 5, 6, 7, 8].map((count) => (
                <button
                  key={count}
                  onClick={() => gameStore.setPlayerCount(count)}
                  className={`aspect-square rounded-xl font-semibold transition-all duration-200 ${
                    playerCount === count
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-100 dark:bg-gray-700 text-slate-600 dark:text-gray-300 active:bg-slate-200 dark:active:bg-gray-600'
                  }`}
                >
                  {count}
                </button>
              ))}
            </div>
          </div>

          {/* Rounds */}
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-white/50 dark:border-gray-700/50 shadow-lg">
            <h3 className="font-semibold text-slate-800 dark:text-white mb-4">
              라운드 수
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {[7, 10, 13].map((rounds) => (
                <button
                  key={rounds}
                  onClick={() => gameStore.setMaxRounds(rounds)}
                  className={`py-3 rounded-xl font-semibold transition-all duration-200 ${
                    maxRounds === rounds
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-100 dark:bg-gray-700 text-slate-600 dark:text-gray-300 active:bg-slate-200 dark:active:bg-gray-600'
                  }`}
                >
                  {rounds}
                </button>
              ))}
            </div>
          </div>

          {/* Player Names */}
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-white/50 dark:border-gray-700/50 shadow-lg">
            <h3 className="font-semibold text-slate-800 dark:text-white mb-4">
              플레이어 이름
            </h3>
            <div className="space-y-3">
              {Array.from({ length: playerCount }, (_, index) => {
                const player = players.find((p) => p.id === index + 1);
                return (
                  <input
                    key={index + 1}
                    type="text"
                    value={player?.name || ''}
                    onChange={(e) =>
                      updatePlayerName(index + 1, e.target.value)
                    }
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-gray-700 border border-slate-200 dark:border-gray-600 rounded-xl text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder={`플레이어 ${index + 1}`}
                  />
                );
              })}
            </div>
          </div>

          <button
            onClick={startGame}
            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl py-4 font-semibold text-lg active:scale-95 transition-all duration-200"
          >
            게임 시작
          </button>
        </div>
      </div>
    );
  }

  if (gameComplete) {
    const sortedPlayers = getSortedPlayers();

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 relative">
        {/* Fireworks */}
        {showFireworks && (
          <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
            {/* Multiple small fireworks scattered across screen */}
            {[...Array(15)].map((_, i) => (
              <div
                key={i}
                className={`absolute text-2xl animate-bounce`}
                style={{
                  left: `${Math.random() * 90 + 5}%`,
                  top: `${Math.random() * 80 + 10}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${0.8 + Math.random() * 0.4}s`,
                }}
              >
                {['🎆', '✨', '⭐', '💫', '🌟', '🎇'][Math.floor(Math.random() * 6)]}
              </div>
            ))}
          </div>
        )}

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
                <h1 className="text-lg font-semibold text-slate-800 dark:text-white">
                  게임 완료
                </h1>
                <p className="text-sm text-slate-600 dark:text-gray-300">
                  최종 결과
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="px-6 py-6 pb-24">
          {/* Winner */}
          {sortedPlayers.length > 0 && (
            <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl p-6 mb-6 text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-3 flex items-center justify-center">
                <span className="text-white text-3xl">🏴‍☠️</span>
              </div>
              <h2 className="text-xl font-semibold text-white mb-1">승자!</h2>
              <p className="text-lg font-semibold text-white">
                {sortedPlayers[0].name}
              </p>
              <p className="text-white/80">{sortedPlayers[0].totalScore}점</p>
            </div>
          )}

          {/* Final Rankings */}
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-white/50 dark:border-gray-700/50 shadow-lg">
            <h3 className="font-semibold text-slate-800 dark:text-white mb-4">
              최종 순위
            </h3>
            <div className="space-y-3">
              {sortedPlayers.map((player, index) => (
                <div
                  key={player.id}
                  className="flex items-center justify-between p-3 bg-slate-50 dark:bg-gray-700 rounded-xl"
                >
                  <div className="flex items-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold mr-3 ${
                        index === 0
                          ? 'bg-yellow-500 text-white'
                          : index === 1
                          ? 'bg-slate-400 text-white'
                          : index === 2
                          ? 'bg-orange-500 text-white'
                          : 'bg-slate-200 dark:bg-gray-600 text-slate-600 dark:text-gray-300'
                      }`}
                    >
                      {index + 1}
                    </div>
                    <span className="font-medium text-slate-800 dark:text-white">
                      {player.name}
                    </span>
                  </div>
                  <span className="font-semibold text-slate-800 dark:text-white">
                    {player.totalScore}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => gameStore.resetGame()}
              className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl py-3 font-semibold active:scale-95 transition-all duration-200"
            >
              새 게임
            </button>
            <button
              onClick={() => navigate('/')}
              className="bg-gradient-to-r from-slate-500 to-slate-600 text-white rounded-xl py-3 font-semibold active:scale-95 transition-all duration-200"
            >
              홈
            </button>
          </div>
        </div>

        {/* Turn Rules Modal */}
        {showTurnRules && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-full max-w-md max-h-[80vh] overflow-y-auto">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center mr-3">
                  <i className="ri-information-line text-white"></i>
                </div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
                  다음 턴은 누가?
                </h3>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <h4 className="font-semibold text-slate-800 dark:text-white mb-2">
                    선턴 규칙
                  </h4>
                  <div className="space-y-2">
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <p className="text-sm text-slate-600 dark:text-gray-300">
                        선턴 플레이어부터 시계방향으로 진행
                      </p>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <p className="text-sm text-slate-600 dark:text-gray-300">
                        라운드가 종료된 경우: 승리한 플레이어가 다음 턴을 시작합니다
                      </p>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <p className="text-sm text-slate-600 dark:text-gray-300">
                        크라켄의 경우: 크라켄이 없었다면 승리했을 플레이어가 다음 턴을 시작합니다
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowTurnRules(false)}
                className="mt-4 w-full bg-blue-500 text-white rounded-xl py-2 font-medium"
              >
                닫기
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  /* ----- Main Game UI (game started, not complete) ----- */
  const leader = getLeader();
  const currentLeader = leader.name ? leader : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-slate-200/50 dark:border-gray-700/50 sticky top-0 z-10">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <button
                onClick={() => navigate('/')}
                className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-gray-700 flex items-center justify-center mr-3"
              >
                <i className="ri-arrow-left-line text-slate-600 dark:text-gray-300"></i>
              </button>
              <div>
                <h1 className="text-lg font-semibold text-slate-800 dark:text-white">
                  라운드 {currentRound}/{maxRounds}
                </h1>
                <p className="text-sm text-slate-600 dark:text-gray-300">
                  {currentPhase === 'bidding'
                    ? '비딩'
                    : currentPhase === 'tricks'
                    ? '트릭'
                    : '가산점'}{' '}
                  단계
                </p>
              </div>
            </div>
            <div className="flex items-center">
              <button
                onClick={() => setShowTurnRules(true)}
                className="w-10 h-10 bg-blue-500 text-white rounded-xl flex items-center justify-center active:scale-95 transition-all duration-200"
              >
                <i className="ri-information-line text-lg"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Current Leader */}
      <div className="px-6 mb-4 mt-4">
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-4 border border-white/50 dark:border-gray-700/50 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-xl flex items-center justify-center mr-3">
                <i className="ri-trophy-line text-white text-lg"></i>
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-gray-300">리더!</p>
                <p className="font-semibold text-slate-800 dark:text-white">
                  {currentLeader ? `${currentLeader.name} (${currentLeader.totalScore}점)` : '리더 없음'}
                </p>
              </div>
            </div>
            {currentLeader && (
              <div className="text-2xl">👑</div>
            )}
          </div>
        </div>
      </div>

      {/* Player Grid */}
      <div className="px-6 space-y-4 mb-6">
        {players.map((player) => (
          <div
            key={player.id}
            className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-4 border-white/50 dark:border-gray-700/50 shadow-lg"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                  {player.id}
                </div>
                <span className="ml-3 font-medium text-slate-800 dark:text-white">
                  {player.name}
                </span>
              </div>
              <span className="text-sm text-slate-600 dark:text-gray-400">
                총점: {player.totalScore}
              </span>
            </div>

            {currentPhase === 'bonus' ? (
              <BonusSelector
                playerId={player.id}
                currentBonus={player.bonuses[currentRound - 1] || 0}
              />
            ) : currentPhase === 'bidding' ? (
              <BiddingSelector
                playerId={player.id}
                currentBid={player.bids[currentRound - 1] || 0}
              />
            ) : (
              <div className="grid grid-cols-6 gap-2">
                {[0, 1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    onClick={() => updateTricks(player.id, value)}
                    className={`aspect-square rounded-xl font-semibold transition-all duration-200 active:scale-95 ${
                      player.tricks[currentRound - 1] === value
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-100 dark:bg-gray-700 text-slate-600 active:bg-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    {value}
                  </button>
                ))}
              </div>
            )}

            <div className="flex justify-between mt-3 text-xs text-slate-600 dark:text-gray-400">
              <span>비딩: {player.bids[currentRound - 1] ?? '-'}</span>
              <span>트릭: {player.tricks[currentRound - 1] ?? '-'}</span>
              <span>가산점: {player.bonuses[currentRound - 1] ?? '0'}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="px-6 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          {gameHistory.length > 1 && (
            <button
              onClick={goBack}
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-xl py-3 font-semibold active:scale-91 transition-all duration-200"
            >
              뒤로
            </button>
          )}
          <button
            onClick={nextPhase}
            className={`bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl py-3 font-semibold active:scale-95 transition-all duration-200 ${
              gameHistory.length <= 1 ? 'col-span-2' : ''
            }`}
          >
            {currentPhase === 'bidding'
              ? '트릭으로 계속'
              : currentPhase === 'tricks'
              ? '가산점으로 계속'
              : currentRound >= maxRounds
              ? '게임 완료'
              : '다음 라운드'}
          </button>
        </div>

        <button
          onClick={() => setShowResetConfirm(true)}
          className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl py-3 font-semibold active:scale-95 transition-all duration-200"
        >
          게임 초기화
        </button>

        {/* Reset Confirmation Modal */}
        {showResetConfirm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-full max-w-md">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center mr-3">
                  <i className="ri-alert-line text-white"></i>
                </div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
                  게임 초기화
                </h3>
              </div>
              <p className="text-slate-600 dark:text-gray-300 mb-6">
                정말로 게임을 초기화하시겠습니까? 모든 진행 상황이 삭제됩니다.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="bg-slate-200 dark:bg-gray-600 text-slate-800 dark:text-white rounded-xl py-2 font-medium"
                >
                  취소
                </button>
                <button
                  onClick={() => {
                    gameStore.resetGame();
                    setShowResetConfirm(false);
                  }}
                  className="bg-red-500 text-white rounded-xl py-2 font-medium"
                >
                  초기화
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Turn Rules Modal (same as in complete view) */}
      {showTurnRules && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-full max-w-md max-h-[80vh] overflow-y-auto">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center mr-3">
                <i className="ri-information-line text-white"></i>
              </div>
              <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
                다음 턴은 누가?
              </h3>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <h4 className="font-semibold text-slate-800 dark:text-white mb-2">
                  선턴 규칙
                </h4>
                <div className="space-y-2">
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <p className="text-sm text-slate-600 dark:text-gray-300">
                      선턴 플레이어부터 시계방향으로 진행
                    </p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <p className="text-sm text-slate-600 dark:text-gray-300">
                      라운드가 종료된 경우: 승리한 플레이어가 다음 턴을 시작합니다
                    </p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <p className="text-sm text-slate-600 dark:text-gray-300">
                      크라켄의 경우: 크라켄이 없었다면 승리했을 플레이어가 다음 턴을 시작합니다
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowTurnRules(false)}
              className="mt-4 w-full bg-blue-500 text-white rounded-xl py-2 font-medium"
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
