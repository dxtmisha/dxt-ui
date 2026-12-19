import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/EventItem - Продвинутое Управление Событиями`}),`
`,c.jsx(n.h1,{id:`класс-eventitem`,children:`Класс EventItem`}),`
`,c.jsxs(n.p,{children:[`Мощная обертка для управления прослушивателями событий на DOM-элементах или объекте `,c.jsx(n.code,{children:`window`}),`. Класс упрощает работу с жизненным циклом событий (добавление, удаление, переключение), поддерживает автоматическую проверку наличия элемента в DOM и предоставляет встроенную оптимизацию для тяжелых событий, таких как `,c.jsx(n.code,{children:`resize`}),` и `,c.jsx(n.code,{children:`scroll`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление жизненным циклом`}),` — удобные методы `,c.jsx(n.code,{children:`start`}),`, `,c.jsx(n.code,{children:`stop`}),`, `,c.jsx(n.code,{children:`toggle`}),` и `,c.jsx(n.code,{children:`reset`}),` для контроля прослушивания событий.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасность DOM`}),` — автоматическая проверка `,c.jsx(n.code,{children:`isInDom`}),` перед выполнением обработчика (можно настроить контрольный элемент).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка ResizeObserver`}),` — встроенная обработка события `,c.jsx(n.code,{children:`resize`}),` для любых HTML-элементов через современный API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Оптимизация прокрутки`}),` — специальный тип события `,c.jsx(n.code,{children:`scroll-sync`}),`, использующий `,c.jsx(n.code,{children:`requestAnimationFrame`}),` для высокой производительности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Чейнинг и гибкость`}),` — поддержка цепочки вызовов и динамической смены цели, типа или обработчика события.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пользовательские данные`}),` — возможность передачи и диспетчеризации кастомных данных через `,c.jsx(n.code,{children:`CustomEvent`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`EventItem(elementSelector, type, listener, options, detail)`}),`.`]}),`
`,c.jsx(n.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsx(n.p,{children:`Для обеспечения строгой типизации класс поддерживает следующие дженерики:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`E extends ElementOrWindow = ElementOrWindow`}),` — Тип элемента, на котором слушаются события.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`O extends Event = Event`}),` — Тип объекта события.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`D extends Record<string, unknown> = Record<string, unknown>`}),` — Структура дополнительных данных.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementSelector?: ElementOrString<E> | null`}),` — целевой элемент, на который вешается слушатель.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string | string[] = ['click']`}),` — тип события, массив типов или специальные типы (`,c.jsx(n.code,{children:`'resize'`}),`, `,c.jsx(n.code,{children:`'scroll-sync'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listener?: EventListenerDetail<O, D>`}),` — функция-обработчик события.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: EventOptions`}),` — стандартные опции `,c.jsx(n.code,{children:`addEventListener`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`detail?: D`}),` — пользовательские данные, которые будут доступны в обработчике.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { EventItem } from '@dxtmisha/functional-basic'

// 1. Простая инициализация
const myEvent = new EventItem(
  '.my-button', 
  'click', 
  (event) => console.log('Событие вызвано:', event.type)
)

// 2. Использование дженериков для строгой типизации
interface MyData { id: number }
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
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`информационные`,children:`Информационные`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isActive(): boolean`}),` — Проверяет, активно ли в данный момент прослушивание события.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getElement(): E | undefined`}),` — Возвращает текущий целевой элемент.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`настройка-сеттеры`,children:`Настройка (Сеттеры)`}),`
`,c.jsxs(n.p,{children:[`Все методы этой группы поддерживают чейнинг и автоматически вызывают `,c.jsx(n.code,{children:`reset()`}),`, если событие активно.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setDetail(detail?: D): this`}),` — Изменяет пользовательские данные события.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setElement(elementSelector?: ElementOrString<E> | null): this`}),` — Изменяет целевой элемент (перезапускает прослушивание, если активно).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setElementControl<EC extends HTMLElement>(elementSelector?: ElementOrString<EC> | null): this`}),` — Устанавливает контрольный элемент (если его нет в DOM, событие не сработает).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setListener(listener?: EventListenerDetail<O, D>): this`}),` — Изменяет функцию-обработчик.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOptions(options?: EventOptions): this`}),` — Изменяет параметры прослушивателя (перезапускает прослушивание, если активно).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setType(type: string | string[]): this`}),` — Изменяет тип события (перезапускает прослушивание, если активно).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`start(): this`}),` — Запускает прослушивание событий.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stop(): this`}),` — Останавливает прослушивание.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toggle(activity: boolean): this`}),` — Включает или выключает прослушивание в зависимости от флага.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Перезапускает событие (полезно после смены настроек).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dispatch(detail?: D): this`}),` — Вызывает событие на целевом элементе с передачей данных.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h4,{id:`elementorwindow`,children:c.jsx(n.code,{children:`ElementOrWindow`})}),`
`,c.jsxs(n.p,{children:[`Элемент, на котором может висеть событие: `,c.jsx(n.code,{children:`HTMLElement | SVGElement | Element | Window`}),`.`]}),`
`,c.jsx(n.h4,{id:`elementorstringe`,children:c.jsx(n.code,{children:`ElementOrString<E>`})}),`
`,c.jsxs(n.p,{children:[`Тип для передачи элемента или его селектора: `,c.jsx(n.code,{children:`E | string`}),`.`]}),`
`,c.jsx(n.h4,{id:`eventlistenerdetailo-d`,children:c.jsx(n.code,{children:`EventListenerDetail<O, D>`})}),`
`,c.jsxs(n.p,{children:[`Функция-обработчик события: `,c.jsx(n.code,{children:`(event: O, detail?: D) => void`}),`.`]}),`
`,c.jsx(n.h4,{id:`eventoptions`,children:c.jsx(n.code,{children:`EventOptions`})}),`
`,c.jsxs(n.p,{children:[`Опции прослушивания: `,c.jsx(n.code,{children:`AddEventListenerOptions | boolean | undefined`}),`.`]}),`
`,c.jsx(n.h4,{id:`eventactivityiteme`,children:c.jsx(n.code,{children:`EventActivityItem<E>`})}),`
`,c.jsx(n.p,{children:`Внутренний интерфейс для отслеживания активных слушателей.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: E | undefined`}),` — Целевой элемент.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — Тип события.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listener?: (event: any) => void`}),` — Активная функция.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`observer?: ResizeObserver`}),` — Инстанс наблюдателя (для `,c.jsx(n.code,{children:`resize`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`специальные-события`,children:`Специальные события`}),`
`,c.jsx(n.h3,{id:`resize`,children:c.jsx(n.code,{children:`resize`})}),`
`,c.jsxs(n.p,{children:[`Если тип события установлен в `,c.jsx(n.code,{children:`resize`}),`, класс автоматически использует `,c.jsx(n.code,{children:`ResizeObserver`}),` для отслеживания изменений размера элемента (даже если это не `,c.jsx(n.code,{children:`window`}),`).`]}),`
`,c.jsx(n.h3,{id:`scroll-sync`,children:c.jsx(n.code,{children:`scroll-sync`})}),`
`,c.jsxs(n.p,{children:[`Специальный тип для оптимизированной прокрутки. Внутри использует `,c.jsx(n.code,{children:`requestAnimationFrame`}),`, предотвращая лишние вызовы обработчика и повышая производительность.`]}),`
`,c.jsx(n.p,{children:`Отложенный кадр вызывает обработчик только для запуска слушателя, который запланировал этот кадр. При смене цели отложенные события старого элемента пропускаются.`}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`динамическое-переключение-элемента`,children:`Динамическое переключение элемента`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const tracker = new EventItem('.item-1', 'mousemove', (e) => {
  console.log('Координаты:', e.clientX)
})

tracker.start()

// ... позже переключаем на другой элемент
tracker.setElement('.item-2')
`})}),`
`,c.jsx(n.h3,{id:`использование-customevent-с-данными`,children:`Использование CustomEvent с данными`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const emitter = new EventItem(window, 'my-custom-event')

emitter.setListener((e, detail) => {
  console.log('Получены данные:', e.detail) // данные из CustomEvent
})

emitter.start()

// Отправка события
emitter.dispatch({ userId: 123, action: 'refresh' })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};