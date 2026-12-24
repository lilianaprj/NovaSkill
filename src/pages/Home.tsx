import { useMemo, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Clock3, Users } from 'lucide-react'
import {
  Bar,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import '../App.css'
import GridMark from '../components/GridMark'
import RecommendationDialog from '../components/RecommendationDialog'
import {
  BASE_FIVE_TWO,
  EXACT_PER_SHIFT,
  FUNNEL_STAGES,
  FUNNELS,
  MONTHS,
  RESERVE_STAFF,
  WORK,
  fmt,
  type FunnelKey,
  type MonthKey,
} from '../data'

function SectionHeading({
  label,
  title,
  description,
}: {
  label: string
  title: string
  description?: string
}) {
  return (
    <div className="section-heading">
      <div className="section-heading-label"><GridMark /><span className="mono-label">{label}</span></div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

const outsourcedFacts = [
  ['Менеджеров у подрядчика', '12'],
  ['В среднем в смене', '9,2'],
  ['Попыток звонка / менеджер / день', '96'],
  ['Сообщений / менеджер / день', '118'],
  ['Телефон с гудками', '128 мин / день'],
  ['Зафиксированная активность', '6,2 ч / день'],
]

export default function Home() {
  const [monthKey, setMonthKey] = useState<MonthKey>('august')
  const [funnelKey, setFunnelKey] = useState<FunnelKey>('hot')
  const [managers, setManagers] = useState(7)
  const [recommendationOpen, setRecommendationOpen] = useState(false)

  const month = useMemo(() => MONTHS.find((item) => item.key === monthKey) ?? MONTHS[2], [monthKey])
  const funnel = FUNNELS[funnelKey]
  const sourceVolume = funnelKey === 'warm' ? month.warm : month.hot
  const paidRate = funnel.rates[2]
  const dialogRate = funnel.rates[0]
  const paidFromDialog = (paidRate / dialogRate) * 100

  const capacity = managers * WORK.hoursPerShift
  const hoursPerManager = WORK.usefulHoursPerDay / managers
  const utilization = (WORK.usefulHoursPerDay / capacity) * 100
  const status = hoursPerManager > 7 ? 'deficit' : hoursPerManager >= 6.3 ? 'balance' : 'reserve'
  const statusTitle = { deficit: 'Дефицит', balance: 'Баланс', reserve: 'Резерв' }[status]
  const statusText = status === 'deficit'
    ? `Не хватает ${fmt(WORK.usefulHoursPerDay - capacity, 1)} ч полезной работы в день.`
    : `Свободная мощность — ${fmt(capacity - WORK.usefulHoursPerDay, 1)} ч в день, ${fmt(Math.max(0, 100 - utilization), 0)}% запаса.`

  const scrollToStaff = () => {
    setRecommendationOpen(false)
    window.setTimeout(() => document.getElementById('staff')?.scrollIntoView({ behavior: 'smooth' }), 80)
  }

  return (
    <div className="report-shell" id="top">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="NovaSkill — к началу отчёта">
          <span>NOVA</span><span className="brand-slash">/</span><span>SKILL</span>
        </a>
        <nav className="main-nav" aria-label="Разделы отчёта">
          <a href="#dynamics">Данные</a>
          <a href="#funnel">Воронка</a>
          <a href="#staff">Штат</a>
        </nav>
        <button className="topbar-action" type="button" onClick={() => setRecommendationOpen(true)}>
          К решению <ArrowUpRight size={17} />
        </button>
      </header>

      <main>
        <section className="hero section-shell" aria-labelledby="hero-title">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="mono-label hero-kicker">ЛЕНДИНГ-ОТЧЁТ · ИЮНЬ–АВГУСТ 2026</p>
              <h1 id="hero-title">Свой отдел продаж: <span>пора.</span></h1>
              <p className="hero-lead">
                Поток вырос на <strong>91,3%</strong> за три месяца, а медиана первого ответа достигла
                <strong> 8 ч 40 мин</strong>. Собственная смена вернёт управление скоростью и вечерним спросом.
              </p>
              <div className="hero-actions">
                <button className="primary-button" type="button" onClick={() => setRecommendationOpen(true)}>
                  Показать рекомендацию <ArrowRight size={19} />
                </button>
                <a className="text-link" href="#staff">Сначала расчёт штата <ArrowDown size={17} /></a>
              </div>
              <div className="decision-inline">
                <Users size={21} strokeWidth={1.6} />
                <p><strong>10 + 2 менеджера</strong><span>основной штат и резерв 20%</span></p>
              </div>
            </div>

            <div className="response-visual" aria-label="Скорость обработки и вечерний поток">
              <div className="visual-annotation annotation-top">ПЕРВОЕ КАСАНИЕ · МЕДИАНА</div>
              <div className="response-time">8<span>ч</span> 40<span>мин</span></div>
              <p>Только <strong>6%</strong> обращений получают ответ за 15 минут.</p>
              <div className="evening-diagram">
                <div className="evening-head">
                  <span className="mono-label">ДОЛЯ ПОТОКА ПО ВРЕМЕНИ</span>
                  <strong>64%</strong>
                </div>
                <div className="time-track" aria-hidden="true">
                  <span className="time-track-base" />
                  <span className="time-track-evening" />
                  <span className="time-marker marker-start">18:30</span>
                  <span className="time-marker marker-end">22:30</span>
                </div>
                <div className="time-labels"><span>00:00</span><span>12:00</span><span>24:00</span></div>
              </div>
              <div className="visual-note"><Clock3 size={17} /><span>Пиковая нагрузка запуска обычно длится 2 дня. Отдел нужен 7 дней в неделю.</span></div>
            </div>
          </div>

          <div className="period-row">
            <div>
              <span className="mono-label">ПЕРИОД НАБЛЮДЕНИЯ</span>
              <p>Выберите месяц — KPI пересчитаются</p>
            </div>
            <div className="segmented-control" role="group" aria-label="Период наблюдения">
              {MONTHS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={monthKey === item.key}
                  className={monthKey === item.key ? 'active' : ''}
                  onClick={() => setMonthKey(item.key)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="kpi-grid" aria-live="polite">
            <article className="kpi-item">
              <span className="mono-label">ТЁПЛЫЕ КОНТАКТЫ / ДЕНЬ</span>
              <strong key={`warm-${month.key}`} className="number-change">{month.warm}</strong>
              <span className="kpi-note">{month.growth === null ? 'базовая точка' : `+${fmt(month.growth, 1)}% к прошлому месяцу`}</span>
            </article>
            <article className="kpi-item">
              <span className="mono-label">ГОРЯЧИЕ ЗАЯВКИ / ДЕНЬ</span>
              <strong key={`hot-${month.key}`} className="number-change">{month.hot}</strong>
              <span className="kpi-note">пик за день — до 86 заявок</span>
            </article>
            <article className="kpi-item">
              <span className="mono-label">КОНТАКТОВ НА ЗАЯВКУ</span>
              <strong key={`ratio-${month.key}`} className="number-change">{fmt(month.warm / month.hot, 1)}</strong>
              <span className="kpi-note">в августе — 9,8 по данным CRM</span>
            </article>
            <article className="kpi-item kpi-decision">
              <span className="mono-label">РЕКОМЕНДУЕМЫЙ ШТАТ</span>
              <strong>{RESERVE_STAFF}</strong>
              <span className="kpi-note">10 основных + 2 резервных</span>
            </article>
          </div>
        </section>

        <section className="report-section section-shell" id="dynamics" aria-labelledby="dynamics-title">
          <SectionHeading
            label="ПОТОК И ТЕКУЩАЯ НАГРУЗКА"
            title="Спрос растёт быстрее, чем скорость обработки"
            description="За июнь–август тёплый поток увеличился почти вдвое. На живом запуске нагрузка становится кратно выше обычной."
          />
          <div className="dynamics-grid">
            <div className="chart-panel">
              <div className="panel-head">
                <div>
                  <span className="mono-label">ДИНАМИКА ПО ДНЯМ В СРЕДНЕМ</span>
                  <h3 id="dynamics-title">Новые контакты и горячие заявки</h3>
                </div>
                <span className="chart-selection">{month.label}</span>
              </div>
              <div className="main-chart" aria-label="График динамики обращений по месяцам">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={MONTHS} margin={{ top: 18, right: 0, left: -18, bottom: 0 }}>
                    <CartesianGrid vertical={false} stroke="#ccd6e6" strokeDasharray="2 5" />
                    <XAxis dataKey="shortLabel" axisLine={false} tickLine={false} tick={{ fill: '#343b49', fontSize: 13 }} />
                    <YAxis yAxisId="warm" axisLine={false} tickLine={false} tick={{ fill: '#596273', fontSize: 12 }} domain={[0, 200]} />
                    <YAxis yAxisId="hot" orientation="right" axisLine={false} tickLine={false} tick={{ fill: '#596273', fontSize: 12 }} domain={[0, 24]} />
                    <Tooltip
                      cursor={{ fill: '#edf2fa' }}
                      contentStyle={{ background: '#f7f8f5', border: '1px solid #9fb2d1', borderRadius: 2, color: '#171a21' }}
                      formatter={(value, name) => [fmt(Number(value)), name]}
                    />
                    <Bar yAxisId="warm" dataKey="warm" name="Тёплые контакты" barSize={54} radius={[2, 2, 0, 0]}>
                      {MONTHS.map((item) => (
                        <Cell key={item.key} fill={item.key === monthKey ? '#173f8f' : '#b9c9e2'} />
                      ))}
                    </Bar>
                    <Line yAxisId="hot" type="monotone" dataKey="hot" name="Горячие заявки" stroke="#171a21" strokeWidth={2} dot={{ r: 5, fill: '#f7f8f5', stroke: '#171a21', strokeWidth: 2 }} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
              <div className="chart-legend"><span><i className="legend-bar" />Тёплые контакты</span><span><i className="legend-line" />Горячие заявки</span></div>
            </div>

            <aside className="speed-panel" aria-label="Скорость первого касания">
              <span className="mono-label">СКОРОСТЬ ОТВЕТА</span>
              <div className="speed-primary"><strong>8 ч 40 мин</strong><span>медиана первого касания</span></div>
              <div className="speed-row"><strong>6%</strong><span>ответов за 15 минут</span></div>
              <div className="speed-row"><strong>34%</strong><span>ответов за 3 рабочих часа</span></div>
              <div className="speed-row"><strong>65%</strong><span>входящих сначала обрабатывает только автоматика</span></div>
              <p className="speed-conclusion">Горячий спрос остывает раньше, чем менеджер подключается к диалогу.</p>
            </aside>
          </div>

          <div className="launch-strip" aria-label="Показатели живых запусков">
            <div><span className="mono-label">ЖИВОЙ ЗАПУСК · СРЕДНЕЕ</span><strong>420</strong><span>новых контактов в день</span></div>
            <div><span className="mono-label">МАКСИМАЛЬНЫЙ ПИК</span><strong>690</strong><span>новых контактов в день</span></div>
            <div><span className="mono-label">ПИК ГОРЯЧИХ ЗАЯВОК</span><strong>86</strong><span>заявок за один день</span></div>
          </div>

          <div className="outsource-block">
            <div className="outsource-title">
              <span className="mono-label">ТЕКУЩИЙ ПОДРЯДЧИК</span>
              <h3>Активность есть, но её недостаточно для быстрого ответа</h3>
            </div>
            <div className="facts-grid">
              {outsourcedFacts.map(([label, value]) => (
                <div className="fact-item" key={label}><span>{label}</span><strong>{value}</strong></div>
              ))}
            </div>
          </div>
        </section>

        <section className="report-section section-shell" id="funnel" aria-labelledby="funnel-title">
          <SectionHeading
            label="ВОРОНКА ПРОДАЖ"
            title="Горячие заявки конвертируются в оплату в 6 раз лучше"
            description="Переключите тип обращения: значения показаны на 100 входящих и в абсолютных величинах для выбранного месяца."
          />
          <div className="funnel-toolbar">
            <div className="segmented-control" role="group" aria-label="Тип обращения для воронки">
              {(Object.keys(FUNNELS) as FunnelKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  className={funnelKey === key ? 'active' : ''}
                  aria-pressed={funnelKey === key}
                  onClick={() => setFunnelKey(key)}
                >
                  {FUNNELS[key].label}
                </button>
              ))}
            </div>
            <span className="funnel-period">{month.label}: {sourceVolume} обращений в день</span>
          </div>

          <div className="funnel-layout">
            <div className="funnel-chart" aria-live="polite">
              {FUNNEL_STAGES.map((stage, index) => {
                const rate = funnel.rates[index]
                const absolute = (sourceVolume * rate) / 100
                return (
                  <div className="funnel-row" key={`${funnelKey}-${stage}`}>
                    <div className="funnel-row-head">
                      <span>{stage}</span>
                      <strong>{rate}<small> / 100</small></strong>
                    </div>
                    <div className="funnel-track" aria-hidden="true">
                      <span style={{ width: `${rate}%` }} />
                    </div>
                    <p>≈ {fmt(absolute, absolute < 20 ? 1 : 0)} в день на выбранном потоке</p>
                  </div>
                )
              })}
            </div>

            <aside className="funnel-insight">
              <span className="mono-label">ПОЛНАЯ ОПЛАТА ЗА 14 ДНЕЙ</span>
              <strong className="funnel-big-number">{paidRate}<span>%</span></strong>
              <p>{funnel.description.toLowerCase()} доходят до полной оплаты.</p>
              <div className="insight-divider" />
              <div className="insight-metric">
                <span>Из начавших диалог в оплату</span>
                <strong>{fmt(paidFromDialog, 1)}%</strong>
              </div>
              <p className="insight-note">
                {funnelKey === 'hot'
                  ? 'Горячая заявка — главный приоритет новой смены: здесь скорость ответа напрямую защищает выручку.'
                  : 'Тёплый поток требует не только первого ответа, но и последовательного доведения диалога до заказа.'}
              </p>
            </aside>
          </div>
        </section>

        <section className="report-section section-shell" id="staff" aria-labelledby="staff-title">
          <SectionHeading
            label="РАСЧЁТ СОБСТВЕННОГО ШТАТА"
            title="База — 10 человек, устойчивый штат — 12"
            description="Расчёт ведём от 48 полезных часов в день. Один менеджер даёт 7 часов за смену, компания работает 7 дней в неделю."
          />

          <div className="staff-formulas" aria-label="Формулы расчёта штата">
            <div>
              <span className="mono-label">ПОТРЕБНОСТЬ В СМЕНЕ</span>
              <strong>{fmt(EXACT_PER_SHIFT, 2)}</strong>
              <p>48 ч ÷ 7 ч = 6,86; в операционном плане округляем до 7.</p>
            </div>
            <div>
              <span className="mono-label">БАЗОВЫЙ ШТАТ 5/2</span>
              <strong>{BASE_FIVE_TWO}</strong>
              <p>6,86 × 7 дней ÷ 5 смен = 9,6; округляем до 10.</p>
            </div>
            <div>
              <span className="mono-label">С РЕЗЕРВОМ 20%</span>
              <strong>{RESERVE_STAFF}</strong>
              <p>10 × 1,2 = 12: отпуска, болезни и пиковые дни.</p>
            </div>
          </div>

          <div className="scenario-grid">
            <div className="scenario-control">
              <div className="scenario-head">
                <div>
                  <span className="mono-label">СЦЕНАРИЙ НАГРУЗКИ</span>
                  <h3 id="staff-title">Менеджеров в смене</h3>
                </div>
                <output htmlFor="managers-range" className="manager-output">{managers}</output>
              </div>
              <label className="sr-only" htmlFor="managers-range">Количество менеджеров в смене</label>
              <input
                id="managers-range"
                className="manager-slider"
                type="range"
                min="1"
                max="14"
                step="1"
                value={managers}
                onChange={(event) => setManagers(Number(event.target.value))}
                aria-valuetext={`${managers} менеджеров в смене, ${statusTitle.toLowerCase()}`}
              />
              <div className="slider-labels"><span>1</span><span>7 — расчёт</span><span>14</span></div>

              <div className="workload-meter" aria-hidden="true">
                <div className="workload-meter-head"><span>Загрузка мощности</span><strong>{fmt(utilization, 0)}%</strong></div>
                <div className="workload-track"><span style={{ width: `${Math.min(utilization, 100)}%` }} /></div>
                <div className="workload-target">100% = 48 полезных часов в день</div>
              </div>
            </div>

            <div className={`scenario-result scenario-result--${status}`} aria-live="polite">
              <span className="mono-label">СТАТУС СЦЕНАРИЯ</span>
              <strong className="status-title">{statusTitle}</strong>
              <p>{statusText}</p>
              <div className="scenario-metrics">
                <div><span>Нагрузка на человека</span><strong>{fmt(hoursPerManager, 1)} ч</strong></div>
                <div><span>Мощность смены</span><strong>{capacity} ч</strong></div>
                <div><span>Норма менеджера</span><strong>7 ч</strong></div>
              </div>
              <p className="scenario-rule">Дефицит: больше 7 ч. Баланс: 6,3–7 ч. Резерв: меньше 6,3 ч полезной работы на человека.</p>
            </div>
          </div>
        </section>

        <section className="decision-section section-shell" id="recommendation" aria-labelledby="decision-title">
          <div className="decision-mark"><GridMark dark /></div>
          <div className="decision-copy">
            <span className="mono-label">ИТОГОВОЕ РЕШЕНИЕ</span>
            <h2 id="decision-title">Создать свою смену, а не просто сменить подрядчика</h2>
          </div>
          <div className="decision-action">
            <p>
              Переход целесообразен: поток растёт, а 8 ч 40 мин до первого ответа тормозят продажи.
              Нужны 10 менеджеров в основном штате и 2 резервных при графике 5/2.
              Запускать команду следует поэтапно — с вечерних горячих заявок и пилота на 30 дней.
            </p>
            <button className="light-button" type="button" onClick={() => setRecommendationOpen(true)}>
              Открыть план перехода <ArrowUpRight size={19} />
            </button>
          </div>
        </section>

        <section className="method-section section-shell" aria-label="Методика и допущения">
          <details>
            <summary>Методика, источники и допущения <ArrowDown size={17} /></summary>
            <div className="method-content">
              <p><strong>Источники:</strong> условные CRM, телефония и платформа курса NovaSkill из задания. Все данные вымышлены; внешние источники не использовались.</p>
              <p><strong>Резерв:</strong> 20% — расчётное допущение для отпусков, болезней и пиков. Потребность 48 часов и производительность 7 часов приняты из задания.</p>
              <p><strong>Ограничения:</strong> финансовая модель и сравнение фонда оплаты не входят в задачу. Решение основано на потоке, скорости, воронке и требуемой мощности.</p>
            </div>
          </details>
        </section>
      </main>

      <footer className="footer section-shell">
        <span>NOVA / SKILL · Решение №1</span>
        <span>Интерактивный отчёт · июнь–август 2026</span>
        <a href="#top">Наверх ↑</a>
      </footer>

      <RecommendationDialog
        open={recommendationOpen}
        onClose={() => setRecommendationOpen(false)}
        onGoToStaff={scrollToStaff}
      />
    </div>
  )
}
