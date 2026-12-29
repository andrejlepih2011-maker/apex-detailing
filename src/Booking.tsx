import { useRef, useState, type FormEvent } from 'react'
import { Pencil, Check, CalendarDays } from 'lucide-react'
import { breakdown, rub, services, type Selection } from './pricing'
import './booking.css'

type Props = {
  selection: Selection
  onChange: (selection: Selection) => void
}

const emptyFields = { name: '', phone: '', vehicle: '', date: '', comment: '' }
const dateFormat = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long' })

function localToday() {
  const now = new Date()
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

function isPhone(value: string) {
  const phone = value.trim()
  if (!/^\+?[\d\s()–-]+$/.test(phone)) return false
  const digits = phone.replace(/\D/g, '')
  if (phone.startsWith('+')) return /^7\d{10}$|^[1-689]\d{7,14}$/.test(digits)
  return /^(?:7|8)?\d{10}$/.test(digits)
}

function validate(fields: typeof emptyFields, hasService: boolean) {
  const errors: Partial<Record<keyof typeof fields | 'services', string>> = {}
  if (!/\p{L}/u.test(fields.name)) errors.name = 'Укажите ваше имя'
  if (!isPhone(fields.phone)) errors.phone = 'Проверьте номер и код страны'
  if (!fields.vehicle.trim()) errors.vehicle = 'Укажите марку и модель'
  if (fields.date.length !== 10) errors.date = 'Выберите дату'
  else if (fields.date < localToday()) errors.date = 'Выберите сегодня или более позднюю дату'
  if (!hasService) errors.services = 'Выберите хотя бы одну услугу'
  return errors
}

export default function Booking({ selection, onChange }: Props) {
  const [fields, setFields] = useState(emptyFields)
  const [submitted, setSubmitted] = useState(false)
  const [demoDate, setDemoDate] = useState('')
  const confirmation = useRef<HTMLDialogElement>(null)
  const { car, chosenServices, chosenExtras, amount } = breakdown(selection)
  const errors = submitted ? validate(fields, chosenServices.length > 0) : {}

  function inputProps(key: keyof typeof fields) {
    return {
      id: 'booking-' + key,
      name: key,
      value: fields[key],
      onChange: (event: FormEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setFields({ ...fields, [key]: event.currentTarget.value }),
      'aria-invalid': Boolean(errors[key]),
      'aria-describedby': errors[key] ? 'booking-error-' + key : undefined,
    }
  }

  function toggleService(id: string) {
    const current = selection.services
    onChange({
      ...selection,
      services: current.includes(id) ? current.filter(item => item !== id) : [...current, id],
    })
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (Object.keys(validate(fields, chosenServices.length > 0)).length) {
      setSubmitted(true)
      requestAnimationFrame(() => form.querySelector<HTMLInputElement>('input[aria-invalid="true"]')?.focus())
      return
    }

    setDemoDate(dateFormat.format(new Date(fields.date + 'T12:00:00')))
    setFields(emptyFields)
    setSubmitted(false)
    confirmation.current?.showModal()
  }

  return (
    <section className="section booking" id="contacts" aria-labelledby="booking-title">
      <form className="wrap booking-layout" onSubmit={submit} noValidate>
        <div className="booking-intro">
          <h2 className="section-title" id="booking-title">Запись в&nbsp;студию</h2>
          <p>APEX — концепт для портфолио. Услуги представлены для примера.
            У студии нет действующего адреса и телефона.</p>
        </div>

        <div className="booking-fields">
          <div className="booking-label">Контакты</div>
          <div className="booking-field">
            <label htmlFor="booking-name">Имя</label>
            <input {...inputProps('name')} type="text" autoComplete="given-name" maxLength={70} placeholder="Как к вам обращаться" required />
            {errors.name && <span id="booking-error-name" role="alert">{errors.name}</span>}
          </div>
          <div className="booking-field">
            <label htmlFor="booking-phone">Телефон</label>
            <input {...inputProps('phone')} type="tel" autoComplete="tel" maxLength={25} placeholder="+7 (___) ___-__-__" required />
            {errors.phone && <span id="booking-error-phone" role="alert">{errors.phone}</span>}
          </div>
          <div className="booking-field">
            <label htmlFor="booking-vehicle">Автомобиль</label>
            <input {...inputProps('vehicle')} type="text" maxLength={100} placeholder="Марка и модель" required />
            {errors.vehicle && <span id="booking-error-vehicle" role="alert">{errors.vehicle}</span>}
          </div>
          <div className="booking-field">
            <label htmlFor="booking-date">Удобная дата</label>
            <input {...inputProps('date')} type="date" min={localToday()} required />
            {errors.date && <span id="booking-error-date" role="alert">{errors.date}</span>}
          </div>
          <fieldset className="booking-services">
            <legend>Услуги</legend>
            <div className="booking-options">
              {services.map(service => (
                <label key={service.id}>
                  <input type="checkbox" name="services" value={service.id}
                    checked={selection.services.includes(service.id)}
                    onChange={() => toggleService(service.id)}
                    aria-invalid={Boolean(errors.services)}
                    aria-describedby={errors.services ? 'booking-error-services' : undefined}
                  />
                  <span><Check size={14} strokeWidth={3} aria-hidden="true" /></span>
                  {service.title}
                </label>
              ))}
            </div>
            {errors.services && <span id="booking-error-services" role="alert">{errors.services}</span>}
          </fieldset>
          <div className="booking-field booking-comment">
            <label htmlFor="booking-comment">Комментарий <span>необязательно</span></label>
            <textarea {...inputProps('comment')} rows={2} maxLength={1000} placeholder="Что важно учесть при осмотре?" />
          </div>
        </div>

        <div className="booking-summary">
          <div className="booking-car">
            <strong>{car.title}</strong>
            <a href="#calculator"><Pencil size={16} aria-hidden="true" /> Изменить расчёт</a>
          </div>
          {chosenServices.length + chosenExtras.length > 0 && (
            <ul>
              {chosenServices.map(item => (
                <li key={item.id}>{item.title}<span>{rub(Math.round(item.price * car.factor))}</span></li>
              ))}
              {chosenExtras.map(item => <li key={item.id}>{item.title}<span>{rub(item.price)}</span></li>)}
            </ul>
          )}
          <div className="booking-amount">
            Предварительно <strong>{rub(amount)}</strong>
          </div>
        </div>

        <div className="booking-submit">
          <button type="submit" className="btn btn-primary">
            <CalendarDays size={20} aria-hidden="true" /> Оформить заявку
          </button>
          <p>Это демоформа. Данные не сохраняются и никуда не отправляются.</p>
        </div>
      </form>

      <dialog ref={confirmation} className="booking-dialog" aria-labelledby="booking-success"
        aria-describedby="booking-success-note"
        onClick={event => {
          if (event.target === event.currentTarget) confirmation.current?.close()
        }}
        onClose={() => setDemoDate('')}
      >
        <div>
          <Check size={44} strokeWidth={1.6} aria-hidden="true" />
          <h3 id="booking-success">Демозаявка оформлена</h3>
          <p>{demoDate}<br/>{rub(amount)}</p>
          <p id="booking-success-note">Вы прошли пробную запись. Данные никуда не отправлены,
            время в студии не забронировано.</p>
          <button type="button" className="btn btn-primary" onClick={() => confirmation.current?.close()}>
            Понятно
          </button>
        </div>
      </dialog>
    </section>
  )
}
