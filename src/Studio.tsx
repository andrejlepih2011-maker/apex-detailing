import { useState } from 'react'
import { Calculator, Plus, Clock3 } from 'lucide-react'
import { Photo, pad } from './common'
import { services, rub } from './pricing'
import './studio.css'

const descriptions: Record<string, { alt: string; lead: string; detail: string; timing: string }> = {
  polish: {
    alt: 'Мастер полирует капот мягким кругом',
    lead: 'Для кузова с мелкими царапинами и потускневшим лаком.',
    detail: 'Очищаем кузов, измеряем толщину покрытия и на пробном участке подбираем пасту и круг. После полировки проверяем лак под направленным светом.',
    timing: 'от 6 до 10 часов',
  },
  ceramic: {
    alt: 'Капли воды на капоте с керамическим покрытием',
    lead: 'Чтобы вода и дорожная грязь меньше задерживались на кузове.',
    detail: 'Удаляем загрязнения, обезжириваем лак и наносим защитный состав по одной детали. Выдерживаем покрытие в сухом боксе.',
    timing: 'от 1 до 2 дней',
  },
  interior: {
    alt: 'Мягкая кисть с пеной очищает шов кожаного кресла',
    lead: 'Для глубокой очистки обивки, ковров и труднодоступных швов.',
    detail: 'Проверяем средства на незаметном участке. Чистим кожу, текстиль и пластик подходящими составами, удаляем остатки влаги и просушиваем салон.',
    timing: 'от 8 до 12 часов',
  },
  film: {
    alt: 'Установка прозрачной плёнки на переднее крыло',
    lead: 'Для защиты уязвимых участков кузова от сколов и потёртостей.',
    detail: 'Вместе выбираем зоны оклейки, очищаем поверхность, наносим прозрачную плёнку и проверяем края. Базовая цена указана за локальную защиту.',
    timing: 'от 4 часов до 2 дней',
  },
  care: {
    alt: 'Пена на фаре автомобиля во время деликатной мойки',
    lead: 'Для регулярного ухода за кузовом и салоном между сезонами.',
    detail: 'Проводим двухфазную мойку, очищаем диски и стёкла, сушим кузов воздухом. Пылесосим салон и протираем поверхности.',
    timing: 'от 2 до 3 часов',
  },
}

export function Services({ onChoose }: {onChoose: (id: string) => void}) {
  const [active, setActive] = useState<string | null>('polish')
  const [photo, setPhoto] = useState('polish')
  return <section className="section services" id="services" aria-labelledby="services-title">
    <div className="wrap">
      <div className="services-heading">
        <h2 className="section-title" id="services-title">Услуги студии</h2>
        <span className="section-caption">Уход и защита</span>
      </div>
      <div className="service-layout">
        <div className="service-preview" data-photo>
          <Photo key={photo} file={photo} alt={descriptions[photo].alt} />
        </div>
        <div className="service-list">
          {services.map(({id,title,price},i) => {
            const expanded = active === id
            const {lead,detail,timing,alt} = descriptions[id]
            return <article key={id} className="service">
              <h3>
                <button aria-expanded={expanded} aria-controls={'info-' + id}
                  onClick={() => {setActive(expanded ? null : id); setPhoto(id)}}>
                  <small>{pad(i+1)}</small>
                  <span>{title}</span>
                  <span className="service-rate">от {rub(price)}</span>
                  <Plus size={24} aria-hidden="true" />
                </button>
              </h3>
              <div id={'info-' + id} className="service-detail" inert={!expanded}>
                <div>
                  {expanded && <Photo className="service-inline" file={id} alt={alt} sizes="94vw"/>}
                  <p>{lead} {detail}</p>
                  <div className="service-hours"><Clock3 size={17} />{timing}</div>
                  <a className="text-link" href="#calculator" onClick={() => onChoose(id)}>
                    <Calculator size={18} aria-hidden="true"/> Рассчитать стоимость
                  </a>
                </div>
              </div>
            </article>
          })}
        </div>
      </div>
    </div>
  </section>
}

const stages = [
  ['Осмотр', 'Измеряем толщину лака и осматриваем салон. Отмечаем участки, которые требуют внимания.'],
  ['Подбор услуг', 'Обсуждаем ваши пожелания и условия эксплуатации. Согласовываем объём работ, сроки и стоимость.'],
  ['Выполнение', 'Проверяем выбранные материалы на небольшом участке и обрабатываем автомобиль по зонам.'],
  ['Контроль качества', 'Осматриваем детали под разными углами и при разном освещении. Показываем результат и объясняем, как ухаживать за покрытием.'],
]

export function About() {
  return <section className="section about" id="about" aria-labelledby="about-title">
    <div className="wrap">
      <div className="about-heading">
        <h2 className="section-title" id="about-title">От осмотра до&nbsp;идеального результата</h2>
        <p>В APEX уход начинается с диагностики. Для каждой поверхности подбираем свои материалы, от мягкой кисти для перфорированной кожи до полировального круга для тонкого лака.</p>
      </div>
      <div className="about-layout">
        <figure className="about-photo" data-photo>
          <Photo alt="Специалист APEX осматривает крыло при направленном свете" file="studio" sizes="(max-width:760px) 94vw, 37vw"/>
          <figcaption className="section-caption">О студии APEX</figcaption>
        </figure>
        <ol>
          {stages.map(([title, detail], i) => <li key={title}>
            <span aria-hidden="true">{pad(i+1)}</span>
            <div><h3>{title}</h3><p>{detail}</p></div>
          </li>)}
        </ol>
      </div>
    </div>
  </section>
}
