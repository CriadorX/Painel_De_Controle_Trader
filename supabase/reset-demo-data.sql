truncate table
  public.trades,
  public.robots,
  public.equity_curve,
  public.market_zones,
  public.economic_events,
  public.performance_reports,
  public.trading_windows,
  public.subscription_plans
restart identity;

insert into public.robots (name, asset, status, pnl, risk, strategy) values
  ('Robo Tendencia', 'WIN', 'Rodando', 1840.75, 'Moderado', 'Breakout + pullback'),
  ('Robo Exaustao', 'WDO', 'Rodando', -320.50, 'Conservador', 'Order block reversao'),
  ('Robo Square', 'EURUSD', 'Pausado', 0, 'Baixo', 'Demanda/oferta'),
  ('Robo POC Magnet', 'WIN', 'Rodando', 925.00, 'Dinamico', 'Volume Profile');

insert into public.equity_curve (trade_date, equity) values
  ('2026-07-01', 124000),
  ('2026-07-02', 125850),
  ('2026-07-03', 124900),
  ('2026-07-04', 128700),
  ('2026-07-05', 130250),
  ('2026-07-08', 129680),
  ('2026-07-09', 132440),
  ('2026-07-10', 135120),
  ('2026-07-11', 133960),
  ('2026-07-12', 137800);

insert into public.trades (executed_at, asset, side, entry_price, exit_price, result, points) values
  ('2026-07-04 09:12:00-03', 'WINQ26', 'Compra', '131.420', '131.765', 690, '+345 pts'),
  ('2026-07-04 10:08:00-03', 'WDOQ26', 'Venda', '5.487,50', '5.481,00', 650, '+6,5 pts'),
  ('2026-07-04 11:31:00-03', 'EURUSD', 'Compra', '1.08210', '1.08080', -130, '-13 pips'),
  ('2026-07-04 12:44:00-03', 'WINQ26', 'Venda', '132.010', '131.720', 580, '+290 pts'),
  ('2026-07-04 14:02:00-03', 'WDOQ26', 'Compra', '5.472,00', '5.475,50', 350, '+3,5 pts');

insert into public.market_zones (title, price_range, bias, tone) values
  ('Demanda WIN', '130.850 - 131.050', 'Compra em pullback', 'profit'),
  ('Oferta WDO', '5.492,00 - 5.498,50', 'Venda em rejeicao', 'loss'),
  ('POC Intraday', '131.620', 'Atracao em lateralizacao', 'warning');

insert into public.economic_events (event_time, title, impact, market) values
  ('09:30', 'Payroll EUA', 'Alto', 'USD, Indices'),
  ('11:00', 'PMI Servicos', 'Medio', 'EUR'),
  ('15:00', 'Discurso FOMC', 'Alto', 'Global');

insert into public.performance_reports
  (
    robot_name,
    asset,
    report_date,
    net_result,
    total_result,
    gross_profit,
    gross_loss,
    operations,
    winners,
    losers,
    breakeven,
    win_rate,
    profit_factor,
    costs,
    average_result,
    average_winner,
    average_loser,
    max_winning_trade,
    max_losing_trade,
    max_drawdown,
    max_drawdown_percent,
    max_contracts,
    required_capital,
    capital_return_percent,
    max_equity
  )
values
  ('AMANTE_VICIADO1', 'WINQ', 'Ontem', 2952.50, 3026.00, 3041.00, -15.00, 29, 28, 1, 0, 96.55, 202.73, -73.50, 101.81, 108.61, -15.00, 770.00, -15.00, -15.00, 0.51, 36, 1266538.00, 0.23, 3041.00),
  ('AMANTE_VICIADO3', 'WINQ', 'Ontem', 7883.50, 8130.00, 8865.00, -735.00, 19, 18, 1, 0, 94.74, 12.06, -246.50, 414.92, 492.50, -735.00, 1461.00, -735.00, -735.00, 9.32, 72, 2546007.00, 0.31, 8865.00),
  ('AMANTE_VICIADO4', 'WDOQ', 'Ontem', 595.00, 595.00, 665.00, -70.00, 11, 10, 1, 0, 90.91, 9.50, 0.00, 54.09, 66.50, -70.00, 125.00, -70.00, -70.00, 11.76, 4, 0.00, 0.00, 665.00);

insert into public.trading_windows
  (robot_name, asset, start_time, end_time, action, confidence, reason, observed_result)
values
  ('AMANTE_VICIADO1', 'WINQ', '09:00', '09:55', 'Ligar', 72, 'Inicio positivo, mas antes da janela de drawdown forte.', 789.00),
  ('AMANTE_VICIADO1', 'WINQ', '10:05', '10:45', 'Pausar', 91, 'Print mostra maior regiao de queda e drawdown nesse intervalo.', -2210.00),
  ('AMANTE_VICIADO1', 'WINQ', '10:45', '17:45', 'Ligar', 88, 'Recuperacao forte e curva mais estavel ate o fechamento.', 2952.50),
  ('AMANTE_VICIADO3', 'WINQ', '10:05', '10:45', 'Pausar', 90, 'Mesmo padrao de drawdown do WIN no meio da manha.', -4360.00),
  ('AMANTE_VICIADO3', 'WINQ', '10:50', '16:20', 'Ligar', 86, 'Melhor rampa de crescimento do dia, com alta taxa de acerto.', 8130.00),
  ('AMANTE_VICIADO3', 'WINQ', '16:20', '16:55', 'Observar', 68, 'Volatilidade e recuo antes da retomada final.', -735.00),
  ('AMANTE_VICIADO4', 'WDOQ', '09:20', '10:25', 'Ligar', 70, 'Bloco inicial positivo, mas com mais oscilacao.', 340.00),
  ('AMANTE_VICIADO4', 'WDOQ', '10:25', '11:00', 'Pausar', 76, 'Regiao de perda de eficiencia antes do rompimento positivo.', -70.00),
  ('AMANTE_VICIADO4', 'WDOQ', '11:00', '13:40', 'Ligar', 82, 'Melhor trecho da curva de patrimonio do WDO.', 595.00),
  ('AMANTE_VICIADO4', 'WDOQ', '13:40', '17:45', 'Desligar', 64, 'Curva fica lateralizada; melhor preservar o lucro do dia.', 0.00);

insert into public.subscription_plans
  (robot_name, asset, plan_name, monthly_price, description, pix_url, card_url, status)
values
  ('AMANTE_VICIADO1', 'WINQ', 'WIN Conservador', 197.00, 'Acesso mensal ao robo com janelas operacionais recomendadas.', '#', '#', 'Em configuracao'),
  ('AMANTE_VICIADO3', 'WINQ', 'WIN Performance', 297.00, 'Plano para operar WIN com acompanhamento de performance.', '#', '#', 'Em configuracao'),
  ('AMANTE_VICIADO4', 'WDOQ', 'WDO Intraday', 197.00, 'Plano mensal focado no robo de dolar com controle de horario.', '#', '#', 'Em configuracao');
