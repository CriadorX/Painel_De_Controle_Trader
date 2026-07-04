export type RobotStatus = "Rodando" | "Pausado";
export type TradeSide = "Compra" | "Venda";
export type EventImpact = "Alto" | "Medio" | "Baixo";
export type ZoneTone = "profit" | "loss" | "warning";

export type EquityPoint = {
  day: string;
  equity: number;
};

export type Robot = {
  name: string;
  asset: string;
  status: RobotStatus;
  pnl: number;
  risk: string;
  strategy: string;
};

export type Trade = {
  time: string;
  asset: string;
  side: TradeSide;
  entry: string;
  exit: string;
  result: number;
  points: string;
};

export type EconomicEvent = {
  time: string;
  title: string;
  impact: EventImpact;
  market: string;
};

export type MarketZone = {
  title: string;
  range: string;
  bias: string;
  tone: ZoneTone;
};

export type PerformanceReport = {
  robotName: string;
  asset: string;
  reportDate: string;
  netResult: number;
  totalResult: number;
  grossProfit: number;
  grossLoss: number;
  operations: number;
  winRate: number;
  costs: number;
};

export type DashboardData = {
  equityCurve: EquityPoint[];
  robots: Robot[];
  trades: Trade[];
  events: EconomicEvent[];
  zones: MarketZone[];
  performanceReports: PerformanceReport[];
};
