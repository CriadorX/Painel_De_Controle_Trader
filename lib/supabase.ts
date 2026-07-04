import { createClient } from "@supabase/supabase-js";
import { mockDashboardData } from "@/lib/mock-data";
import type {
  DashboardData,
  EconomicEvent,
  EquityPoint,
  EventImpact,
  MarketZone,
  PerformanceReport,
  Robot,
  RobotStatus,
  Trade,
  TradeSide,
  ZoneTone
} from "@/lib/types";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

function formatDay(value: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short"
  })
    .format(new Date(`${value}T12:00:00`))
    .replace(".", "");
}

export async function getDashboardData(): Promise<DashboardData> {
  if (!supabase) {
    return mockDashboardData;
  }

  const [
    equityResult,
    robotsResult,
    tradesResult,
    eventsResult,
    zonesResult,
    reportsResult
  ] = await Promise.all([
      supabase.from("equity_curve").select("trade_date,equity").order("trade_date"),
      supabase.from("robots").select("name,asset,status,pnl,risk,strategy").order("name"),
      supabase
        .from("trades")
        .select("executed_at,asset,side,entry_price,exit_price,result,points")
        .order("executed_at", { ascending: false })
        .limit(25),
      supabase
        .from("economic_events")
        .select("event_time,title,impact,market")
        .order("event_time"),
      supabase.from("market_zones").select("title,price_range,bias,tone").order("title"),
      supabase
        .from("performance_reports")
        .select(
          "robot_name,asset,report_date,net_result,total_result,gross_profit,gross_loss,operations,winners,losers,breakeven,win_rate,profit_factor,costs,average_result,average_winner,average_loser,max_winning_trade,max_losing_trade,max_drawdown,max_drawdown_percent,max_contracts,required_capital,capital_return_percent,max_equity"
        )
        .order("created_at", { ascending: false })
    ]);

  const hasError =
    equityResult.error ||
    robotsResult.error ||
    tradesResult.error ||
    eventsResult.error ||
    zonesResult.error ||
    reportsResult.error;

  if (hasError) {
    console.error("Supabase dashboard fetch failed", hasError);
    return mockDashboardData;
  }

  const equityCurve: EquityPoint[] = (equityResult.data ?? []).map((item) => ({
    day: formatDay(item.trade_date),
    equity: Number(item.equity)
  }));

  const robots: Robot[] = (robotsResult.data ?? []).map((item) => ({
    name: item.name,
    asset: item.asset,
    status: item.status as RobotStatus,
    pnl: Number(item.pnl),
    risk: item.risk,
    strategy: item.strategy
  }));

  const trades: Trade[] = (tradesResult.data ?? []).map((item) => ({
    time: formatDateTime(item.executed_at),
    asset: item.asset,
    side: item.side as TradeSide,
    entry: item.entry_price,
    exit: item.exit_price,
    result: Number(item.result),
    points: item.points
  }));

  const events: EconomicEvent[] = (eventsResult.data ?? []).map((item) => ({
    time: item.event_time.slice(0, 5),
    title: item.title,
    impact: item.impact as EventImpact,
    market: item.market
  }));

  const zones: MarketZone[] = (zonesResult.data ?? []).map((item) => ({
    title: item.title,
    range: item.price_range,
    bias: item.bias,
    tone: item.tone as ZoneTone
  }));

  const performanceReports: PerformanceReport[] = (reportsResult.data ?? []).map(
    (item) => ({
      robotName: item.robot_name,
      asset: item.asset,
      reportDate: item.report_date,
      netResult: Number(item.net_result),
      totalResult: Number(item.total_result),
      grossProfit: Number(item.gross_profit),
      grossLoss: Number(item.gross_loss),
      operations: Number(item.operations),
      winners: Number(item.winners),
      losers: Number(item.losers),
      breakeven: Number(item.breakeven),
      winRate: Number(item.win_rate),
      profitFactor: Number(item.profit_factor),
      costs: Number(item.costs),
      averageResult: Number(item.average_result),
      averageWinner: Number(item.average_winner),
      averageLoser: Number(item.average_loser),
      maxWinningTrade: Number(item.max_winning_trade),
      maxLosingTrade: Number(item.max_losing_trade),
      maxDrawdown: Number(item.max_drawdown),
      maxDrawdownPercent: Number(item.max_drawdown_percent),
      maxContracts: Number(item.max_contracts),
      requiredCapital: Number(item.required_capital),
      capitalReturnPercent: Number(item.capital_return_percent),
      maxEquity: Number(item.max_equity)
    })
  );

  return {
    equityCurve: equityCurve.length ? equityCurve : mockDashboardData.equityCurve,
    robots: robots.length ? robots : mockDashboardData.robots,
    trades: trades.length ? trades : mockDashboardData.trades,
    events: events.length ? events : mockDashboardData.events,
    zones: zones.length ? zones : mockDashboardData.zones,
    performanceReports: performanceReports.length
      ? performanceReports
      : mockDashboardData.performanceReports
  };
}
