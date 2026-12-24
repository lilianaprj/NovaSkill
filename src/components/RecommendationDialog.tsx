import { useEffect, useRef } from 'react'
import { ArrowRight, Check, X } from 'lucide-react'

interface RecommendationDialogProps {
  open: boolean
  onClose: () => void
  onGoToStaff: () => void
}

const steps = [
  {
    period: 'Недели 1–2',
    title: 'Запустить ядро команды',
    text: 'Нанять 4–5 менеджеров, выбрать старшего смены и перевести на него горячие заявки. Вечернее окно 18:30–22:30 закрыть в первую очередь.',
  },
  {
    period: 'Недели 3–6',
    title: 'Довести штат до 10 человек',
    text: 'Постепенно перевести тёплый поток с подрядчика. Настроить единые скрипты, причины потерь и контроль первого касания по каждому каналу.',
  },
  {
    period: 'Недели 7–12',
    title: 'Добавить резерв и закрепить результат',
    text: 'Вывести на линию ещё 2 резервных менеджера. Сравнить конверсию и скорость с текущей базой, затем завершить переход без разрыва обслуживания.',
  },
]

export default function RecommendationDialog({ open, onClose, onGoToStaff }: RecommendationDialogProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className="recommendation-dialog"
      aria-labelledby="recommendation-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="dialog-inner">
        <button className="icon-button dialog-close" type="button" onClick={onClose} aria-label="Закрыть рекомендацию">
          <X size={22} strokeWidth={1.8} />
        </button>
        <p className="mono-label">УПРАВЛЕНЧЕСКОЕ РЕШЕНИЕ</p>
        <h2 id="recommendation-title">Переходить к собственной команде — поэтапно</h2>
        <p className="dialog-lead">
          Базовая потребность — <strong>10 менеджеров при графике 5/2</strong>. Ещё 2 человека закрывают резерв 20%.
          Подрядчика заменяем не сразу, а через контролируемый пилот.
        </p>

        <div className="dialog-reasons">
          <div><Check size={18} /><span>Поток вырос на <strong>91,3%</strong> с июня по август.</span></div>
          <div><Check size={18} /><span><strong>64%</strong> обращений приходят вечером — нужна своя смена.</span></div>
          <div><Check size={18} /><span>Медиана ответа <strong>8 ч 40 мин</strong> несовместима с горячим спросом.</span></div>
        </div>

        <div className="rollout-list">
          {steps.map((step, index) => (
            <article key={step.period} className="rollout-item">
              <span className="rollout-index">0{index + 1}</span>
              <div>
                <p className="mono-label">{step.period}</p>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="dialog-targets">
          <p className="mono-label">ЦЕЛИ ПИЛОТА НА 30 ДНЕЙ</p>
          <div className="target-grid">
            <div><strong>≥ 80%</strong><span>ответов за 15 минут</span></div>
            <div><strong>≤ 30 мин</strong><span>медиана первого касания</span></div>
            <div><strong>43% → 50%</strong><span>цель оплаты горячих заявок</span></div>
          </div>
        </div>

        <button className="primary-button dialog-main-action" type="button" onClick={onGoToStaff}>
          Проверить расчёт штата <ArrowRight size={18} />
        </button>
      </div>
    </dialog>
  )
}
