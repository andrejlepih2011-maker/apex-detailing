import { ArrowUpRight, Check, RotateCcw } from 'lucide-react'
import { breakdown, cars, extras, initialSelection, rub, services, type Selection } from './pricing'
import './calculator.css'

type Props = {
  selection: Selection
  onChange: (selection: Selection) => void
  onBook: () => void
}

const silhouettes: Record<string, { body: string; detail: string; rear: number; front: number }> = {
  compact: {
    body: 'M26 36H16l-2-4 1-10 6-13 22-1c14 0 17 1 36 15l21 4 5 5v4H98M46 36h32',
    detail: 'M29 12h16c10 0 16 3 26 11H25zM43 12l1 11M16 24h5m75 6 6 1',
    rear: 36, front: 88,
  },
  sedan: {
    body: 'M17 36H7l-4-5 1-9 16-2 22-10c8-2 19-2 28 0l19 11 19 3 9 5 2 7h-10M37 36h52',
    detail: 'M30 21l15-8c8-2 15-2 23 0l14 8zM53 12l-2 9M6 25l9 1m89 2 11 2',
    rear: 27, front: 99,
  },
  crossover: {
    body: 'M16 36H8l-3-7 1-6L15 7l27-2 23 1 22 13 22 3 5 4 1 10h-8M38 36h47',
    detail: 'M16 17l5-7 22-1 20 1 15 9-54 1zM48 9v10M7 23l10 1m84 2 12 1M43 32h37',
    rear: 27, front: 96,
  },
  suv: {
    body: 'M13 36H6l-2-5 1-9L9 5h58l17 12 25 2 7 4 1 8-2 5h-6M35 36h52',
    detail: 'M15 9h49l12 9H13zM31 9v9m18-9v9M6 21v5h5v-5zM105 23h10m-76 9h44M19 2h45',
    rear: 24, front: 98,
  },
}

function Silhouette({ id }: { id: string }) {
  const { body, detail, rear, front } = silhouettes[id]
  return (
    <svg viewBox="0 0 122 48" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={body} />
      <path d={detail} strokeWidth="1.3" />
      {[rear, front].map(cx => (
        <g key={cx}>
          <circle cx={cx} cy="36" r={id === 'suv' || id === 'crossover' ? 9 : 8} />
          <circle cx={cx} cy="36" r="3.5" strokeWidth="1.2" />
        </g>
      ))}
    </svg>
  )
}

function factor(value: number) {
  return value.toFixed(1).replace('.', ',')
}

function Calculator({ selection, onChange, onBook }: Props) {
  const { car, chosenServices, chosenExtras, basePrice, extraPrice, amount } = breakdown(selection)
  const hasService = chosenServices.length > 0

  function optionList(group: 'services' | 'extras') {
    const items = group === 'services' ? services : extras
    const chosen = selection[group]
    return items.map(({ id, title, price }) => {
      const active = chosen.includes(id)
      return (
        <label key={id} className="calc-option">
          <input type="checkbox" name={'calc-' + group} value={id} checked={active} onChange={() => onChange({
            ...selection,
            [group]: active ? chosen.filter(value => value !== id) : [...chosen, id],
          })} />
          <span className="calc-mark"><Check size={15} strokeWidth={3} aria-hidden="true" /></span>
          <span>{title}</span>
          <span className="calc-price">{rub(price)}</span>
        </label>
      )
    })
  }

  return (
    <section className="section calc" id="calculator" aria-labelledby="calc-title">
      <div className="wrap">
        <div className="eyebrow">Расчёт</div>
        <h2 className="section-title" id="calc-title">Калькулятор</h2>
        <div className="calc-layout">
          <div className="calc-options">
            <fieldset>
              <legend><span>01</span>Тип автомобиля</legend>
              <div className="calc-cars">
                {cars.map(item => (
                  <label key={item.id} className="calc-car">
                    <input type="radio" name="calc-car" value={item.id} checked={item.id === car.id}
                      onChange={() => onChange({ ...selection, car: item.id })} />
                    <Silhouette id={item.id} />
                    <span>{item.title}</span>
                    <small>× {factor(item.factor)}</small>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend><span>02</span>Услуги</legend>
              {optionList('services')}
            </fieldset>
            <fieldset>
              <legend><span>03</span>Дополнительные опции</legend>
              {optionList('extras')}
            </fieldset>
          </div>

          <div className="calc-summary" role="region" aria-label="Ваш расчёт">
            <div className="calc-breakdown">
              <div className="calc-heading">
                <h3>Ваш выбор</h3>
                <button type="button" className="calc-reset"
                  onClick={() => onChange({ ...initialSelection, services: [], extras: [] })}>
                  <RotateCcw size={15} aria-hidden="true" />Сбросить
                </button>
              </div>
              <div className="calc-row calc-factor">{car.title}<span>× {factor(car.factor)}</span></div>
              {chosenServices.map(item => (
                <div key={item.id} className="calc-row">{item.title}<span>{rub(item.price)}</span></div>
              ))}
              {!hasService && <p className="calc-empty">Выберите хотя бы одну услугу</p>}
              {chosenExtras.length > 0 && (
                <>
                  <p className="calc-label">Опции</p>
                  {chosenExtras.map(item => (
                    <div key={item.id} className="calc-row">{item.title}<span>{rub(item.price)}</span></div>
                  ))}
                </>
              )}
              <div className="calc-formula">
                <p>Услуги × коэффициент авто + опции</p>
                <strong>{rub(basePrice)} × {factor(car.factor)} + {rub(extraPrice)}</strong>
              </div>
            </div>
            <div className="calc-footer">
              <div>
                <p>Предварительная стоимость</p>
                <output aria-live="polite" aria-label="Предварительная стоимость">
                  <span key={amount}>{rub(amount)}</span>
                </output>
              </div>
              <button type="button" className="btn btn-primary" onClick={onBook} disabled={!hasService}>
                Записаться <ArrowUpRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Calculator
