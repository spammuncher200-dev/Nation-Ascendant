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
  };
  laws: Law[];
  neighbors: Nation[];
  alienThreat: {
    active: boolean;
    sightings: number;
    researchProgress: number;
  };
  mapSectors: Sector[];
}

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
}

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
  },
  laws: [
    // Article 1
    { id: 'rights-charter', title: 'The Rights Charter', description: 'Fundamental rights including speech, assembly, and healthcare.', article: 'Article 1', status: 'enacted', phaseRequired: 1 },
    { id: 'tyranny-protection', title: 'Protection Against Tyranny', description: 'Checks and balances on power.', article: 'Article 1', status: 'enacted', phaseRequired: 1 },
    
    // Article 2
    { id: 'worker-ownership', title: 'Worker Ownership Foundation Act', description: 'Mandatory conversion to cooperatives for large businesses.', article: 'Article 2', status: 'pending', phaseRequired: 1 },
    { id: 'fair-share', title: 'Fair Share Mandate', description: 'Profit sharing for companies >$100M profit.', article: 'Article 2', status: 'pending', phaseRequired: 1 },
    
    // Article 3
    { id: 'universal-healthcare', title: 'Universal Healthcare Act', description: 'Free healthcare for all citizens.', article: 'Article 3', status: 'pending', phaseRequired: 1 },
    { id: 'housing-security', title: 'Housing Security Act', description: 'Public housing and rent controls.', article: 'Article 3', status: 'pending', phaseRequired: 1 },
    
    // Article 4
    { id: 'climate-emergency', title: 'Climate Emergency Response', description: 'Ban new fossil fuels, mandatory emission cuts.', article: 'Article 4', status: 'pending', phaseRequired: 1 },
    { id: 'clean-energy', title: 'Clean Energy Transition', description: 'Nuclear as primary transition source.', article: 'Article 4', status: 'pending', phaseRequired: 1 },
    
    // Article 5
    { id: 'justice-reform', title: 'Fair Justice Reform', description: 'Rehabilitation over punishment.', article: 'Article 5', status: 'pending', phaseRequired: 1 },
    
    // Future Laws (Phase 2+)
    { id: 'geothermal-future', title: 'Geothermal Future Initiative', description: 'Massive investment in geothermal R&D.', article: 'Article 4', status: 'locked', phaseRequired: 2 },
    { id: 'intl-solidarity', title: 'International Solidarity Program', description: 'Aid for cooperatives worldwide.', article: 'Article 7', status: 'locked', phaseRequired: 2 },
    { id: 'defense-modernization', title: 'Defense Modernization Act', description: 'Upgrade military for defensive capabilities.', article: 'Article 7', status: 'locked', phaseRequired: 2 },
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
