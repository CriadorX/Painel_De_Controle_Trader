"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bot,
  CalendarDays,
  ChevronDown,
  Clock3,
  CreditCard,
  Download,
  FileDown,
  FolderOpen,
  Gauge,
  LineChart,
  Lock,
  Menu,
  PanelLeft,
  PauseCircle,
  PlayCircle,
  Power,
  QrCode,
  Shield,
  Settings2,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  WalletCards
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { mockDashboardData } from "@/lib/mock-data";
import { getDashboardData, isSupabaseConfigured } from "@/lib/supabase";
import type { DashboardData } from "@/lib/types";
import { cn } from "@/lib/utils";

const menu = [
  { label: "Visao Geral", icon: BarChart3, href: "#overview" },
  { label: "Meus Robos", icon: Bot, href: "#robots" },
  { label: "Relatorios", icon: LineChart, href: "#reports" },
  { label: "Horarios", icon: Clock3, href: "#windows" },
  { label: "Risco", icon: ShieldCheck, href: "#risk" },
  { label: "Assinaturas", icon: CreditCard, href: "#plans" },
  { label: "Calendario", icon: CalendarDays, href: "#calendar" }
];

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL"
});

function MetricCard({
  label,
  value,
  detail,
  icon: Icon,
  variant = "neutral"
}: {
  label: string;
  value: string;
  detail: string;
  icon: typeof Activity;
  variant?: "profit" | "loss" | "neutral";
}) {
  return (
    <article className="rounded-lg border border-white/10 bg-graphite-850 p-4 shadow-glow">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-slate-400">{label}</span>
        <span
          className={cn(
            "grid h-9 w-9 place-items-center rounded-md border",
            variant === "profit" && "border-profit/30 bg-profit/10 text-profit",
            variant === "loss" && "border-loss/30 bg-loss/10 text-loss",
            variant === "neutral" && "border-white/10 bg-white/5 text-slate-200"
          )}
        >
          <Icon size={18} />
        </span>
      </div>
      <strong className="mt-4 block text-2xl font-semibold tracking-tight text-white">
        {value}
      </strong>
      <p className="mt-2 text-xs text-slate-500">{detail}</p>
    </article>
  );
}

function StatusPill({ status }: { status: string }) {
  const active = status === "Rodando";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        active
          ? "border-profit/30 bg-profit/10 text-profit"
          : "border-warning/30 bg-warning/10 text-warning"
      )}
    >
      {active ? <PlayCircle size={14} /> : <PauseCircle size={14} />}
      {status}
    </span>
  );
}

function Pnl({ value }: { value: number }) {
  const positive = value >= 0;

  return (
    <span className={cn("font-semibold", positive ? "text-profit" : "text-loss")}>
      {positive ? "+" : ""}
      {currency.format(value)}
    </span>
  );
}

function ActionBadge({ action }: { action: string }) {
  const Icon = action === "Ligar" ? PlayCircle : action === "Pausar" ? PauseCircle : Power;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        action === "Ligar" && "border-profit/30 bg-profit/10 text-profit",
        action === "Pausar" && "border-warning/30 bg-warning/10 text-warning",
        action === "Desligar" && "border-loss/30 bg-loss/10 text-loss",
        action === "Observar" && "border-white/10 bg-white/5 text-slate-300"
      )}
    >
      <Icon size={14} />
      {action}
    </span>
  );
}

function DownloadStatus({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em]",
        status === "Liberado" && "border-profit/30 bg-profit/10 text-profit",
        status === "Beta" && "border-warning/30 bg-warning/10 text-warning",
        status === "Bloqueado" && "border-white/10 bg-white/5 text-slate-500"
      )}
    >
      {status}
    </span>
  );
}

export default function DashboardPage() {
  const [dashboardData, setDashboardData] =
    useState<DashboardData>(mockDashboardData);
  const [dataSource, setDataSource] = useState(
    isSupabaseConfigured ? "Supabase" : "Demo local"
  );

  useEffect(() => {
    let active = true;

    getDashboardData()
      .then((data) => {
        if (!active) {
          return;
        }

        setDashboardData(data);
        setDataSource(isSupabaseConfigured ? "Supabase" : "Demo local");
      })
      .catch(() => {
        if (!active) {
          return;
        }

        setDashboardData(mockDashboardData);
        setDataSource("Demo local");
      });

    return () => {
      active = false;
    };
  }, []);

  const {
    equityCurve,
    robots,
    trades,
    events,
    zones,
    performanceReports,
    tradingWindows,
    subscriptionPlans,
    marketTickers,
    downloadFiles
  } = dashboardData;
  const tickerLoop = [...marketTickers, ...marketTickers];
  const totalNetResult = performanceReports.reduce(
    (total, report) => total + report.netResult,
    0
  );
  const grossProfit = performanceReports.reduce(
    (total, report) => total + report.grossProfit,
    0
  );
  const grossLoss = Math.abs(
    performanceReports.reduce((total, report) => total + report.grossLoss, 0)
  );
  const totalOperations = performanceReports.reduce(
    (total, report) => total + report.operations,
    0
  );
  const weightedWinRate =
    totalOperations > 0
      ? performanceReports.reduce(
          (total, report) => total + report.winRate * report.operations,
          0
        ) / totalOperations
      : 0;
  const profitFactor = performanceReports.length
    ? performanceReports.reduce((total, report) => total + report.profitFactor, 0) /
      performanceReports.length
    : grossLoss > 0
      ? grossProfit / grossLoss
      : grossProfit;
  const maxDrawdownReport = performanceReports.reduce(
    (maxReport, report) =>
      report.maxDrawdownPercent > maxReport.maxDrawdownPercent ? report : maxReport,
    performanceReports[0] ?? {
      maxDrawdown: -2500,
      maxDrawdownPercent: 4.72,
      robotName: "Limite de risco"
    }
  );

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(34,245,141,0.08),transparent_28%),linear-gradient(135deg,#07090c_0%,#0b0f14_48%,#050608_100%)] text-slate-100">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 shrink-0 border-r border-white/10 bg-black/35 px-5 py-6 backdrop-blur xl:block">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-lg border border-profit/30 bg-profit/10 text-profit">
              <Activity size={22} />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">LicitaDigitalTech</p>
              <p className="text-xs text-slate-500">Trading Intelligence Desk</p>
            </div>
          </div>

          <nav className="mt-9 space-y-1">
            {menu.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition hover:bg-white/7 hover:text-white",
                  index === 0
                    ? "border border-profit/20 bg-profit/10 text-profit"
                    : "text-slate-400"
                )}
              >
                <item.icon size={18} />
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-10 rounded-lg border border-white/10 bg-graphite-900 p-4">
            <div className="flex items-center gap-2 text-sm font-medium text-white">
              <Lock size={16} className="text-profit" />
              Modo Institucional
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-500">
              Controle de risco ativo com pausa automatica antes de noticias de alto
              impacto.
            </p>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <div className="sticky top-0 z-30 border-b border-white/10 bg-black/80 backdrop-blur">
            <div className="flex h-9 items-center overflow-hidden">
              <div className="market-tape flex min-w-max items-center gap-3 px-4">
                {tickerLoop.map((ticker, index) => (
                  <div
                    key={`${ticker.symbol}-${index}`}
                    className="flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs"
                  >
                    <span className="font-mono font-semibold text-white">
                      {ticker.symbol}
                    </span>
                    <span className="text-slate-500">{ticker.name}</span>
                    <span
                      className={cn(
                        "font-mono",
                        ticker.tone === "positive" && "text-profit",
                        ticker.tone === "negative" && "text-loss",
                        ticker.tone === "warning" && "text-warning",
                        ticker.tone === "neutral" && "text-slate-300"
                      )}
                    >
                      {ticker.lastPrice}
                    </span>
                    <span
                      className={cn(
                        "font-mono",
                        ticker.changePercent > 0 && "text-profit",
                        ticker.changePercent < 0 && "text-loss",
                        ticker.changePercent === 0 && "text-slate-500"
                      )}
                    >
                      {ticker.changePercent > 0 ? "+" : ""}
                      {ticker.changePercent.toFixed(2).replace(".", ",")}%
                    </span>
                    <span className="text-slate-500">{ticker.bias}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <header className="sticky top-9 z-20 border-b border-white/10 bg-graphite-950/85 px-4 py-4 backdrop-blur md:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button className="grid h-10 w-10 place-items-center rounded-md border border-white/10 bg-white/5 text-slate-300 xl:hidden">
                  <Menu size={20} />
                </button>
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-profit">
                    Monitoramento em tempo real
                  </p>
                  <h1 className="mt-1 text-xl font-semibold text-white md:text-2xl">
                    Dashboard de Robos de Trading
                  </h1>
                  <p className="mt-1 text-xs text-slate-500">
                    Fonte de dados: {dataSource}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="hidden h-10 items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 text-sm text-slate-300 transition hover:bg-white/10 sm:flex">
                  Mesa B3
                  <ChevronDown size={16} />
                </button>
                <button className="inline-flex h-10 items-center gap-2 rounded-md border border-profit/30 bg-profit px-3 text-sm font-semibold text-black transition hover:bg-profit/90">
                  <Download size={16} />
                  Exportar
                </button>
              </div>
            </div>
          </header>

          <div className="space-y-6 px-4 py-6 md:px-8">
            <section id="overview" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <MetricCard
                label="Lucro Liquido Total"
                value={`${totalNetResult >= 0 ? "+" : ""}${currency.format(
                  totalNetResult
                )}`}
                detail={`${performanceReports.length} relatorios importados`}
                icon={WalletCards}
                variant="profit"
              />
              <MetricCard
                label="Drawdown Maximo"
                value={`-${maxDrawdownReport.maxDrawdownPercent
                  .toFixed(2)
                  .replace(".", ",")}%`}
                detail={`${maxDrawdownReport.robotName} - ${currency.format(
                  maxDrawdownReport.maxDrawdown
                )}`}
                icon={TrendingDown}
                variant="loss"
              />
              <MetricCard
                label="Taxa de Acerto"
                value={`${weightedWinRate.toFixed(2).replace(".", ",")}%`}
                detail={`${totalOperations} operacoes analisadas`}
                icon={Gauge}
              />
              <MetricCard
                label="Profit Factor"
                value={profitFactor.toFixed(2).replace(".", ",")}
                detail="Lucro bruto / prejuizo bruto"
                icon={TrendingUp}
                variant="profit"
              />
            </section>

            <section className="grid gap-6 xl:grid-cols-[minmax(0,1.65fr)_minmax(320px,0.85fr)]">
              <article className="rounded-lg border border-white/10 bg-graphite-850 p-4 md:p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-base font-semibold text-white">
                      Curva de Capital
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Evolucao consolidada do patrimonio operado pelos algoritmos.
                    </p>
                  </div>
                  <span className="rounded-md border border-profit/20 bg-profit/10 px-2.5 py-1 text-xs font-medium text-profit">
                    Equity +11,1%
                  </span>
                </div>
                <div className="mt-6 h-[320px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={equityCurve} margin={{ left: 0, right: 10 }}>
                      <defs>
                        <linearGradient id="equity" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#22f58d" stopOpacity={0.28} />
                          <stop offset="95%" stopColor="#22f58d" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid stroke="#22303b" strokeDasharray="3 3" />
                      <XAxis dataKey="day" stroke="#64748b" tickLine={false} axisLine={false} />
                      <YAxis
                        stroke="#64748b"
                        tickLine={false}
                        axisLine={false}
                        domain={["dataMin - 5000", "dataMax + 5000"]}
                        tickFormatter={(value) => `${Number(value) / 1000}k`}
                      />
                      <Tooltip
                        contentStyle={{
                          background: "#0b0f14",
                          border: "1px solid rgba(255,255,255,0.12)",
                          borderRadius: 8,
                          color: "#fff"
                        }}
                        formatter={(value) => currency.format(Number(value))}
                      />
                      <Area
                        type="monotone"
                        dataKey="equity"
                        stroke="#22f58d"
                        strokeWidth={3}
                        fill="url(#equity)"
                        isAnimationActive={false}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </article>

              <article id="risk" className="rounded-lg border border-white/10 bg-graphite-850 p-4 md:p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-semibold text-white">
                      Regioes de Mercado
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Liquidez, estrutura e zonas operacionais.
                    </p>
                  </div>
                  <PanelLeft size={18} className="text-slate-500" />
                </div>
                <div className="mt-5 space-y-3">
                  {zones.map((zone) => (
                    <div key={zone.title} className="rounded-md border border-white/10 bg-black/20 p-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-medium text-white">{zone.title}</span>
                        <span
                          className={cn(
                            "h-2.5 w-2.5 rounded-full",
                            zone.tone === "profit" && "bg-profit shadow-glow",
                            zone.tone === "loss" && "bg-loss shadow-danger",
                            zone.tone === "warning" && "bg-warning"
                          )}
                        />
                      </div>
                      <p className="mt-2 font-mono text-sm text-slate-300">{zone.range}</p>
                      <p className="mt-1 text-xs text-slate-500">{zone.bias}</p>
                    </div>
                  ))}
                </div>
              </article>
            </section>

            <section className="rounded-lg border border-white/10 bg-graphite-850 p-4 md:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold text-white">
                    Relatorios de Performance Importados
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Consolidado extraido dos prints de resultado dos robos.
                  </p>
                </div>
                <span className="rounded-md border border-profit/20 bg-profit/10 px-2.5 py-1 text-xs font-medium text-profit">
                  {performanceReports.length} importados
                </span>
              </div>
              <div className="mt-5 grid gap-3 xl:grid-cols-3">
                {performanceReports.map((report) => (
                  <article
                    key={`${report.robotName}-${report.asset}-${report.reportDate}`}
                    className="rounded-lg border border-white/10 bg-black/20 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-white">{report.robotName}</h3>
                        <p className="mt-1 font-mono text-sm text-slate-500">
                          {report.asset} - {report.reportDate}
                        </p>
                      </div>
                      <Pnl value={report.netResult} />
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-xs text-slate-500">Operacoes</p>
                        <p className="mt-1 text-slate-200">{report.operations}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Vencedoras</p>
                        <p className="mt-1 text-profit">
                          {report.winners}/{report.operations} -{" "}
                          {report.winRate.toFixed(2).replace(".", ",")}%
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Profit Factor</p>
                        <p className="mt-1 text-slate-200">
                          {report.profitFactor.toFixed(2).replace(".", ",")}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Drawdown</p>
                        <p className="mt-1 text-loss">
                          {currency.format(report.maxDrawdown)} -{" "}
                          {report.maxDrawdownPercent.toFixed(2).replace(".", ",")}%
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Lucro Bruto</p>
                        <p className="mt-1 text-profit">
                          {currency.format(report.grossProfit)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Prejuizo Bruto</p>
                        <p className="mt-1 text-loss">
                          {currency.format(report.grossLoss)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Maior Gain</p>
                        <p className="mt-1 text-profit">
                          {currency.format(report.maxWinningTrade)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Maior Loss</p>
                        <p className="mt-1 text-loss">
                          {currency.format(report.maxLosingTrade)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Contratos Max.</p>
                        <p className="mt-1 text-slate-200">{report.maxContracts}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Retorno Capital</p>
                        <p className="mt-1 text-slate-200">
                          {report.capitalReturnPercent.toFixed(2).replace(".", ",")}%
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section id="windows" className="rounded-lg border border-white/10 bg-graphite-850 p-4 md:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold text-white">
                    Janelas Operacionais dos Robos
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Catalogo inicial dos horarios em que cada robo deve ligar,
                    pausar, observar ou desligar.
                  </p>
                </div>
                <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300">
                  Baseado nos prints importados
                </span>
              </div>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[860px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-xs uppercase tracking-[0.16em] text-slate-500">
                      <th className="py-3 font-medium">Robo</th>
                      <th className="py-3 font-medium">Ativo</th>
                      <th className="py-3 font-medium">Horario</th>
                      <th className="py-3 font-medium">Acao</th>
                      <th className="py-3 font-medium">Confianca</th>
                      <th className="py-3 font-medium">Motivo</th>
                      <th className="py-3 text-right font-medium">Resultado Obs.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tradingWindows.map((window) => (
                      <tr
                        key={`${window.robotName}-${window.startTime}-${window.endTime}`}
                        className="border-b border-white/5"
                      >
                        <td className="py-3 font-medium text-white">
                          {window.robotName}
                        </td>
                        <td className="py-3 font-mono text-slate-300">
                          {window.asset}
                        </td>
                        <td className="py-3 font-mono text-slate-300">
                          {window.startTime} - {window.endTime}
                        </td>
                        <td className="py-3">
                          <ActionBadge action={window.action} />
                        </td>
                        <td className="py-3 text-slate-300">{window.confidence}%</td>
                        <td className="max-w-[360px] py-3 text-slate-500">
                          {window.reason}
                        </td>
                        <td className="py-3 text-right">
                          <Pnl value={window.observedResult} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section id="robots" className="rounded-lg border border-white/10 bg-graphite-850 p-4 md:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold text-white">Meus Robos</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Status operacional e PnL diario por algoritmo.
                  </p>
                </div>
                <button className="inline-flex h-9 items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 text-sm text-slate-300">
                  <Settings2 size={16} />
                  Parametros
                </button>
              </div>
              <div className="mt-5 grid gap-3 lg:grid-cols-2">
                {robots.map((robot) => (
                  <article key={robot.name} className="rounded-lg border border-white/10 bg-black/20 p-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-white">{robot.name}</h3>
                        <p className="mt-1 text-sm text-slate-500">{robot.strategy}</p>
                      </div>
                      <StatusPill status={robot.status} />
                    </div>
                    <div className="mt-5 grid grid-cols-3 gap-3 text-sm">
                      <div>
                        <p className="text-xs text-slate-500">Ativo</p>
                        <p className="mt-1 font-mono text-slate-200">{robot.asset}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Risco</p>
                        <p className="mt-1 text-slate-200">{robot.risk}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">PnL dia</p>
                        <p className="mt-1">
                          <Pnl value={robot.pnl} />
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section id="plans" className="rounded-lg border border-white/10 bg-graphite-850 p-4 md:p-5">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-warning">
                    Mercado Pago + Area de Downloads
                  </p>
                  <h2 className="mt-2 text-xl font-semibold text-white">
                    Assinaturas e Arquivos dos Robos
                  </h2>
                  <p className="mt-1 max-w-3xl text-sm text-slate-500">
                    Venda mensalidades por Pix ou cartao e libere arquivos .psf,
                    .pfs, .profit ou .zip para assinantes ativos.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-md border border-profit/20 bg-profit/10 px-3 py-1.5 text-xs font-semibold text-profit">
                  <Shield size={15} />
                  Liberacao apos confirmacao
                </span>
              </div>

              <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(340px,0.75fr)]">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-semibold text-white">
                      Planos Disponiveis
                    </h3>
                    <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-400">
                      BRL / MES
                    </span>
                  </div>

                  <div className="grid gap-3 lg:grid-cols-3">
                    {subscriptionPlans.map((plan, index) => (
                      <article
                        key={`${plan.robotName}-${plan.planName}`}
                        className={cn(
                          "relative overflow-hidden rounded-lg border bg-black/25 p-4",
                          index === 1
                            ? "border-warning/40 shadow-[0_0_28px_rgba(255,209,102,0.08)]"
                            : "border-white/10",
                          plan.status === "Ativo" && "border-profit/40 bg-profit/5"
                        )}
                      >
                        {index === 1 && (
                          <span className="absolute right-0 top-0 rounded-bl-md bg-warning px-2 py-1 text-[10px] font-bold uppercase text-black">
                            Popular
                          </span>
                        )}
                        <div className="relative z-10">
                          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                            {plan.asset}
                          </p>
                          <h4 className="mt-2 text-lg font-semibold text-white">
                            {plan.planName}
                          </h4>
                          <p className="mt-1 font-mono text-xs text-slate-500">
                            {plan.robotName}
                          </p>
                          <strong className="mt-5 block text-3xl font-semibold text-white">
                            {currency.format(plan.monthlyPrice)}
                            <span className="text-sm font-normal text-slate-500">/mes</span>
                          </strong>
                          <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-500">
                            {plan.description}
                          </p>
                          <div className="mt-4 space-y-2 text-xs text-slate-400">
                            <div className="flex items-center justify-between border-b border-white/5 pb-2">
                              <span>Arquivo Profit</span>
                              <span className="font-mono text-slate-200">.psf</span>
                            </div>
                            <div className="flex items-center justify-between border-b border-white/5 pb-2">
                              <span>Janelas operacionais</span>
                              <span className="text-profit">Incluido</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span>Status</span>
                              <span
                                className={cn(
                                  "font-medium",
                                  plan.status === "Ativo" ? "text-profit" : "text-warning"
                                )}
                              >
                                {plan.status}
                              </span>
                            </div>
                          </div>
                          <div className="mt-5 grid grid-cols-2 gap-2">
                            <a
                              href={plan.pixUrl}
                              className={cn(
                                "inline-flex h-10 items-center justify-center gap-2 rounded-md border px-3 text-sm font-semibold",
                                plan.pixUrl === "#"
                                  ? "pointer-events-none border-white/10 bg-white/5 text-slate-500"
                                  : "border-profit/30 bg-profit text-black"
                              )}
                            >
                              <QrCode size={16} />
                              Pix
                            </a>
                            <a
                              href={plan.cardUrl}
                              className={cn(
                                "inline-flex h-10 items-center justify-center gap-2 rounded-md border px-3 text-sm font-semibold",
                                plan.cardUrl === "#"
                                  ? "pointer-events-none border-white/10 bg-white/5 text-slate-500"
                                  : "border-white/10 bg-white/10 text-white"
                              )}
                            >
                              <CreditCard size={16} />
                              Cartao
                            </a>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>

                  <div className="rounded-lg border border-white/10 bg-black/20 p-4">
                    <div className="flex items-start gap-3">
                      <CreditCard size={18} className="mt-1 text-[#009ee3]" />
                      <div>
                        <h4 className="font-semibold text-white">
                          Checkout via Mercado Pago
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-slate-500">
                          Transacoes seguras. O cliente assina via Pix ou cartao e,
                          apos confirmacao, o arquivo do robo pode ser liberado na
                          area de downloads.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <aside className="rounded-lg border border-white/10 bg-black/25">
                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <FolderOpen size={18} className="text-profit" />
                      <h3 className="font-semibold text-white">Area de Downloads</h3>
                    </div>
                    <span className="rounded bg-white/5 px-2 py-1 font-mono text-xs text-slate-400">
                      .psf
                    </span>
                  </div>
                  <div className="space-y-2 p-3">
                    {downloadFiles.map((file) => (
                      <article
                        key={`${file.robotName}-${file.fileName}`}
                        className="flex items-center gap-3 rounded-md border border-white/10 bg-graphite-900 p-3"
                      >
                        <div
                          className={cn(
                            "grid h-10 w-10 shrink-0 place-items-center rounded-md border",
                            file.status === "Liberado"
                              ? "border-profit/30 bg-profit/10 text-profit"
                              : file.status === "Beta"
                                ? "border-warning/30 bg-warning/10 text-warning"
                                : "border-white/10 bg-white/5 text-slate-500"
                          )}
                        >
                          {file.status === "Bloqueado" ? (
                            <Lock size={18} />
                          ) : (
                            <FileDown size={18} />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-mono text-sm text-white">
                            {file.fileName}
                          </p>
                          <div className="mt-1 flex flex-wrap items-center gap-2">
                            <DownloadStatus status={file.status} />
                            <span className="font-mono text-[11px] text-slate-500">
                              {file.fileSize}
                            </span>
                            <span className="text-[11px] text-slate-500">
                              {file.requiredPlan}
                            </span>
                          </div>
                        </div>
                        <a
                          href={file.downloadUrl}
                          className={cn(
                            "grid h-9 w-9 shrink-0 place-items-center rounded-md border",
                            file.downloadUrl === "#" || file.status === "Bloqueado"
                              ? "pointer-events-none border-white/10 bg-white/5 text-slate-600"
                              : "border-profit/30 bg-profit text-black"
                          )}
                          aria-label={`Baixar ${file.fileName}`}
                        >
                          <Download size={16} />
                        </a>
                      </article>
                    ))}
                  </div>
                  <div className="border-t border-white/10 px-4 py-3">
                    <p className="text-center text-xs leading-5 text-slate-500">
                      Para instalar, importe o arquivo na plataforma Profit/Nelogica
                      conforme o formato do robo.
                    </p>
                  </div>
                </aside>
              </div>
            </section>

            <section id="reports" className="rounded-lg border border-white/10 bg-graphite-850 p-4 md:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold text-white">
                    Relatorios de Operacoes
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Historico detalhado de trades executados pelos robos.
                  </p>
                </div>
                <button className="inline-flex h-9 items-center gap-2 rounded-md border border-profit/30 bg-profit/10 px-3 text-sm font-medium text-profit">
                  <Download size={16} />
                  CSV / Excel
                </button>
              </div>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[780px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-xs uppercase tracking-[0.16em] text-slate-500">
                      <th className="py-3 font-medium">Data/Hora</th>
                      <th className="py-3 font-medium">Ativo</th>
                      <th className="py-3 font-medium">Tipo</th>
                      <th className="py-3 font-medium">Entrada</th>
                      <th className="py-3 font-medium">Saida</th>
                      <th className="py-3 text-right font-medium">Resultado</th>
                      <th className="py-3 text-right font-medium">Pontos/Pips</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trades.map((trade) => (
                      <tr key={`${trade.time}-${trade.asset}`} className="border-b border-white/5">
                        <td className="py-3 text-slate-300">{trade.time}</td>
                        <td className="py-3 font-mono text-slate-200">{trade.asset}</td>
                        <td className="py-3">
                          <span
                            className={cn(
                              "rounded-full px-2.5 py-1 text-xs font-medium",
                              trade.side === "Compra"
                                ? "bg-profit/10 text-profit"
                                : "bg-loss/10 text-loss"
                            )}
                          >
                            {trade.side}
                          </span>
                        </td>
                        <td className="py-3 font-mono text-slate-300">{trade.entry}</td>
                        <td className="py-3 font-mono text-slate-300">{trade.exit}</td>
                        <td className="py-3 text-right">
                          <Pnl value={trade.result} />
                        </td>
                        <td
                          className={cn(
                            "py-3 text-right font-mono",
                            trade.result >= 0 ? "text-profit" : "text-loss"
                          )}
                        >
                          {trade.points}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section id="calendar" className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
              <article className="rounded-lg border border-white/10 bg-graphite-850 p-4 md:p-5">
                <div className="flex items-center gap-2">
                  <AlertTriangle size={18} className="text-warning" />
                  <h2 className="text-base font-semibold text-white">
                    Calendario Economico
                  </h2>
                </div>
                <div className="mt-5 grid gap-3 md:grid-cols-3">
                  {events.map((event) => (
                    <div key={event.title} className="rounded-md border border-white/10 bg-black/20 p-3">
                      <p className="font-mono text-sm text-slate-300">{event.time}</p>
                      <p className="mt-2 font-medium text-white">{event.title}</p>
                      <div className="mt-3 flex items-center justify-between text-xs">
                        <span className="text-slate-500">{event.market}</span>
                        <span
                          className={cn(
                            "rounded-full px-2 py-0.5 font-medium",
                            event.impact === "Alto"
                              ? "bg-loss/10 text-loss"
                              : "bg-warning/10 text-warning"
                          )}
                        >
                          {event.impact}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              <article className="rounded-lg border border-white/10 bg-graphite-850 p-4 md:p-5">
                <h2 className="text-base font-semibold text-white">Regras de Pausa</h2>
                <div className="mt-4 space-y-3 text-sm text-slate-300">
                  <div className="flex items-center justify-between gap-3 rounded-md bg-black/20 px-3 py-2">
                    <span>15 min antes de eventos 3 estrelas</span>
                    <span className="text-profit">Ativo</span>
                  </div>
                  <div className="flex items-center justify-between gap-3 rounded-md bg-black/20 px-3 py-2">
                    <span>Spread maximo WDO</span>
                    <span className="font-mono text-slate-200">1,5 pts</span>
                  </div>
                  <div className="flex items-center justify-between gap-3 rounded-md bg-black/20 px-3 py-2">
                    <span>Perda diaria maxima</span>
                    <span className="font-mono text-loss">R$ 2.500</span>
                  </div>
                </div>
              </article>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}
