import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/EventItem - Продвинутое Управление Событиями`}),`
`,c.jsx(t.h1,{id:`класс-eventitem`,children:`Класс EventItem`}),`
`,c.jsxs(t.p,{children:[`Мощная обертка для управления прослушивателями событий на DOM-элементах или объекте `,c.jsx(t.code,{children:`window`}),`. Класс упрощает работу с жизненным циклом событий (добавление, удаление, переключение), поддерживает автоматическую проверку наличия элемента в DOM и предоставляет встроенную оптимизацию для тяжелых событий, таких как `,c.jsx(t.code,{children:`resize`}),` и `,c.jsx(t.code,{children:`scroll`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление жизненным циклом`}),` — удобные методы `,c.jsx(t.code,{children:`start`}),`, `,c.jsx(t.code,{children:`stop`}),`, `,c.jsx(t.code,{children:`toggle`}),` и `,c.jsx(t.code,{children:`reset`}),` для контроля прослушивания событий.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасность DOM`}),` — автоматическая проверка `,c.jsx(t.code,{children:`isInDom`}),` перед выполнением обработчика (можно настроить контрольный элемент).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка ResizeObserver`}),` — встроенная обработка события `,c.jsx(t.code,{children:`resize`}),` для любых HTML-элементов через современный API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Оптимизация прокрутки`}),` — специальный тип события `,c.jsx(t.code,{children:`scroll-sync`}),`, использующий `,c.jsx(t.code,{children:`requestAnimationFrame`}),` для высокой производительности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Чейнинг и гибкость`}),` — поддержка цепочки вызовов и динамической смены цели, типа или обработчика события.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пользовательские данные`}),` — возможность передачи и диспетчеризации кастомных данных через `,c.jsx(t.code,{children:`CustomEvent`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`EventItem(elementSelector, type, listener, options, detail)`}),`.`]}),`
`,c.jsx(t.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsx(t.p,{children:`Для обеспечения строгой типизации класс поддерживает следующие дженерики:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`E extends ElementOrWindow = ElementOrWindow`}),` — Тип элемента, на котором слушаются события.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`O extends Event = Event`}),` — Тип объекта события.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`D extends Record<string, unknown> = Record<string, unknown>`}),` — Структура дополнительных данных.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementSelector?: ElementOrString<E> | null`}),` — целевой элемент, на который вешается слушатель.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string | string[] = ['click']`}),` — тип события, массив типов или специальные типы (`,c.jsx(t.code,{children:`'resize'`}),`, `,c.jsx(t.code,{children:`'scroll-sync'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listener?: EventListenerDetail<O, D>`}),` — функция-обработчик события.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: EventOptions`}),` — стандартные опции `,c.jsx(t.code,{children:`addEventListener`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`detail?: D`}),` — пользовательские данные, которые будут доступны в обработчике.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { EventItem } from '@dxtmisha/functional-basic'

// 1. Простая инициализация
const myEvent = new EventItem(
  '.my-button', 
  'click', 
  (event) => console.log('Событие вызвано:', event.type)
)

// 2. Использование дженериков для строгой типизации
type MyData = { id: number }
const customEvent = new EventItem<Window, MouseEvent, MyData>(
  window,
  'mousedown',
  (event, detail) => {
    console.log('Клик по окну, ID данных:', detail?.id)
  },
  { passive: true },
  { id: 42 }
)

// 3. Активация прослушивания
myEvent.start()
customEvent.start()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`информационные`,children:`Информационные`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isActive(): boolean`}),` — Проверяет, активно ли в данный момент прослушивание события.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getElement(): E | undefined`}),` — Возвращает текущий целевой элемент.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`настройка-сеттеры`,children:`Настройка (Сеттеры)`}),`
`,c.jsxs(t.p,{children:[`Все методы этой группы поддерживают чейнинг и автоматически вызывают `,c.jsx(t.code,{children:`reset()`}),`, если событие активно.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setDetail(detail?: D): this`}),` — Изменяет пользовательские данные события.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setElement(elementSelector?: ElementOrString<E> | null): this`}),` — Изменяет целевой элемент (перезапускает прослушивание, если активно).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setElementControl<EC extends HTMLElement>(elementSelector?: ElementOrString<EC> | null): this`}),` — Устанавливает контрольный элемент (если его нет в DOM, событие не сработает).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setListener(listener?: EventListenerDetail<O, D>): this`}),` — Изменяет функцию-обработчик.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOptions(options?: EventOptions): this`}),` — Изменяет параметры прослушивателя (перезапускает прослушивание, если активно).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setType(type: string | string[]): this`}),` — Изменяет тип события (перезапускает прослушивание, если активно).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`start(): this`}),` — Запускает прослушивание событий.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stop(): this`}),` — Останавливает прослушивание.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toggle(activity: boolean): this`}),` — Включает или выключает прослушивание в зависимости от флага.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Перезапускает событие (полезно после смены настроек).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dispatch(detail?: D): this`}),` — Вызывает событие на целевом элементе с передачей данных.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h4,{id:`elementorwindow`,children:c.jsx(t.code,{children:`ElementOrWindow`})}),`
`,c.jsxs(t.p,{children:[`Элемент, на котором может висеть событие: `,c.jsx(t.code,{children:`HTMLElement | SVGElement | Element | Window`}),`.`]}),`
`,c.jsx(t.h4,{id:`elementorstringe`,children:c.jsx(t.code,{children:`ElementOrString<E>`})}),`
`,c.jsxs(t.p,{children:[`Тип для передачи элемента или его селектора: `,c.jsx(t.code,{children:`E | string`}),`.`]}),`
`,c.jsx(t.h4,{id:`eventlistenerdetailo-d`,children:c.jsx(t.code,{children:`EventListenerDetail<O, D>`})}),`
`,c.jsxs(t.p,{children:[`Функция-обработчик события: `,c.jsx(t.code,{children:`(event: O, detail?: D) => void`}),`.`]}),`
`,c.jsx(t.h4,{id:`eventoptions`,children:c.jsx(t.code,{children:`EventOptions`})}),`
`,c.jsxs(t.p,{children:[`Опции прослушивания: `,c.jsx(t.code,{children:`AddEventListenerOptions | boolean | undefined`}),`.`]}),`
`,c.jsx(t.h4,{id:`eventactivityiteme`,children:c.jsx(t.code,{children:`EventActivityItem<E>`})}),`
`,c.jsx(t.p,{children:`Внутренний интерфейс для отслеживания активных слушателей.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: E | undefined`}),` — Целевой элемент.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — Тип события.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listener?: (event: any) => void`}),` — Активная функция.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`observer?: ResizeObserver`}),` — Инстанс наблюдателя (для `,c.jsx(t.code,{children:`resize`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`специальные-события`,children:`Специальные события`}),`
`,c.jsx(t.h3,{id:`resize`,children:c.jsx(t.code,{children:`resize`})}),`
`,c.jsxs(t.p,{children:[`Если тип события установлен в `,c.jsx(t.code,{children:`resize`}),`, класс автоматически использует `,c.jsx(t.code,{children:`ResizeObserver`}),` для отслеживания изменений размера элемента (даже если это не `,c.jsx(t.code,{children:`window`}),`).`]}),`
`,c.jsx(t.h3,{id:`scroll-sync`,children:c.jsx(t.code,{children:`scroll-sync`})}),`
`,c.jsxs(t.p,{children:[`Специальный тип для оптимизированной прокрутки. Внутри использует `,c.jsx(t.code,{children:`requestAnimationFrame`}),`, предотвращая лишние вызовы обработчика и повышая производительность.`]}),`
`,c.jsx(t.p,{children:`Отложенный кадр вызывает обработчик только для запуска слушателя, который запланировал этот кадр. При смене цели отложенные события старого элемента пропускаются.`}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`динамическое-переключение-элемента`,children:`Динамическое переключение элемента`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const tracker = new EventItem('.item-1', 'mousemove', (e) => {
  console.log('Координаты:', e.clientX)
})

tracker.start()

// ... позже переключаем на другой элемент
tracker.setElement('.item-2')
`})}),`
`,c.jsx(t.h3,{id:`использование-customevent-с-данными`,children:`Использование CustomEvent с данными`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const emitter = new EventItem(window, 'my-custom-event')

emitter.setListener((e, detail) => {
  console.log('Получены данные:', e.detail) // данные из CustomEvent
})

emitter.start()

// Отправка события
emitter.dispatch({ userId: 123, action: 'refresh' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};