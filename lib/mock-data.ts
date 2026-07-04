import type { DashboardData } from "@/lib/types";

export const mockDashboardData: DashboardData = {
  marketTickers: [
    {
      symbol: "WIN",
      name: "Mini Indice",
      lastPrice: "Abertura B3",
      changePercent: 0,
      tone: "warning",
      bias: "Prioridade para robos AMANTE_VICIADO1/3",
      priority: 1
    },
    {
      symbol: "WDO",
      name: "Mini Dolar",
      lastPrice: "Abertura B3",
      changePercent: 0,
      tone: "warning",
      bias: "Monitorar 10:25-11:00",
      priority: 2
    },
    {
      symbol: "IBOV",
      name: "Ibovespa",
      lastPrice: "Fechado",
      changePercent: 0,
      tone: "neutral",
      bias: "Referencia macro para WIN",
      priority: 3
    },
    {
      symbol: "DOL",
      name: "Dolar Futuro",
      lastPrice: "Fechado",
      changePercent: 0,
      tone: "neutral",
      bias: "Referencia macro para WDO",
      priority: 4
    },
    {
      symbol: "SPX",
      name: "S&P 500",
      lastPrice: "Exterior",
      changePercent: 0,
      tone: "neutral",
      bias: "Risco global",
      priority: 5
    },
    {
      symbol: "NASDAQ",
      name: "Nasdaq",
      lastPrice: "Exterior",
      changePercent: 0,
      tone: "neutral",
      bias: "Tecnologia e apetite a risco",
      priority: 6
    },
    {
      symbol: "BTC",
      name: "Bitcoin",
      lastPrice: "24/7",
      changePercent: 0,
      tone: "neutral",
      bias: "Sentimento de risco",
      priority: 7
    }
  ],
  equityCurve: [
    { day: "01 Jul", equity: 124000 },
    { day: "02 Jul", equity: 125850 },
    { day: "03 Jul", equity: 124900 },
    { day: "04 Jul", equity: 128700 },
    { day: "05 Jul", equity: 130250 },
    { day: "08 Jul", equity: 129680 },
    { day: "09 Jul", equity: 132440 },
    { day: "10 Jul", equity: 135120 },
    { day: "11 Jul", equity: 133960 },
    { day: "12 Jul", equity: 137800 }
  ],
  robots: [
    {
      name: "Robo Tendencia",
      asset: "WIN",
      status: "Rodando",
      pnl: 1840.75,
      risk: "Moderado",
      strategy: "Breakout + pullback"
    },
    {
      name: "Robo Exaustao",
      asset: "WDO",
      status: "Rodando",
      pnl: -320.5,
      risk: "Conservador",
      strategy: "Order block reversao"
    },
    {
      name: "Robo Square",
      asset: "EURUSD",
      status: "Pausado",
      pnl: 0,
      risk: "Baixo",
      strategy: "Demanda/oferta"
    },
    {
      name: "Robo POC Magnet",
      asset: "WIN",
      status: "Rodando",
      pnl: 925,
      risk: "Dinamico",
      strategy: "Volume Profile"
    }
  ],
  trades: [
    {
      time: "04/07/2026 09:12",
      asset: "WINQ26",
      side: "Compra",
      entry: "131.420",
      exit: "131.765",
      result: 690,
      points: "+345 pts"
    },
    {
      time: "04/07/2026 10:08",
      asset: "WDOQ26",
      side: "Venda",
      entry: "5.487,50",
      exit: "5.481,00",
      result: 650,
      points: "+6,5 pts"
    },
    {
      time: "04/07/2026 11:31",
      asset: "EURUSD",
      side: "Compra",
      entry: "1.08210",
      exit: "1.08080",
      result: -130,
      points: "-13 pips"
    },
    {
      time: "04/07/2026 12:44",
      asset: "WINQ26",
      side: "Venda",
      entry: "132.010",
      exit: "131.720",
      result: 580,
      points: "+290 pts"
    },
    {
      time: "04/07/2026 14:02",
      asset: "WDOQ26",
      side: "Compra",
      entry: "5.472,00",
      exit: "5.475,50",
      result: 350,
      points: "+3,5 pts"
    }
  ],
  events: [
    { time: "09:30", title: "Payroll EUA", impact: "Alto", market: "USD, Indices" },
    { time: "11:00", title: "PMI Servicos", impact: "Medio", market: "EUR" },
    { time: "15:00", title: "Discurso FOMC", impact: "Alto", market: "Global" }
  ],
  zones: [
    {
      title: "Demanda WIN",
      range: "130.850 - 131.050",
      bias: "Compra em pullback",
      tone: "profit"
    },
    {
      title: "Oferta WDO",
      range: "5.492,00 - 5.498,50",
      bias: "Venda em rejeicao",
      tone: "loss"
    },
    {
      title: "POC Intraday",
      range: "131.620",
      bias: "Atracao em lateralizacao",
      tone: "warning"
    }
  ],
  performanceReports: [
    {
      robotName: "AMANTE_VICIADO4",
      asset: "WDOQ",
      reportDate: "Ontem",
      netResult: 595,
      totalResult: 595,
      grossProfit: 665,
      grossLoss: -70,
      operations: 11,
      winners: 10,
      losers: 1,
      breakeven: 0,
      winRate: 90.91,
      profitFactor: 9.5,
      costs: 0,
      averageResult: 54.09,
      averageWinner: 66.5,
      averageLoser: -70,
      maxWinningTrade: 125,
      maxLosingTrade: -70,
      maxDrawdown: -70,
      maxDrawdownPercent: 11.76,
      maxContracts: 4,
      requiredCapital: 0,
      capitalReturnPercent: 0,
      maxEquity: 665
    },
    {
      robotName: "AMANTE_VICIADO3",
      asset: "WINQ",
      reportDate: "Ontem",
      netResult: 7883.5,
      totalResult: 8130,
      grossProfit: 8865,
      grossLoss: -735,
      operations: 19,
      winners: 18,
      losers: 1,
      breakeven: 0,
      winRate: 94.74,
      profitFactor: 12.06,
      costs: -246.5,
      averageResult: 414.92,
      averageWinner: 492.5,
      averageLoser: -735,
      maxWinningTrade: 1461,
      maxLosingTrade: -735,
      maxDrawdown: -735,
      maxDrawdownPercent: 9.32,
      maxContracts: 72,
      requiredCapital: 2546007,
      capitalReturnPercent: 0.31,
      maxEquity: 8865
    },
    {
      robotName: "AMANTE_VICIADO1",
      asset: "WINQ",
      reportDate: "Ontem",
      netResult: 2952.5,
      totalResult: 3026,
      grossProfit: 3041,
      grossLoss: -15,
      operations: 29,
      winners: 28,
      losers: 1,
      breakeven: 0,
      winRate: 96.55,
      profitFactor: 202.73,
      costs: -73.5,
      averageResult: 101.81,
      averageWinner: 108.61,
      averageLoser: -15,
      maxWinningTrade: 770,
      maxLosingTrade: -15,
      maxDrawdown: -15,
      maxDrawdownPercent: 0.51,
      maxContracts: 36,
      requiredCapital: 1266538,
      capitalReturnPercent: 0.23,
      maxEquity: 3041
    }
  ],
  tradingWindows: [
    {
      robotName: "AMANTE_VICIADO1",
      asset: "WINQ",
      startTime: "09:00",
      endTime: "09:55",
      action: "Ligar",
      confidence: 72,
      reason: "Inicio positivo, mas antes da janela de drawdown forte.",
      observedResult: 789
    },
    {
      robotName: "AMANTE_VICIADO1",
      asset: "WINQ",
      startTime: "10:05",
      endTime: "10:45",
      action: "Pausar",
      confidence: 91,
      reason: "Print mostra maior regiao de queda e drawdown nesse intervalo.",
      observedResult: -2210
    },
    {
      robotName: "AMANTE_VICIADO1",
      asset: "WINQ",
      startTime: "10:45",
      endTime: "17:45",
      action: "Ligar",
      confidence: 88,
      reason: "Recuperacao forte e curva mais estavel ate o fechamento.",
      observedResult: 2952.5
    },
    {
      robotName: "AMANTE_VICIADO3",
      asset: "WINQ",
      startTime: "10:05",
      endTime: "10:45",
      action: "Pausar",
      confidence: 90,
      reason: "Mesmo padrao de drawdown do WIN no meio da manha.",
      observedResult: -4360
    },
    {
      robotName: "AMANTE_VICIADO3",
      asset: "WINQ",
      startTime: "10:50",
      endTime: "16:20",
      action: "Ligar",
      confidence: 86,
      reason: "Melhor rampa de crescimento do dia, com alta taxa de acerto.",
      observedResult: 8130
    },
    {
      robotName: "AMANTE_VICIADO3",
      asset: "WINQ",
      startTime: "16:20",
      endTime: "16:55",
      action: "Observar",
      confidence: 68,
      reason: "Volatilidade e recuo antes da retomada final.",
      observedResult: -735
    },
    {
      robotName: "AMANTE_VICIADO4",
      asset: "WDOQ",
      startTime: "09:20",
      endTime: "10:25",
      action: "Ligar",
      confidence: 70,
      reason: "Bloco inicial positivo, mas com mais oscilacao.",
      observedResult: 340
    },
    {
      robotName: "AMANTE_VICIADO4",
      asset: "WDOQ",
      startTime: "10:25",
      endTime: "11:00",
      action: "Pausar",
      confidence: 76,
      reason: "Regiao de perda de eficiencia antes do rompimento positivo.",
      observedResult: -70
    },
    {
      robotName: "AMANTE_VICIADO4",
      asset: "WDOQ",
      startTime: "11:00",
      endTime: "13:40",
      action: "Ligar",
      confidence: 82,
      reason: "Melhor trecho da curva de patrimonio do WDO.",
      observedResult: 595
    },
    {
      robotName: "AMANTE_VICIADO4",
      asset: "WDOQ",
      startTime: "13:40",
      endTime: "17:45",
      action: "Desligar",
      confidence: 64,
      reason: "Curva fica lateralizada; melhor preservar o lucro do dia.",
      observedResult: 0
    }
  ],
  subscriptionPlans: [
    {
      robotName: "AMANTE_VICIADO1",
      asset: "WINQ",
      planName: "WIN Conservador",
      monthlyPrice: 197,
      description: "Acesso mensal ao robo com janelas operacionais recomendadas.",
      pixUrl: "#",
      cardUrl: "#",
      status: "Em configuracao"
    },
    {
      robotName: "AMANTE_VICIADO3",
      asset: "WINQ",
      planName: "WIN Performance",
      monthlyPrice: 297,
      description: "Plano para operar WIN com acompanhamento de performance.",
      pixUrl: "#",
      cardUrl: "#",
      status: "Em configuracao"
    },
    {
      robotName: "AMANTE_VICIADO4",
      asset: "WDOQ",
      planName: "WDO Intraday",
      monthlyPrice: 197,
      description: "Plano mensal focado no robo de dolar com controle de horario.",
      pixUrl: "#",
      cardUrl: "#",
      status: "Em configuracao"
    }
  ],
  downloadFiles: [
    {
      robotName: "AMANTE_VICIADO1",
      fileName: "AMANTE_VICIADO1_WINQ.psf",
      fileType: ".psf",
      fileSize: "12.4 MB",
      status: "Beta",
      downloadUrl: "#",
      requiredPlan: "WIN Conservador"
    },
    {
      robotName: "AMANTE_VICIADO3",
      fileName: "AMANTE_VICIADO3_WINQ.psf",
      fileType: ".psf",
      fileSize: "14.8 MB",
      status: "Bloqueado",
      downloadUrl: "#",
      requiredPlan: "WIN Performance"
    },
    {
      robotName: "AMANTE_VICIADO4",
      fileName: "AMANTE_VICIADO4_WDOQ.psf",
      fileType: ".psf",
      fileSize: "9.6 MB",
      status: "Bloqueado",
      downloadUrl: "#",
      requiredPlan: "WDO Intraday"
    }
  ]
};
