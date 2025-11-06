
interface Player {
  id: number;
  name: string;
  totalScore: number;
  roundScores: number[];
  bids: number[];
  tricks: number[];
  bonuses: number[];
}

interface GameState {
  gameStarted: boolean;
  playerCount: number;
  currentRound: number;
  maxRounds: number;
  players: Player[];
  currentPhase: 'bidding' | 'tricks' | 'bonus';
  gameComplete: boolean;
  playerNames: string[];
}

class GameStore {
  private state: GameState = {
    gameStarted: false,
    playerCount: 4,
    currentRound: 1,
    maxRounds: 10,
    players: [],
    currentPhase: 'bidding',
    gameComplete: false,
    playerNames: []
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

  setState(newState: GameState) {
    this.state = { ...newState };
    this.notify();
  }

  setGameStarted(started: boolean) {
    this.state.gameStarted = started;
    this.notify();
  }

  setPlayerCount(count: number) {
    this.state.playerCount = count;
    this.updatePlayers();
    this.notify();
  }

  setMaxRounds(rounds: number) {
    this.state.maxRounds = rounds;
    this.notify();
  }

  setCurrentRound(round: number) {
    this.state.currentRound = round;
    this.notify();
  }

  setCurrentPhase(phase: 'bidding' | 'tricks' | 'bonus') {
    this.state.currentPhase = phase;
    this.notify();
  }

  setGameComplete(complete: boolean) {
    this.state.gameComplete = complete;
    this.notify();
  }

  updatePlayerName(playerId: number, name: string) {
    // Update player names array
    const nameIndex = playerId - 1;
    if (nameIndex >= 0) {
      this.state.playerNames[nameIndex] = name;
    }
    
    // Update players array
    this.state.players = this.state.players.map(p => 
      p.id === playerId ? { ...p, name } : p
    );
    this.notify();
  }

  private updatePlayers() {
    const newPlayers: Player[] = [];
    for (let i = 0; i < this.state.playerCount; i++) {
      const existingPlayer = this.state.players.find(p => p.id === i + 1);
      const savedName = this.state.playerNames[i] || `플레이어 ${i + 1}`;
      
      newPlayers.push({
        id: i + 1,
        name: existingPlayer?.name || savedName,
        totalScore: existingPlayer?.totalScore || 0,
        roundScores: existingPlayer?.roundScores || [],
        bids: existingPlayer?.bids || [],
        tricks: existingPlayer?.tricks || [],
        bonuses: existingPlayer?.bonuses || []
      });
    }
    this.state.players = newPlayers;
  }

  setPlayers(players: Player[]) {
    this.state.players = players;
    this.notify();
  }

  updateBid(playerId: number, bid: number) {
    this.state.players = this.state.players.map(p => {
      if (p.id === playerId) {
        const newBids = [...p.bids];
        newBids[this.state.currentRound - 1] = bid;
        return { ...p, bids: newBids };
      }
      return p;
    });
    this.notify();
  }

  updateTricks(playerId: number, tricks: number) {
    this.state.players = this.state.players.map(p => {
      if (p.id === playerId) {
        const newTricks = [...p.tricks];
        newTricks[this.state.currentRound - 1] = tricks;
        return { ...p, tricks: newTricks };
      }
      return p;
    });
    this.notify();
  }

  updateBonus(playerId: number, bonus: number) {
    this.state.players = this.state.players.map(p => {
      if (p.id === playerId) {
        const newBonuses = [...p.bonuses];
        newBonuses[this.state.currentRound - 1] = bonus;
        return { ...p, bonuses: newBonuses };
      }
      return p;
    });
    this.notify();
  }

  resetGame() {
    this.state = {
      ...this.state,
      gameStarted: false,
      gameComplete: false,
      currentRound: 1,
      currentPhase: 'bidding',
      players: this.state.players.map(p => ({
        ...p,
        totalScore: 0,
        roundScores: [],
        bids: [],
        tricks: [],
        bonuses: []
      }))
    };
    this.notify();
  }
}

export const gameStore = new GameStore();
export type { Player, GameState };
