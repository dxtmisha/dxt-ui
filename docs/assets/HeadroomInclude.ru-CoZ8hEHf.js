import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/HeadroomInclude - Оркестратор жизненного цикла и прокрутки Headroom`}),`
`,c.jsx(t.h1,{id:`класс-headroominclude`,children:`Класс HeadroomInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`HeadroomInclude`}),` — это `,c.jsx(t.strong,{children:`класс логики жизненного цикла`}),` (наследующий `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),`) в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, используемый конструктором компонента `,c.jsx(t.code,{children:`Headroom`}),` для координации прослушивания прокрутки через `,c.jsx(t.code,{children:`EventItem`}),`, реактивных вычислений в `,c.jsx(t.code,{children:`HeadroomCalculation`}),`, синхронизации DOM-атрибутов и пользовательских CSS-свойств через `,c.jsx(t.code,{children:`HeadroomElement`}),`, а также генерации событий `,c.jsx(t.code,{children:`headroomScroll`}),` и `,c.jsx(t.code,{children:`headroomSticky`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивый предикат активации`}),` — `,c.jsx(t.code,{children:`HeadroomInclude.is(props)`}),` определяет, требуется ли отслеживание прокрутки (включён `,c.jsx(t.code,{children:`disappears`}),` или задан конечный положительный `,c.jsx(t.code,{children:`transformThreshold`}),`), позволяя `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` вообще не создавать экземпляр для статичных sticky-шапок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Чистый жизненный цикл`}),` — конструктор выполняется без побочных эффектов; `,c.jsx(t.code,{children:`onMounted()`}),` регистрирует реактивные watchers и запускает пассивный слушатель прокрутки, а `,c.jsx(t.code,{children:`onUnmounted()`}),` полностью останавливает watchers и отписывается от событий.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пассивный управляемый слушатель`}),` — подключает `,c.jsx(t.code,{children:`{ passive: true }`}),` слушатель прокрутки через `,c.jsx(t.code,{children:`EventItem`}),`, переиспользуя активный слушатель при изменении `,c.jsx(t.code,{children:`disappears`}),` или `,c.jsx(t.code,{children:`transformThreshold`}),` на той же цели и корректно переключаясь при смене `,c.jsx(t.code,{children:`scrollElement`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронизация на прокрученной странице`}),` — синхронизирует начальное состояние через `,c.jsx(t.code,{children:`calculation.updateValue()`}),` и `,c.jsx(t.code,{children:`update()`}),`, благодаря чему шапка при монтировании на уже прокрученной странице сразу получает `,c.jsx(t.code,{children:`sticky`}),`-состояние без ложного скрытия.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Полная очистка DOM-состояния`}),` — отключение режима останавливает прослушивание, сбрасывает `,c.jsx(t.code,{children:`HeadroomCalculation`}),` и возвращает атрибуты `,c.jsx(t.code,{children:`data-headroom*`}),` и CSS-переменные в исходное состояние через `,c.jsx(t.code,{children:`updateElement()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`API `,c.jsx(t.code,{children:`expose`}),` и событий`]}),` — предоставляет `,c.jsx(t.code,{children:`{ isSticky, getValues, update }`}),` через геттер `,c.jsx(t.code,{children:`expose`}),` и генерирует `,c.jsx(t.code,{children:`headroomScroll`}),` при прокрутке и `,c.jsx(t.code,{children:`headroomSticky`}),` при изменении состояния прилипания.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфизм`}),` — безопасен при создании и вызове на сервере без доступа к `,c.jsx(t.code,{children:`window`}),` и без навешивания слушателей.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация-и-статические-проверки`,children:`Инициализация и статические проверки`}),`
`,c.jsx(t.h4,{id:`headroomincludeis`,children:c.jsx(t.code,{children:`HeadroomInclude.is`})}),`
`,c.jsxs(t.p,{children:[`Статический предикат, проверяющий необходимость активации отслеживания прокрутки для переданных свойств (`,c.jsx(t.code,{children:`disappears`}),` истинен или `,c.jsx(t.code,{children:`transformThreshold`}),` является конечным положительным числом).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: Readonly<HeadroomPropsInclude>`}),` — Необязательные свойства конфигурации headroom.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если отслеживание headroom активно.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { HeadroomInclude } from '@dxtmisha/constructor'

HeadroomInclude.is({ disappears: true }) // true
HeadroomInclude.is({ transformThreshold: 100 }) // true
HeadroomInclude.is({ disappears: false, transformThreshold: 0 }) // false
`})}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует оркестратор `,c.jsx(t.code,{children:`HeadroomInclude`}),` вместе с внутренними помощниками `,c.jsx(t.code,{children:`HeadroomElement`}),` и `,c.jsx(t.code,{children:`HeadroomCalculation`}),` без запуска DOM-слушателей и watchers.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<HeadroomPropsInclude>`}),` — Входные свойства конфигурации headroom (`,c.jsx(t.code,{children:`scrollElement`}),`, `,c.jsx(t.code,{children:`disappears`}),`, `,c.jsx(t.code,{children:`transformThreshold`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: Ref<HTMLElement | undefined>`}),` — Реактивная ссылка Vue на целевой HTML-элемент headroom.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Помощник именования БЭМ-классов и CSS-переменных компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`emits?: ConstrEmit<HeadroomEmitsInclude>`}),` — Необязательная функция генерации событий `,c.jsx(t.code,{children:`headroomScroll`}),` и `,c.jsx(t.code,{children:`headroomSticky`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`HeadroomInclude`}),` — Инициализированный экземпляр логики headroom.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { HeadroomInclude } from '@dxtmisha/constructor'

const element = ref<HTMLElement>()
const headroom = new HeadroomInclude(
  { disappears: true, transformThreshold: 100 },
  element,
  new DesignName('d1.headroom')
)
`})}),`
`,c.jsx(t.h3,{id:`публичные-свойства-и-геттеры`,children:`Публичные свойства и геттеры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get expose(): HeadroomExposeInclude`}),` — Возвращает объект `,c.jsx(t.code,{children:`expose`}),` компонента: `,c.jsx(t.code,{children:`{ isSticky: () => boolean, getValues: () => HeadroomEventItem, update: () => void }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCalculation(): HeadroomCalculation`}),` — Возвращает внутренний экземпляр реактивного калькулятора `,c.jsx(t.code,{children:`HeadroomCalculation`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getElement(): HeadroomElement`}),` — Возвращает внутренний экземпляр DOM-помощника `,c.jsx(t.code,{children:`HeadroomElement`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`жизненный-цикл-и-ручная-синхронизация`,children:`Жизненный цикл и ручная синхронизация`}),`
`,c.jsx(t.h4,{id:`update`,children:c.jsx(t.code,{children:`update`})}),`
`,c.jsxs(t.p,{children:[`Пересчитывает метрики прокрутки через `,c.jsx(t.code,{children:`calculation.update()`}),` и синхронизирует `,c.jsx(t.code,{children:`data-headroom*`}),`-атрибуты и CSS-переменные целевого элемента через `,c.jsx(t.code,{children:`updateElement()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`headroom.update()
`})}),`
`,c.jsx(t.h4,{id:`onmounted`,children:c.jsx(t.code,{children:`onMounted`})}),`
`,c.jsxs(t.p,{children:[`Переопределяет `,c.jsx(t.code,{children:`DesignLifecycleAbstract.onMounted`}),`. Останавливает прежние watchers, регистрирует наблюдатели для `,c.jsx(t.code,{children:`calculation.isSticky`}),` (генерация `,c.jsx(t.code,{children:`headroomSticky`}),`) и `,c.jsx(t.code,{children:`[props.disappears, props.transformThreshold, props.scrollElement]`}),` (немедленный вызов `,c.jsx(t.code,{children:`toggle()`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`headroom.onMounted()
`})}),`
`,c.jsx(t.h4,{id:`onunmounted`,children:c.jsx(t.code,{children:`onUnmounted`})}),`
`,c.jsxs(t.p,{children:[`Переопределяет `,c.jsx(t.code,{children:`DesignLifecycleAbstract.onUnmounted`}),`. Останавливает все зарегистрированные Vue watchers (`,c.jsx(t.code,{children:`stopWatchers()`}),`) и отключает активный слушатель прокрутки (`,c.jsx(t.code,{children:`stop()`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`headroom.onUnmounted()
`})}),`
`,c.jsx(t.h3,{id:`защищённые-методы-жизненного-цикла-и-расширяемости`,children:`Защищённые методы жизненного цикла и расширяемости`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected updateElement(): this`}),` — Считывает `,c.jsx(t.code,{children:`calculation.eventItem`}),` и применяет `,c.jsx(t.code,{children:`updateData()`}),`, `,c.jsx(t.code,{children:`updateTransform()`}),` и `,c.jsx(t.code,{children:`updateDisappears()`}),` на `,c.jsx(t.code,{children:`headroomElement`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly onScroll = (): this`}),` — Вызывает `,c.jsx(t.code,{children:`update()`}),` и генерирует событие `,c.jsx(t.code,{children:`'headroomScroll'`}),` с актуальным `,c.jsx(t.code,{children:`calculation.eventItem`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected start(): this`}),` — Запускает пассивный слушатель `,c.jsx(t.code,{children:`'scroll'`}),` через `,c.jsx(t.code,{children:`EventItem`}),` на `,c.jsx(t.code,{children:`headroomElement.eventElement`}),`, переиспользуя уже активный слушатель, если целевой элемент не изменился.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected stop(): this`}),` — Останавливает и очищает активный экземпляр `,c.jsx(t.code,{children:`EventItem`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected stopWatchers(): this`}),` — Останавливает и очищает все зарегистрированные `,c.jsx(t.code,{children:`WatchStopHandle`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected toggle(): this`}),` — Активирует отслеживание (`,c.jsx(t.code,{children:`calculation.updateValue()`}),`, `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`start()`}),`), если `,c.jsx(t.code,{children:`HeadroomInclude.is(this.props)`}),` возвращает `,c.jsx(t.code,{children:`true`}),`; иначе останавливает прослушивание, сбрасывает расчётное состояние и синхронизирует DOM через `,c.jsx(t.code,{children:`updateElement()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`headroompropsinclude`,children:`HeadroomPropsInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`scrollElement?: ElementOrWindow | string`}),` — Целевой контейнер прокрутки, `,c.jsx(t.code,{children:`window`}),` или CSS-селектор.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disappears?: boolean`}),` — Включает скрытие элемента при прокрутке вниз и показ при прокрутке вверх.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformThreshold?: number`}),` — Порог трансформации в пикселях.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`headroomemitsinclude`,children:`HeadroomEmitsInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headroomScroll: [event: HeadroomEventItem]`}),` — Генерируется при каждом отслеживаемом событии прокрутки с актуальными метриками.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headroomSticky: [event: HeadroomEventItem]`}),` — Генерируется при изменении состояния `,c.jsx(t.code,{children:`isSticky`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`headroomexposeinclude`,children:`HeadroomExposeInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSticky: () => boolean`}),` — Возвращает текущее состояние прилипания элемента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValues: () => HeadroomEventItem`}),` — Возвращает снимок текущих метрик headroom.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update: () => void`}),` — Выполняет принудительный пересчёт и синхронизацию DOM.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};