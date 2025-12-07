import React, { createContext, useContext, useState, ReactNode } from 'react';
import { GameState, INITIAL_GAME_STATE } from '@/lib/game-data';

interface GameContextType {
  gameState: GameState;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
  advanceTurn: () => void;
  isAdvancing: boolean;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [gameState, setGameState] = useState<GameState>(INITIAL_GAME_STATE);
  const [isAdvancing, setIsAdvancing] = useState(false);

  const advanceTurn = () => {
    setIsAdvancing(true);
    setTimeout(() => {
      setGameState(prev => {
        // Simulation Logic
        const newYear = prev.year + 1;
        let newPhase = prev.phase;
        
        // Phase progression logic
        if (newYear > 5 && prev.phase < 2) newPhase = 2;
        if (newYear > 15 && prev.phase < 3) newPhase = 3;
        if (newYear > 30 && prev.phase < 4) newPhase = 4;
        if (newYear > 50 && prev.phase < 5) newPhase = 5;

        // Stats simulation
        const stats = { ...prev.stats };
        
        // Nuclear ramps up in phase 1-2
        if (newPhase <= 2) {
            stats.energyMix.nuclear = Math.min(60, stats.energyMix.nuclear + 5);
            stats.energyMix.fossil = Math.max(0, stats.energyMix.fossil - 5);
        }
        
        // Geothermal ramps up in phase 3+
        if (newPhase >= 3) {
             stats.energyMix.geothermal = Math.min(80, stats.energyMix.geothermal + 3);
             stats.energyMix.nuclear = Math.max(0, stats.energyMix.nuclear - 2);
        }

        stats.workerOwnership = Math.min(100, stats.workerOwnership + (newPhase * 1.5));
        stats.carbonEmissions = Math.max(10, stats.carbonEmissions - 2);
        stats.approval = Math.min(100, Math.max(0, stats.approval + (Math.random() * 4 - 1)));

        // Economic Simulation
        // As worker ownership grows, unemployment tends to drop (stability)
        stats.unemployment = Math.max(2, stats.unemployment - (stats.workerOwnership / 200) + (Math.random() * 0.5 - 0.2));
        
        // Budget Surplus fluctuates based on economic health vs military spending
        const militaryCost = stats.militaryReadiness / 20;
        const economicOutput = 5 + (stats.workerOwnership / 10);
        stats.budgetSurplus = Math.max(-10, economicOutput - militaryCost + (Math.random() * 2 - 1));

        // Threat Level Dynamic
        const threatRoll = Math.random();
        if (threatRoll > 0.9 && stats.threatLevel === 'low') stats.threatLevel = 'elevated';
        if (threatRoll > 0.95 && stats.threatLevel === 'elevated') stats.threatLevel = 'critical';
        
        // Military deterrence
        if (stats.militaryReadiness > 80 && stats.threatLevel === 'critical') stats.threatLevel = 'elevated';
        if (stats.militaryReadiness > 60 && stats.threatLevel === 'elevated') stats.threatLevel = 'low';

        return {
          ...prev,
          year: newYear,
          phase: newPhase,
          stats
        };
      });
      setIsAdvancing(false);
    }, 800);
  };

  return (
    <GameContext.Provider value={{ gameState, setGameState, advanceTurn, isAdvancing }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
