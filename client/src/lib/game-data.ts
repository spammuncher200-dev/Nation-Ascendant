import ironSyndicateFlag from '@assets/generated_images/flag_of_an_authoritarian_industrial_nation.png';
import sacredDominionFlag from '@assets/generated_images/flag_of_a_theocratic_nation.png';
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

export interface GameState {
  year: number;
  phase: Phase;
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
}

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
      territory: 35,
    },
    {
      id: 'sacred-dominion',
      name: 'The Sacred Dominion',
      description: 'A theocratic empire ruled by a "Divine Council". They are technologically stagnant but fiercely defensive and have vast manpower.',
      flag: sacredDominionFlag,
      ideology: 'Theocratic Monarchy',
      relationship: 'peace',
      militaryStrength: 60,
      territory: 25,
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
