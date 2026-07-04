export type RobotStatus = "Rodando" | "Pausado";
export type TradeSide = "Compra" | "Venda";
export type EventImpact = "Alto" | "Medio" | "Baixo";
export type ZoneTone = "profit" | "loss" | "warning";
export type TradingWindowAction = "Ligar" | "Pausar" | "Desligar" | "Observar";
export type MarketTickerTone = "positive" | "negative" | "neutral" | "warning";
export type DownloadFileStatus = "Liberado" | "Bloqueado" | "Beta";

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
  winners: number;
  losers: number;
  breakeven: number;
  winRate: number;
  profitFactor: number;
  costs: number;
  averageResult: number;
  averageWinner: number;
  averageLoser: number;
  maxWinningTrade: number;
  maxLosingTrade: number;
  maxDrawdown: number;
  maxDrawdownPercent: number;
  maxContracts: number;
  requiredCapital: number;
  capitalReturnPercent: number;
  maxEquity: number;
};

export type TradingWindow = {
  robotName: string;
  asset: string;
  startTime: string;
  endTime: string;
  action: TradingWindowAction;
  confidence: number;
  reason: string;
  observedResult: number;
};

export type SubscriptionPlan = {
  robotName: string;
  asset: string;
  planName: string;
  monthlyPrice: number;
  description: string;
  pixUrl: string;
  cardUrl: string;
  status: "Ativo" | "Em configuracao";
};

export type MarketTicker = {
  symbol: string;
  name: string;
  lastPrice: string;
  changePercent: number;
  tone: MarketTickerTone;
  bias: string;
  priority: number;
};

export type DownloadFile = {
  robotName: string;
  fileName: string;
  fileType: string;
  fileSize: string;
  status: DownloadFileStatus;
  downloadUrl: string;
  requiredPlan: string;
};

export type DashboardData = {
  marketTickers: MarketTicker[];
  equityCurve: EquityPoint[];
  robots: Robot[];
  trades: Trade[];
  events: EconomicEvent[];
  zones: MarketZone[];
  performanceReports: PerformanceReport[];
  tradingWindows: TradingWindow[];
  subscriptionPlans: SubscriptionPlan[];
  downloadFiles: DownloadFile[];
};
