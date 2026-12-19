import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/HeadroomInclude - Оркестратор жизненного цикла и прокрутки Headroom`}),`
`,c.jsx(n.h1,{id:`класс-headroominclude`,children:`Класс HeadroomInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`HeadroomInclude`}),` — это `,c.jsx(n.strong,{children:`класс логики жизненного цикла`}),` (наследующий `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),`) в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, используемый конструктором компонента `,c.jsx(n.code,{children:`Headroom`}),` для координации прослушивания прокрутки через `,c.jsx(n.code,{children:`EventItem`}),`, реактивных вычислений в `,c.jsx(n.code,{children:`HeadroomCalculation`}),`, синхронизации DOM-атрибутов и пользовательских CSS-свойств через `,c.jsx(n.code,{children:`HeadroomElement`}),`, а также генерации событий `,c.jsx(n.code,{children:`headroomScroll`}),` и `,c.jsx(n.code,{children:`headroomSticky`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивый предикат активации`}),` — `,c.jsx(n.code,{children:`HeadroomInclude.is(props)`}),` определяет, требуется ли отслеживание прокрутки (включён `,c.jsx(n.code,{children:`disappears`}),` или задан конечный положительный `,c.jsx(n.code,{children:`transformThreshold`}),`), позволяя `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` вообще не создавать экземпляр для статичных sticky-шапок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Чистый жизненный цикл`}),` — конструктор выполняется без побочных эффектов; `,c.jsx(n.code,{children:`onMounted()`}),` регистрирует реактивные watchers и запускает пассивный слушатель прокрутки, а `,c.jsx(n.code,{children:`onUnmounted()`}),` полностью останавливает watchers и отписывается от событий.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пассивный управляемый слушатель`}),` — подключает `,c.jsx(n.code,{children:`{ passive: true }`}),` слушатель прокрутки через `,c.jsx(n.code,{children:`EventItem`}),`, переиспользуя активный слушатель при изменении `,c.jsx(n.code,{children:`disappears`}),` или `,c.jsx(n.code,{children:`transformThreshold`}),` на той же цели и корректно переключаясь при смене `,c.jsx(n.code,{children:`scrollElement`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синхронизация на прокрученной странице`}),` — синхронизирует начальное состояние через `,c.jsx(n.code,{children:`calculation.updateValue()`}),` и `,c.jsx(n.code,{children:`update()`}),`, благодаря чему шапка при монтировании на уже прокрученной странице сразу получает `,c.jsx(n.code,{children:`sticky`}),`-состояние без ложного скрытия.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Полная очистка DOM-состояния`}),` — отключение режима останавливает прослушивание, сбрасывает `,c.jsx(n.code,{children:`HeadroomCalculation`}),` и возвращает атрибуты `,c.jsx(n.code,{children:`data-headroom*`}),` и CSS-переменные в исходное состояние через `,c.jsx(n.code,{children:`updateElement()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`API `,c.jsx(n.code,{children:`expose`}),` и событий`]}),` — предоставляет `,c.jsx(n.code,{children:`{ isSticky, getValues, update }`}),` через геттер `,c.jsx(n.code,{children:`expose`}),` и генерирует `,c.jsx(n.code,{children:`headroomScroll`}),` при прокрутке и `,c.jsx(n.code,{children:`headroomSticky`}),` при изменении состояния прилипания.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфизм`}),` — безопасен при создании и вызове на сервере без доступа к `,c.jsx(n.code,{children:`window`}),` и без навешивания слушателей.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация-и-статические-проверки`,children:`Инициализация и статические проверки`}),`
`,c.jsx(n.h4,{id:`headroomincludeis`,children:c.jsx(n.code,{children:`HeadroomInclude.is`})}),`
`,c.jsxs(n.p,{children:[`Статический предикат, проверяющий необходимость активации отслеживания прокрутки для переданных свойств (`,c.jsx(n.code,{children:`disappears`}),` истинен или `,c.jsx(n.code,{children:`transformThreshold`}),` является конечным положительным числом).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: Readonly<HeadroomPropsInclude>`}),` — Необязательные свойства конфигурации headroom.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если отслеживание headroom активно.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { HeadroomInclude } from '@dxtmisha/constructor'

HeadroomInclude.is({ disappears: true }) // true
HeadroomInclude.is({ transformThreshold: 100 }) // true
HeadroomInclude.is({ disappears: false, transformThreshold: 0 }) // false
`})}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует оркестратор `,c.jsx(n.code,{children:`HeadroomInclude`}),` вместе с внутренними помощниками `,c.jsx(n.code,{children:`HeadroomElement`}),` и `,c.jsx(n.code,{children:`HeadroomCalculation`}),` без запуска DOM-слушателей и watchers.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<HeadroomPropsInclude>`}),` — Входные свойства конфигурации headroom (`,c.jsx(n.code,{children:`scrollElement`}),`, `,c.jsx(n.code,{children:`disappears`}),`, `,c.jsx(n.code,{children:`transformThreshold`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: Ref<HTMLElement | undefined>`}),` — Реактивная ссылка Vue на целевой HTML-элемент headroom.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Помощник именования БЭМ-классов и CSS-переменных компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`emits?: ConstrEmit<HeadroomEmitsInclude>`}),` — Необязательная функция генерации событий `,c.jsx(n.code,{children:`headroomScroll`}),` и `,c.jsx(n.code,{children:`headroomSticky`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`HeadroomInclude`}),` — Инициализированный экземпляр логики headroom.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { HeadroomInclude } from '@dxtmisha/constructor'

const element = ref<HTMLElement>()
const headroom = new HeadroomInclude(
  { disappears: true, transformThreshold: 100 },
  element,
  new DesignName('d1.headroom')
)
`})}),`
`,c.jsx(n.h3,{id:`публичные-свойства-и-геттеры`,children:`Публичные свойства и геттеры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get expose(): HeadroomExposeInclude`}),` — Возвращает объект `,c.jsx(n.code,{children:`expose`}),` компонента: `,c.jsx(n.code,{children:`{ isSticky: () => boolean, getValues: () => HeadroomEventItem, update: () => void }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCalculation(): HeadroomCalculation`}),` — Возвращает внутренний экземпляр реактивного калькулятора `,c.jsx(n.code,{children:`HeadroomCalculation`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getElement(): HeadroomElement`}),` — Возвращает внутренний экземпляр DOM-помощника `,c.jsx(n.code,{children:`HeadroomElement`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`жизненный-цикл-и-ручная-синхронизация`,children:`Жизненный цикл и ручная синхронизация`}),`
`,c.jsx(n.h4,{id:`update`,children:c.jsx(n.code,{children:`update`})}),`
`,c.jsxs(n.p,{children:[`Пересчитывает метрики прокрутки через `,c.jsx(n.code,{children:`calculation.update()`}),` и синхронизирует `,c.jsx(n.code,{children:`data-headroom*`}),`-атрибуты и CSS-переменные целевого элемента через `,c.jsx(n.code,{children:`updateElement()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`headroom.update()
`})}),`
`,c.jsx(n.h4,{id:`onmounted`,children:c.jsx(n.code,{children:`onMounted`})}),`
`,c.jsxs(n.p,{children:[`Переопределяет `,c.jsx(n.code,{children:`DesignLifecycleAbstract.onMounted`}),`. Останавливает прежние watchers, регистрирует наблюдатели для `,c.jsx(n.code,{children:`calculation.isSticky`}),` (генерация `,c.jsx(n.code,{children:`headroomSticky`}),`) и `,c.jsx(n.code,{children:`[props.disappears, props.transformThreshold, props.scrollElement]`}),` (немедленный вызов `,c.jsx(n.code,{children:`toggle()`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`headroom.onMounted()
`})}),`
`,c.jsx(n.h4,{id:`onunmounted`,children:c.jsx(n.code,{children:`onUnmounted`})}),`
`,c.jsxs(n.p,{children:[`Переопределяет `,c.jsx(n.code,{children:`DesignLifecycleAbstract.onUnmounted`}),`. Останавливает все зарегистрированные Vue watchers (`,c.jsx(n.code,{children:`stopWatchers()`}),`) и отключает активный слушатель прокрутки (`,c.jsx(n.code,{children:`stop()`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`headroom.onUnmounted()
`})}),`
`,c.jsx(n.h3,{id:`защищённые-методы-жизненного-цикла-и-расширяемости`,children:`Защищённые методы жизненного цикла и расширяемости`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected updateElement(): this`}),` — Считывает `,c.jsx(n.code,{children:`calculation.eventItem`}),` и применяет `,c.jsx(n.code,{children:`updateData()`}),`, `,c.jsx(n.code,{children:`updateTransform()`}),` и `,c.jsx(n.code,{children:`updateDisappears()`}),` на `,c.jsx(n.code,{children:`headroomElement`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly onScroll = (): this`}),` — Вызывает `,c.jsx(n.code,{children:`update()`}),` и генерирует событие `,c.jsx(n.code,{children:`'headroomScroll'`}),` с актуальным `,c.jsx(n.code,{children:`calculation.eventItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected start(): this`}),` — Запускает пассивный слушатель `,c.jsx(n.code,{children:`'scroll'`}),` через `,c.jsx(n.code,{children:`EventItem`}),` на `,c.jsx(n.code,{children:`headroomElement.eventElement`}),`, переиспользуя уже активный слушатель, если целевой элемент не изменился.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected stop(): this`}),` — Останавливает и очищает активный экземпляр `,c.jsx(n.code,{children:`EventItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected stopWatchers(): this`}),` — Останавливает и очищает все зарегистрированные `,c.jsx(n.code,{children:`WatchStopHandle`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected toggle(): this`}),` — Активирует отслеживание (`,c.jsx(n.code,{children:`calculation.updateValue()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`start()`}),`), если `,c.jsx(n.code,{children:`HeadroomInclude.is(this.props)`}),` возвращает `,c.jsx(n.code,{children:`true`}),`; иначе останавливает прослушивание, сбрасывает расчётное состояние и синхронизирует DOM через `,c.jsx(n.code,{children:`updateElement()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`headroompropsinclude`,children:`HeadroomPropsInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`scrollElement?: ElementOrWindow | string`}),` — Целевой контейнер прокрутки, `,c.jsx(n.code,{children:`window`}),` или CSS-селектор.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disappears?: boolean`}),` — Включает скрытие элемента при прокрутке вниз и показ при прокрутке вверх.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformThreshold?: number`}),` — Порог трансформации в пикселях.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`headroomemitsinclude`,children:`HeadroomEmitsInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headroomScroll: [event: HeadroomEventItem]`}),` — Генерируется при каждом отслеживаемом событии прокрутки с актуальными метриками.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headroomSticky: [event: HeadroomEventItem]`}),` — Генерируется при изменении состояния `,c.jsx(n.code,{children:`isSticky`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`headroomexposeinclude`,children:`HeadroomExposeInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSticky: () => boolean`}),` — Возвращает текущее состояние прилипания элемента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValues: () => HeadroomEventItem`}),` — Возвращает снимок текущих метрик headroom.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update: () => void`}),` — Выполняет принудительный пересчёт и синхронизацию DOM.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};