import { useRef, useState } from 'react'
import { ArrowUpRight, ChevronsLeftRight, X } from 'lucide-react'
import { Photo, Arrows, useSwipe, pad, photoURL } from './common'
import './works.css'

export function Comparison() {
  const [position,setPosition] = useState(50)
  return <section className="section comparison" aria-labelledby="compare-title">
    <div className="wrap">
      <div className="compare-header">
        <h2 className="section-title" id="compare-title">До и после</h2>
        <div className="compare-service">Полировка кузова</div>
        <p>Передвиньте разделитель, чтобы сравнить отражение света на лаке. Это демонстрация эффекта полировки.</p>
      </div>
      <div className="compare-stage" data-photo>
        <Photo file="after" sizes="90vw" alt="Ровный глянцевый лак после полировки"/>
        <div className="compare-before" style={{clipPath: 'inset(0 ' + (100-position) + '% 0 0)'}}>
          <Photo file="before" sizes="90vw" alt="Паутинка мелких царапин до полировки"/>
        </div>
        <span className="compare-label left" style={{opacity: position < 17 ? 0 : 1}}>До</span>
        <span className="compare-label right" style={{opacity: position > 80 ? 0 : 1}}>После</span>
        <span className="divider" style={{left:position+'%'}}><span><ChevronsLeftRight size={24}/></span></span>
        <input type="range" min="0" max="100" step="1" value={position} aria-label="Сравнить до и после полировки"
          aria-valuetext={'До полировки ' + position + '%, после ' + (100 - position) + '%'}
          onChange={event => setPosition(Number(event.currentTarget.value))} />
      </div>
    </div>
  </section>
}

const projects = [
  {
    file:'wheel', title:'Колёсные диски', category:'Покрытия',
    alt:'Графитовый диск и жёлтый тормозной суппорт',
    text:'На дисках остаётся тормозная пыль. Сначала удаляем металлические вкрапления и очищаем спицы с внутренней стороны. После сушки наносим защитный состав.',
  },
  {
    file:'care', title:'Двухфазная мойка', category:'Кузов',
    alt:'Струя воды смывает пену с фары',
    text:'Активная пена размягчает дорожную грязь перед ручной мойкой. Вторым этапом промываем кузов мягкой варежкой с нейтральным шампунем и сушим воздухом.',
  },
  {
    file:'cabin', title:'Кожаный салон', category:'Салон',
    alt:'Сиденья из кожи коньячного оттенка',
    text:'Подбираем состав для окрашенной кожи, проходим швы и перфорацию мягкой кистью. Остатки средства снимаем микрофиброй, затем наносим защитную эмульсию.',
  },
  {
    file:'polish', title:'Коррекция лака', category:'Полировка',
    alt:'Полировальная машинка на глянцевом капоте',
    text:'Измеряем толщину лака на капоте. Сравниваем тестовый участок с остальной поверхностью, выбираем степень абразивности пасты и доводим блеск мягким кругом.',
  },
  {
    file:'film', title:'Защита передней части', category:'Покрытия',
    alt:'Прозрачная защитная плёнка при оклейке автомобиля',
    text:'Подготавливаем капот и передние крылья, примеряем выкройку. Разглаживаем полиуретановую плёнку от центра к краям и проверяем прилегание на изгибах.',
  },
  {
    file:'hero', title:'Финишная полировка', category:'Полировка',
    alt:'Отражения световых линий на крыле спортивного купе',
    text:'На тёмном лаке хорошо видны даже тонкие следы от полировального круга. Проходим изогнутые панели финишной пастой и оцениваем отражение под разными углами.',
  },
]

const categories = ['Все', 'Кузов', 'Полировка', 'Салон', 'Покрытия']

export function Works() {
  const [filter, setFilter] = useState(categories[0])
  const [index, setIndex] = useState<number | null>(null)
  const viewer = useRef<HTMLDialogElement>(null)
  const filtered = projects.filter(item => filter === categories[0] || filter === item.category)
  const current = index === null ? null : filtered[index]
  function step(dir: number) {
    setIndex(value => value === null ? null : (value + dir + filtered.length) % filtered.length)
  }
  const swipe = useSwipe(step)

  return <section className="section works" id="works" aria-labelledby="works-title">
    <div className="wrap">
      <div className="works-header">
        <div className="works-heading">
          <h2 className="section-title" id="works-title">Наши работы</h2>
          <div className="section-caption">Демонстрационные проекты</div>
        </div>
        <div className="filters" role="group" aria-label="Фильтр по категориям">
          {categories.map(cat => <button key={cat} aria-pressed={cat === filter}
            onClick={()=> setFilter(cat)}>{cat}</button>)}
        </div>
      </div>
      <p className="visually-hidden" aria-live="polite">Показано работ — {filtered.length}</p>
      <div className={'gallery' + (filter === categories[0] ? '' : ' filtered')} key={filter}>
        {filtered.map(({title,file,alt,category},i) =>
          <button key={file} className={'project project-' + file} aria-label={'Открыть проект «' + title + '»'}
            onClick={()=> { setIndex(i); viewer.current?.showModal() }}>
            <span className="project-image" data-photo>
              <Photo file={file} alt={alt} sizes="(max-width:640px) 94vw,(max-width:900px) 48vw, 42vw" />
              <span className="zoom"><ArrowUpRight /></span>
            </span>
            <span className="project-caption">
              <strong>{title}</strong>
              <span>{category}</span>
            </span>
          </button>)}
      </div>
    </div>
    <dialog ref={viewer} aria-label="Просмотр работ" className="viewer"
      onClose={()=> setIndex(null)}
      onClick={e => {if (e.target === e.currentTarget) viewer.current?.close()}}
      onKeyDown={e => {
        if (e.key === 'ArrowRight') step(1)
        if (e.key === 'ArrowLeft') step(-1)
      }}>
      <div className="viewer-top">
        <span>{pad((index ?? 0)+1)} <span>/ {pad(filtered.length)}</span></span>
        <button className="circle" aria-label="Закрыть просмотр" onClick={()=>viewer.current?.close()}><X/></button>
      </div>
      {current && <>
        <img key={current.file} className="viewer-image" src={photoURL(current.file)}
          alt={current.alt} {...swipe} />
        <div className="viewer-bottom">
          <div aria-live="polite"><h3>{current.title}</h3><p>{current.text}</p></div>
          {filtered.length > 1 && <Arrows step={step} label="проект" />}
        </div>
      </>}
    </dialog>
  </section>
}
