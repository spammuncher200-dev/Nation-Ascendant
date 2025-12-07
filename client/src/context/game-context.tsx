import React, { createContext, useContext, useState, ReactNode } from 'react';
import { GameState, INITIAL_GAME_STATE, GAME_EVENTS } from '@/lib/game-data';

interface GameContextType {
  gameState: GameState;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
  advanceTurn: () => void;
  resolveEvent: (choiceIndex: number) => void;
  addLog: (message: string, type: 'military' | 'economy' | 'diplomacy' | 'research' | 'general') => void;
  isAdvancing: boolean;
  startProject: (projectId: string) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [gameState, setGameState] = useState<GameState>(INITIAL_GAME_STATE);
  const [isAdvancing, setIsAdvancing] = useState(false);

  const addLog = (message: string, type: 'military' | 'economy' | 'diplomacy' | 'research' | 'general') => {
    setGameState(prev => ({
      ...prev,
      logs: [
        {
          id: Math.random().toString(36).substring(7),
          year: prev.year,
          message,
          type
        },
        ...prev.logs
      ].slice(0, 50) // Keep last 50 logs
    }));
  };

  const startProject = (projectId: string) => {
    setGameState(prev => {
        const project = prev.projects.find(p => p.id === projectId);
        if (!project || project.status !== 'available' || prev.stats.treasury < project.cost) return prev;

        return {
            ...prev,
            stats: {
                ...prev.stats,
                treasury: prev.stats.treasury - project.cost
            },
            projects: prev.projects.map(p => 
                p.id === projectId ? { ...p, status: 'active' as const } : p
            ),
            logs: [{ 
                id: Math.random().toString(), 
                year: prev.year, 
                message: `Construction begun on ${project.title}.`, 
                type: 'economy' 
            }, ...prev.logs]
        };
    });
  };

  const resolveEvent = (choiceIndex: number) => {
      if (!gameState.currentEvent) return;
      
      const choice = gameState.currentEvent.choices[choiceIndex];
      const newState = choice.effect(gameState);
      
      setGameState(prev => ({
          ...prev,
          ...newState,
          currentEvent: undefined
      }));
  };

  const advanceTurn = () => {
    if (gameState.currentEvent) return;

    setIsAdvancing(true);
    setTimeout(() => {
      setGameState(prev => {
        // 30% chance of random event
        if (Math.random() < 0.3) {
            const randomEvent = GAME_EVENTS[Math.floor(Math.random() * GAME_EVENTS.length)];
            return {
                ...prev,
                currentEvent: randomEvent
            };
        }

        // Simulation Logic
        const newYear = prev.year + 1;
        let newPhase = prev.phase;
        const newLogs = [...prev.logs];
        
        // Advance Projects
        const updatedProjects = prev.projects.map(p => {
            if (p.status === 'active') {
                const newProgress = p.progress + 1;
                if (newProgress >= p.duration) {
                    newLogs.unshift({ 
                        id: Math.random().toString(), 
                        year: newYear, 
                        message: `PROJECT COMPLETED: ${p.title} is now operational!`, 
                        type: 'research' 
                    });
                    return { ...p, progress: newProgress, status: 'completed' as const };
                }
                return { ...p, progress: newProgress };
            }
            return p;
        });
        
        // Phase progression logic

        if (newYear > 5 && prev.phase < 2) {
            newPhase = 2;
            newLogs.unshift({ id: Math.random().toString(), year: newYear, message: "Entered Phase 2: Expansion Era", type: 'general' });
        }
        if (newYear > 15 && prev.phase < 3) {
            newPhase = 3;
            newLogs.unshift({ id: Math.random().toString(), year: newYear, message: "Entered Phase 3: Energy Transition", type: 'general' });
        }
        if (newYear > 30 && prev.phase < 4) {
            newPhase = 4;
            newLogs.unshift({ id: Math.random().toString(), year: newYear, message: "Entered Phase 4: Full Realization", type: 'general' });
        }
        if (newYear > 50 && prev.phase < 5) {
            newPhase = 5;
            newLogs.unshift({ id: Math.random().toString(), year: newYear, message: "Entered Phase 5: Geothermal Future", type: 'general' });
        }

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
        
        // Calculate Law Upkeep
        const activeLaws = prev.laws.filter(l => l.status === 'enacted');
        const totalUpkeep = activeLaws.reduce((sum, law) => sum + law.upkeep, 0);

        // Economic Simulation
        // As worker ownership grows, unemployment tends to drop (stability)
        stats.unemployment = Math.max(2, stats.unemployment - (stats.workerOwnership / 200) + (Math.random() * 0.5 - 0.2));
        
        // Budget Calculation
        const militaryCost = stats.militaryReadiness / 10; // Increased military cost
        const economicOutput = 5 + (stats.workerOwnership / 5) + (stats.territoryControl / 2); // Revenue
        const yearlyBalance = economicOutput - militaryCost - totalUpkeep;
        
        stats.budgetSurplus = yearlyBalance;
        stats.treasury = Math.max(-50, stats.treasury + yearlyBalance);

        // Dynamic Approval
        let approvalChange = Math.random() * 4 - 2; // Natural fluctuation
        if (yearlyBalance < 0) approvalChange -= 2; // Deficit hurts approval
        if (stats.unemployment > 10) approvalChange -= 3; // High unemployment hurts
        if (stats.treasury < 0) approvalChange -= 5; // Bankruptcy hurts a lot

        stats.approval = Math.min(100, Math.max(0, stats.approval + approvalChange));

        // Revolution / Game Over Logic
        if (stats.approval < 15) {
             newLogs.unshift({ id: Math.random().toString(), year: newYear, message: "GAME OVER: The government has been overthrown by mass riots.", type: 'general' });
             return {
                 ...prev,
                 gameOver: true,
                 gameOverReason: "Public Approval Collapse: The people have risen up against your rule.",
                 year: newYear,
                 logs: newLogs
             };
        }

        if (stats.treasury < -40) {
             newLogs.unshift({ id: Math.random().toString(), year: newYear, message: "GAME OVER: National Bankruptcy declared. International banks have seized control.", type: 'economy' });
             return {
                 ...prev,
                 gameOver: true,
                 gameOverReason: "Economic Collapse: The nation is bankrupt and dissolved.",
                 year: newYear,
                 logs: newLogs
             };
        }

        // Threat Level Dynamic
        const threatRoll = Math.random();
        if (threatRoll > 0.9 && stats.threatLevel === 'low') {
            stats.threatLevel = 'elevated';
            newLogs.unshift({ id: Math.random().toString(), year: newYear, message: "Intelligence reports increased border activity.", type: 'military' });
        }
        if (threatRoll > 0.95 && stats.threatLevel === 'elevated') {
            stats.threatLevel = 'critical';
            newLogs.unshift({ id: Math.random().toString(), year: newYear, message: "CRITICAL ALERT: Enemy forces mobilizing near border!", type: 'military' });
        }
        
        // Military deterrence
        if (stats.militaryReadiness > 80 && stats.threatLevel === 'critical') {
            stats.threatLevel = 'elevated';
            newLogs.unshift({ id: Math.random().toString(), year: newYear, message: "High readiness has deterred immediate invasion.", type: 'military' });
        }
        if (stats.militaryReadiness > 60 && stats.threatLevel === 'elevated') {
            stats.threatLevel = 'low';
            newLogs.unshift({ id: Math.random().toString(), year: newYear, message: "Threat level reduced due to strong defense posture.", type: 'military' });
        }

        return {
          ...prev,
          year: newYear,
          phase: newPhase,
          stats,
          projects: updatedProjects,
          logs: newLogs.slice(0, 50)
        };
      });
      setIsAdvancing(false);
    }, 800);
  };

  return (
    <GameContext.Provider value={{ gameState, setGameState, advanceTurn, resolveEvent, addLog, isAdvancing, startProject }}>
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
