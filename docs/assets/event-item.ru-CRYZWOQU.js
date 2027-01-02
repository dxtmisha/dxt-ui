import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/7. Управление событиями`}),`
`,c.jsx(t.h1,{id:`управление-событиями`,children:`Управление событиями`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`EventItem`}),` — это продвинутая обертка для управления слушателями событий на DOM-элементах или объекте `,c.jsx(t.code,{children:`window`}),`. Он упрощает весь жизненный цикл событий, обеспечивает автоматический контроль наличия элемента в DOM и предоставляет встроенные оптимизации для высокочастотных событий.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { EventItem } from '@dxtmisha/functional-basic'

// 1. Инициализация
const event = new EventItem('.my-button', 'click', () => {
  console.log('Клик по кнопке!')
})

// 2. Управление жизненным циклом
event.start()  // Запустить прослушивание
event.stop()   // Остановить
event.toggle(true) // Переключить состояние
`})}),`
`,c.jsx(t.h2,{id:`мониторинг-элементов`,children:`Мониторинг элементов`}),`
`,c.jsxs(t.p,{children:[`Одной из ключевых особенностей `,c.jsx(t.code,{children:`EventItem`}),` является автоматическая деактивация события, если целевой элемент (или контрольный элемент) удаляется из DOM. Это предотвращает утечки памяти и ошибки в динамических интерфейсах.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Событие автоматически остановится, если элемент .my-button исчезнет из DOM
const event = new EventItem('.my-button', 'scroll', handler)
event.start()
`})}),`
`,c.jsx(t.h2,{id:`оптимизация-производительности`,children:`Оптимизация производительности`}),`
`,c.jsx(t.p,{children:`Класс включает встроенные механизмы оптимизации для тяжелых событий, таких как изменение размера окна или синхронизация прокрутки.`}),`
`,c.jsxs(t.h3,{id:`тип-resize`,children:[`Тип `,c.jsx(t.code,{children:`resize`})]}),`
`,c.jsxs(t.p,{children:[`Использует `,c.jsx(t.code,{children:`ResizeObserver`}),` вместо стандартного события `,c.jsx(t.code,{children:`resize`}),`, что позволяет отслеживать изменение размера конкретного элемента, а не только всего окна.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const resizeEvent = new EventItem('.container', 'resize', (entry) => {
  console.log('Новая ширина:', entry.contentRect.width)
})
`})}),`
`,c.jsxs(t.h3,{id:`тип-scroll-sync`,children:[`Тип `,c.jsx(t.code,{children:`scroll-sync`})]}),`
`,c.jsxs(t.p,{children:[`Оптимизирует обработку прокрутки через `,c.jsx(t.code,{children:`requestAnimationFrame`}),`, предотвращая избыточные вызовы обработчика и снижая нагрузку на процессор.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const scrollEvent = new EventItem(window, 'scroll-sync', () => {
  // Выполнится максимально плавно
})
`})}),`
`,c.jsx(t.h2,{id:`ручной-запуск-событий`,children:`Ручной запуск событий`}),`
`,c.jsxs(t.p,{children:[`Вы можете вручную инициировать выполнение события на целевом элементе через метод `,c.jsx(t.code,{children:`dispatch`}),`. Это полезно для программной имитации действий пользователя.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Имитация клика
event.dispatch()

// Передача дополнительных данных (detail)
const customEvent = new EventItem(window, 'my-event', (e, detail) => {
  console.log('Данные:', detail)
})
customEvent.dispatch({ id: 123 })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};