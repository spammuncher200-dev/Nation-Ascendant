import ironSyndicateFlag from '@assets/generated_images/flag_of_an_authoritarian_industrial_nation.png';
import sacredDominionFlag from '@assets/generated_images/flag_of_a_theocratic_nation.png';
import pirateFlag from '@assets/generated_images/flag_of_a_pirate_confederation.png';
import technocracyFlag from '@assets/generated_images/flag_of_a_utopian_technocracy.png';
import nomadFlag from '@assets/generated_images/flag_of_a_nomadic_tribe.png';
import alienIcon from '@assets/generated_images/alien_entity_or_ship.png';

export type Phase = 1 | 2 | 3 | 4 | 5;
export type RelationStatus = 'peace' | 'cold_war' | 'active_war' | 'ally';
export type ThreatLevel = 'low' | 'elevated' | 'critical' | 'invasion_imminent';

export interface Nation {
  id: string;
  name: string;
  description: string;
  flag: string;
  ideology: string;
  relationship: RelationStatus;
  militaryStrength: number; // 0-100
  territory: number; // 0-100 percentage of continent
}

export interface GameLog {
  id: string;
  year: number;
  message: string;
  type: 'military' | 'economy' | 'diplomacy' | 'research' | 'general';
}

export interface GameState {
  year: number;
  phase: Phase;
  logs: GameLog[];
  stats: {
    approval: number;
    workerOwnership: number; // percentage
    carbonEmissions: number; // index relative to start (100)
    energyMix: {
      nuclear: number;
      geothermal: number;
      renewables: number; // solar/wind/hydro
      fossil: number;
    };
    budgetSurplus: number; // in billions
    unemployment: number;
    territoryControl: number; // Percentage of world map controlled by DWR
    militaryReadiness: number; // 0-100
    threatLevel: ThreatLevel;
    treasury: number; // Billions of dollars
  };
  laws: Law[];
  neighbors: Nation[];
  alienThreat: {
    active: boolean;
    sightings: number;
    researchProgress: number;
  };
  currentEvent?: GameEvent;
  projects: Project[];
  mapSectors: Sector[];
  gameOver?: boolean;
  gameOverReason?: string;
}

export interface Project {
    id: string;
    title: string;
    description: string;
    cost: number; // Billions
    duration: number; // Years
    progress: number; // Years completed
    status: 'locked' | 'available' | 'active' | 'completed';
    effectDescription: string;
    category: 'infrastructure' | 'science' | 'military' | 'culture';
}

export interface GameEvent {
  id: string;
  title: string;
  description: string;
  image?: string; // Optional image key
  choices: {
    text: string;
    effectDescription: string;
    effect: (state: GameState) => Partial<GameState>;
  }[];
}

export const GAME_EVENTS: GameEvent[] = [
  {
    id: 'diplomatic_insult',
    title: 'Diplomatic Incident',
    description: 'An ambassador from the Iron Syndicate was overheard mocking our worker cooperatives as "organized poverty." The press has caught wind of it.',
    choices: [
      {
        text: 'Demand a public apology',
        effectDescription: 'Approval +5, Relations with Iron Syndicate -10',
        effect: (state) => ({
          stats: {
            ...state.stats,
            approval: Math.min(100, state.stats.approval + 5)
          },
          logs: [{ id: Math.random().toString(), year: state.year, message: "We stood tall against the Syndicate's insults.", type: 'diplomacy' }, ...state.logs]
        })
      },
      {
        text: 'Ignore the provocation',
        effectDescription: 'Approval -5, Relations unchanged',
        effect: (state) => ({
          stats: {
            ...state.stats,
            approval: Math.max(0, state.stats.approval - 5)
          },
          logs: [{ id: Math.random().toString(), year: state.year, message: "Government ignores foreign insults, appearing weak.", type: 'diplomacy' }, ...state.logs]
        })
      }
    ]
  },
  {
    id: 'scientific_breakthrough',
    title: 'Unexpected Breakthrough',
    description: 'Scientists at the National Institute report a sudden advancement in geothermal drilling efficiency.',
    choices: [
      {
        text: 'Invest in immediate deployment',
        effectDescription: 'Treasury -5B, Geothermal +5%',
        effect: (state) => ({
          stats: {
            ...state.stats,
            treasury: state.stats.treasury - 5,
            energyMix: {
              ...state.stats.energyMix,
              geothermal: Math.min(100, state.stats.energyMix.geothermal + 5),
              fossil: Math.max(0, state.stats.energyMix.fossil - 5)
            }
          },
          logs: [{ id: Math.random().toString(), year: state.year, message: "Rapid deployment of new geothermal tech.", type: 'research' }, ...state.logs]
        })
      },
      {
        text: 'Sell the patent to allies',
        effectDescription: 'Treasury +10B, Approval -2',
        effect: (state) => ({
          stats: {
            ...state.stats,
            treasury: state.stats.treasury + 10,
            approval: Math.max(0, state.stats.approval - 2)
          },
          logs: [{ id: Math.random().toString(), year: state.year, message: "Tech sold to allies for a quick profit.", type: 'economy' }, ...state.logs]
        })
      }
    ]
  },
  {
    id: 'labor_strike',
    title: 'Wildcat Strikes',
    description: 'Workers in the transport sector are striking, demanding faster implementation of profit-sharing laws.',
    choices: [
      {
        text: 'Meet their demands',
        effectDescription: 'Worker Ownership +5%, Treasury -2B',
        effect: (state) => ({
          stats: {
            ...state.stats,
            workerOwnership: Math.min(100, state.stats.workerOwnership + 5),
            treasury: state.stats.treasury - 2
          },
          logs: [{ id: Math.random().toString(), year: state.year, message: "Government concedes to striker demands.", type: 'economy' }, ...state.logs]
        })
      },
      {
        text: 'Crack down on unauthorized strikes',
        effectDescription: 'Approval -10, Stability +5',
        effect: (state) => ({
          stats: {
            ...state.stats,
            approval: Math.max(0, state.stats.approval - 10)
          },
          logs: [{ id: Math.random().toString(), year: state.year, message: "Police break up unauthorized strikes.", type: 'general' }, ...state.logs]
        })
      }
    ]
  },
  {
    id: 'bountiful_harvest',
    title: 'Record Harvest',
    description: 'Perfect weather conditions have led to an unprecedented agricultural surplus this year.',
    choices: [
      {
        text: 'Export the surplus',
        effectDescription: 'Treasury +5B',
        effect: (state) => ({
          stats: {
            ...state.stats,
            treasury: state.stats.treasury + 5
          },
          logs: [{ id: Math.random().toString(), year: state.year, message: "Agricultural surplus exported for profit.", type: 'economy' }, ...state.logs]
        })
      },
      {
        text: 'Distribute freely to the people',
        effectDescription: 'Approval +8',
        effect: (state) => ({
          stats: {
            ...state.stats,
            approval: Math.min(100, state.stats.approval + 8)
          },
          logs: [{ id: Math.random().toString(), year: state.year, message: "Surplus food distributed to citizens.", type: 'general' }, ...state.logs]
        })
      }
    ]
  },
  {
      id: 'pirate_raid',
      title: 'Corsair Raid!',
      description: 'The Crimson Corsairs have raided a coastal settlement! They demand a ransom for the hostages.',
      choices: [
          {
              text: 'Pay the ransom',
              effectDescription: 'Treasury -3B, Approval -5',
              effect: (state) => ({
                  stats: {
                      ...state.stats,
                      treasury: state.stats.treasury - 3,
                      approval: Math.max(0, state.stats.approval - 5)
                  },
                  logs: [{ id: Math.random().toString(), year: state.year, message: "Ransom paid to pirates. Humiliating.", type: 'military' }, ...state.logs]
              })
          },
          {
              text: 'Send in the Navy',
              effectDescription: 'Military Readiness -5, 50% chance of success',
              effect: (state) => {
                  const success = Math.random() > 0.5;
                  return {
                      stats: {
                          ...state.stats,
                          militaryReadiness: Math.max(0, state.stats.militaryReadiness - 5),
                          approval: success ? Math.min(100, state.stats.approval + 10) : Math.max(0, state.stats.approval - 10)
                      },
                      logs: [{ 
                          id: Math.random().toString(), 
                          year: state.year, 
                          message: success ? "Navy rescues hostages! Pirates repelled." : "Rescue mission failed. Hostages lost.", 
                          type: 'military' 
                      }, ...state.logs]
                  };
              }
          }
      ]
  },
  // NEW EVENTS
  {
      id: 'pandemic_scare',
      title: 'Viral Outbreak',
      description: 'A new strain of flu is spreading rapidly in the capital. Hospitals are overwhelmed.',
      choices: [
          {
              text: 'Lockdown the city',
              effectDescription: 'Economy -10%, Approval -5, Health crisis averted',
              effect: (state) => ({
                  stats: {
                      ...state.stats,
                      budgetSurplus: state.stats.budgetSurplus - 2, // Immediate economic hit
                      approval: Math.max(0, state.stats.approval - 5)
                  },
                  logs: [{ id: Math.random().toString(), year: state.year, message: "City lockdown enforced to stop virus spread.", type: 'general' }, ...state.logs]
              })
          },
          {
              text: 'Keep economy open',
              effectDescription: 'Approval -15, Economy stable, Risk of deaths',
              effect: (state) => ({
                  stats: {
                      ...state.stats,
                      approval: Math.max(0, state.stats.approval - 15)
                  },
                  logs: [{ id: Math.random().toString(), year: state.year, message: "Economy kept open despite health risks. Public is angry.", type: 'general' }, ...state.logs]
              })
          }
      ]
  },
  {
      id: 'tech_sabotage',
      title: 'Industrial Sabotage',
      description: 'Our main geothermal plant has been sabotaged! Evidence points to Iron Syndicate agents.',
      choices: [
          {
              text: 'Publicly accuse the Syndicate',
              effectDescription: 'Relations -20, Threat Level increases',
              effect: (state) => ({
                  stats: {
                      ...state.stats,
                      threatLevel: 'elevated' as ThreatLevel
                  },
                  logs: [{ id: Math.random().toString(), year: state.year, message: "We publicly accused the Iron Syndicate of sabotage.", type: 'diplomacy' }, ...state.logs]
              })
          },
          {
              text: 'Cover it up and repair quietly',
              effectDescription: 'Treasury -5B, No diplomatic fallout',
              effect: (state) => ({
                  stats: {
                      ...state.stats,
                      treasury: state.stats.treasury - 5
                  },
                  logs: [{ id: Math.random().toString(), year: state.year, message: "Sabotage covered up to maintain peace.", type: 'general' }, ...state.logs]
              })
          }
      ]
  },
  {
      id: 'cultural_festival',
      title: 'Grand Cultural Festival',
      description: 'Citizens want to organize a massive festival celebrating our democratic values.',
      choices: [
          {
              text: 'Fund the festival',
              effectDescription: 'Treasury -2B, Approval +10',
              effect: (state) => ({
                  stats: {
                      ...state.stats,
                      treasury: state.stats.treasury - 2,
                      approval: Math.min(100, state.stats.approval + 10)
                  },
                  logs: [{ id: Math.random().toString(), year: state.year, message: "National festival boosts morale!", type: 'general' }, ...state.logs]
              })
          },
          {
              text: 'Decline funding',
              effectDescription: 'Approval -2, Save money',
              effect: (state) => ({
                  stats: {
                      ...state.stats,
                      approval: Math.max(0, state.stats.approval - 2)
                  },
                  logs: [{ id: Math.random().toString(), year: state.year, message: "Festival funding denied.", type: 'economy' }, ...state.logs]
              })
          }
      ]
  },
  {
      id: 'refugee_crisis',
      title: 'Refugee Crisis',
      description: 'Refugees from the Iron Syndicate are fleeing their oppressive regime and arriving at our borders.',
      choices: [
          {
              text: 'Welcome them all',
              effectDescription: 'Population growth, Approval +5, Relations -10',
              effect: (state) => ({
                  stats: {
                      ...state.stats,
                      approval: Math.min(100, state.stats.approval + 5),
                      workerOwnership: Math.max(0, state.stats.workerOwnership - 2) // Slight dilution initially
                  },
                  logs: [{ id: Math.random().toString(), year: state.year, message: "Refugees welcomed with open arms.", type: 'diplomacy' }, ...state.logs]
              })
          },
          {
              text: 'Turn them away',
              effectDescription: 'Approval -10, Relations stable',
              effect: (state) => ({
                  stats: {
                      ...state.stats,
                      approval: Math.max(0, state.stats.approval - 10)
                  },
                  logs: [{ id: Math.random().toString(), year: state.year, message: "Border closed to refugees.", type: 'diplomacy' }, ...state.logs]
              })
          }
      ]
  },
  {
      id: 'mineral_deposit',
      title: 'Rare Earth Discovery',
      description: 'Geologists have found a massive deposit of rare earth minerals in the northern sector.',
      choices: [
          {
              text: 'State-run mining operation',
              effectDescription: 'Treasury +20B over time, Ecology -5',
              effect: (state) => ({
                  stats: {
                      ...state.stats,
                      treasury: state.stats.treasury + 10, // Instant boost
                      carbonEmissions: state.stats.carbonEmissions + 5
                  },
                  logs: [{ id: Math.random().toString(), year: state.year, message: "New state mines opened. Profits high, pollution increases.", type: 'economy' }, ...state.logs]
              })
          },
          {
              text: 'Preserve the land',
              effectDescription: 'Approval +5, Ecology +5, No profit',
              effect: (state) => ({
                  stats: {
                      ...state.stats,
                      approval: Math.min(100, state.stats.approval + 5),
                      carbonEmissions: Math.max(0, state.stats.carbonEmissions - 5)
                  },
                  logs: [{ id: Math.random().toString(), year: state.year, message: "Land preserved as a nature reserve.", type: 'general' }, ...state.logs]
              })
          }
      ]
  }
];

export interface Sector {
  id: string;
  name: string;
  ownerId: string; // 'dwr' | 'iron-syndicate' | etc. | 'unclaimed'
  type: 'land' | 'ocean' | 'island' | 'resource';
  gridPos: { x: number, y: number }; // Simple grid coordinate 0-3, 0-2
}

export const INITIAL_SECTORS: Sector[] = [
    // Row 0
    { id: 'A1', name: 'Northern Wastes', ownerId: 'unclaimed', type: 'land', gridPos: { x: 0, y: 0 } },
    { id: 'A2', name: 'Iron Heartland', ownerId: 'iron-syndicate', type: 'land', gridPos: { x: 1, y: 0 } },
    { id: 'A3', name: 'Iron Coast', ownerId: 'iron-syndicate', type: 'land', gridPos: { x: 2, y: 0 } },
    { id: 'A4', name: 'Azure Isles', ownerId: 'azure-technocracy', type: 'island', gridPos: { x: 3, y: 0 } },
    
    // Row 1
    { id: 'B1', name: 'Nomad Plains', ownerId: 'wandering-clans', type: 'land', gridPos: { x: 0, y: 1 } },
    { id: 'B2', name: 'Central Conflict Zone', ownerId: 'unclaimed', type: 'land', gridPos: { x: 1, y: 1 } },
    { id: 'B3', name: 'New Liberty (Capital)', ownerId: 'dwr', type: 'land', gridPos: { x: 2, y: 1 } },
    { id: 'B4', name: 'Eastern Archipelago', ownerId: 'dwr', type: 'island', gridPos: { x: 3, y: 1 } },
    
    // Row 2
    { id: 'C1', name: 'Sacred Highlands', ownerId: 'sacred-dominion', type: 'land', gridPos: { x: 0, y: 2 } },
    { id: 'C2', name: 'Sacred Coast', ownerId: 'sacred-dominion', type: 'land', gridPos: { x: 1, y: 2 } },
    { id: 'C3', name: 'Pirate Waters', ownerId: 'crimson-corsairs', type: 'ocean', gridPos: { x: 2, y: 2 } },
    { id: 'C4', name: 'Deep Ocean Rig', ownerId: 'crimson-corsairs', type: 'resource', gridPos: { x: 3, y: 2 } },
];

export interface Law {
  id: string;
  title: string;
  description: string;
  article: string;
  status: 'enacted' | 'pending' | 'locked';
  phaseRequired: number;
  cost: number; // Billions to enact
  upkeep: number; // Billions per year
  approvalEffect: number; // Immediate change
  stabilityEffect: number; // Immediate change
}

export const INITIAL_PROJECTS: Project[] = [
    {
        id: 'space-elevator',
        title: 'Orbital Tether',
        description: 'A massive infrastructure project to connect the surface to orbit, revolutionizing trade and defense.',
        cost: 150,
        duration: 20,
        progress: 0,
        status: 'locked',
        effectDescription: 'Economy +50%, Defense +20, Phase 5 Access',
        category: 'infrastructure'
    },
    {
        id: 'quantum-grid',
        title: 'Quantum Energy Grid',
        description: 'Zero-loss energy transmission network across the entire continent.',
        cost: 80,
        duration: 10,
        progress: 0,
        status: 'available',
        effectDescription: 'Energy Efficiency +30%, Carbon -10',
        category: 'science'
    },
    {
        id: 'cultural-monument',
        title: 'Monument to the Revolution',
        description: 'A colossal statue dedicated to the workers who built this nation.',
        cost: 25,
        duration: 5,
        progress: 0,
        status: 'available',
        effectDescription: 'Approval +15, Stability +10',
        category: 'culture'
    },
    {
        id: 'cyber-defense',
        title: 'Project Aegis',
        description: 'An AI-driven cyber defense network to protect against Iron Syndicate hacks.',
        cost: 40,
        duration: 3,
        progress: 0,
        status: 'available',
        effectDescription: 'Threat Level reduced, Tech Defense +20',
        category: 'military'
    }
];

export const INITIAL_GAME_STATE: GameState = {
  year: 1,
  phase: 1,
  logs: [],
  mapSectors: INITIAL_SECTORS,
  stats: {
    approval: 65,
    workerOwnership: 15,
    carbonEmissions: 100,
    energyMix: {
      nuclear: 10,
      geothermal: 0,
      renewables: 20,
      fossil: 70,
    },
    budgetSurplus: 5,
    unemployment: 8,
    territoryControl: 20, // Starting island/territory
    militaryReadiness: 40,
    threatLevel: 'low',
    treasury: 50, // Starting money
  },
  projects: INITIAL_PROJECTS,
  laws: [
    // Article 1
    { id: 'rights-charter', title: 'The Rights Charter', description: 'Fundamental rights including speech, assembly, and healthcare.', article: 'Article 1', status: 'enacted', phaseRequired: 1, cost: 0, upkeep: 1, approvalEffect: 10, stabilityEffect: 5 },
    { id: 'tyranny-protection', title: 'Protection Against Tyranny', description: 'Checks and balances on power.', article: 'Article 1', status: 'enacted', phaseRequired: 1, cost: 0, upkeep: 0, approvalEffect: 5, stabilityEffect: 10 },
    
    // Article 2
    { id: 'worker-ownership', title: 'Worker Ownership Foundation Act', description: 'Mandatory conversion to cooperatives for large businesses.', article: 'Article 2', status: 'pending', phaseRequired: 1, cost: 15, upkeep: 2, approvalEffect: 15, stabilityEffect: -5 },
    { id: 'fair-share', title: 'Fair Share Mandate', description: 'Profit sharing for companies >$100M profit.', article: 'Article 2', status: 'pending', phaseRequired: 1, cost: 5, upkeep: 0, approvalEffect: 8, stabilityEffect: -2 },
    
    // Article 3
    { id: 'universal-healthcare', title: 'Universal Healthcare Act', description: 'Free healthcare for all citizens.', article: 'Article 3', status: 'pending', phaseRequired: 1, cost: 25, upkeep: 10, approvalEffect: 20, stabilityEffect: 5 },
    { id: 'housing-security', title: 'Housing Security Act', description: 'Public housing and rent controls.', article: 'Article 3', status: 'pending', phaseRequired: 1, cost: 20, upkeep: 5, approvalEffect: 15, stabilityEffect: 5 },
    
    // Article 4
    { id: 'climate-emergency', title: 'Climate Emergency Response', description: 'Ban new fossil fuels, mandatory emission cuts.', article: 'Article 4', status: 'pending', phaseRequired: 1, cost: 30, upkeep: 5, approvalEffect: 5, stabilityEffect: -5 },
    { id: 'clean-energy', title: 'Clean Energy Transition', description: 'Nuclear as primary transition source.', article: 'Article 4', status: 'pending', phaseRequired: 1, cost: 40, upkeep: 8, approvalEffect: 10, stabilityEffect: 2 },
    
    // Article 5
    { id: 'justice-reform', title: 'Fair Justice Reform', description: 'Rehabilitation over punishment.', article: 'Article 5', status: 'pending', phaseRequired: 1, cost: 10, upkeep: 3, approvalEffect: 5, stabilityEffect: 2 },
    
    // Article 6 - New Negative/Hard Choices
    { id: 'austerity-measures', title: 'National Austerity Act', description: 'Severe budget cuts to social services to save money.', article: 'Article 6', status: 'pending', phaseRequired: 1, cost: 0, upkeep: -15, approvalEffect: -25, stabilityEffect: -10 },
    { id: 'military-draft', title: 'Emergency Conscription', description: 'Mandatory military service for all citizens.', article: 'Article 6', status: 'pending', phaseRequired: 1, cost: 5, upkeep: 5, approvalEffect: -30, stabilityEffect: -15 },
    { id: 'state-media', title: 'State Information Control', description: 'Government control of media to boost stability.', article: 'Article 6', status: 'pending', phaseRequired: 1, cost: 10, upkeep: 2, approvalEffect: -10, stabilityEffect: 15 },
    { id: 'luxury-tax', title: 'Ultra-Luxury Tax', description: 'Heavy taxes on the ultra-wealthy.', article: 'Article 6', status: 'pending', phaseRequired: 1, cost: 2, upkeep: -10, approvalEffect: 5, stabilityEffect: -5 },

    // Future Laws (Phase 2+)
    { id: 'geothermal-future', title: 'Geothermal Future Initiative', description: 'Massive investment in geothermal R&D.', article: 'Article 4', status: 'locked', phaseRequired: 2, cost: 100, upkeep: 5, approvalEffect: 10, stabilityEffect: 5 },
    { id: 'intl-solidarity', title: 'International Solidarity Program', description: 'Aid for cooperatives worldwide.', article: 'Article 7', status: 'locked', phaseRequired: 2, cost: 20, upkeep: 5, approvalEffect: 5, stabilityEffect: 5 },
    { id: 'defense-modernization', title: 'Defense Modernization Act', description: 'Upgrade military for defensive capabilities.', article: 'Article 7', status: 'locked', phaseRequired: 2, cost: 50, upkeep: 10, approvalEffect: 5, stabilityEffect: 10 },
  ],
  neighbors: [
    {
      id: 'iron-syndicate',
      name: 'The Iron Syndicate',
      description: 'An aggressive, authoritarian industrial state that prioritizes production over human life. They view your worker cooperatives as a threat to their hierarchy.',
      flag: ironSyndicateFlag,
      ideology: 'Authoritarian Capitalism',
      relationship: 'cold_war',
      militaryStrength: 85,
      territory: 25,
    },
    {
      id: 'sacred-dominion',
      name: 'The Sacred Dominion',
      description: 'A theocratic empire ruled by a "Divine Council". They are technologically stagnant but fiercely defensive and have vast manpower.',
      flag: sacredDominionFlag,
      ideology: 'Theocratic Monarchy',
      relationship: 'peace',
      militaryStrength: 60,
      territory: 20,
    },
    {
      id: 'crimson-corsairs',
      name: 'Crimson Corsair Confederation',
      description: 'A loose alliance of pirates and smugglers operating from artificial islands. They disrupt trade but can be bribed to attack your enemies.',
      flag: pirateFlag,
      ideology: 'Anarcho-Piracy',
      relationship: 'active_war',
      militaryStrength: 45,
      territory: 10,
    },
    {
      id: 'azure-technocracy',
      name: 'The Azure Technocracy',
      description: 'A utopian city-state ruled by AI and scientists. They are isolationist but possess advanced energy technology you may need.',
      flag: technocracyFlag,
      ideology: 'Scientific Technocracy',
      relationship: 'peace',
      militaryStrength: 90,
      territory: 5,
    },
    {
      id: 'wandering-clans',
      name: 'The Wandering Clans',
      description: 'Nomadic tribes who reject modern industrialization. They control vast wilderness areas rich in geothermal potential.',
      flag: nomadFlag,
      ideology: 'Eco-Primitivism',
      relationship: 'ally',
      militaryStrength: 30,
      territory: 20,
    }
  ],
  alienThreat: {
    active: false,
    sightings: 0,
    researchProgress: 0,
  }
};

export const PHASE_DESCRIPTIONS = {
  1: { title: "Foundation", years: "1-5", goal: "Pass core laws, start coop conversion, build nuclear." },
  2: { title: "Expansion", years: "6-15", goal: "Universal services, carbon drop, first geothermal." },
  3: { title: "Energy Transition", years: "16-30", goal: "Worker ownership normal, geothermal to 40%." },
  4: { title: "Full Realization", years: "31-50", goal: "System stable, geothermal 80%, global model." },
  5: { title: "Geothermal Completion", years: "51-75", goal: "100% clean energy, post-scarcity beginnings." },
};

export { alienIcon };
