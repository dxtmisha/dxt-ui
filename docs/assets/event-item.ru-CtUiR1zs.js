import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/7. Управление событиями`}),`
`,c.jsx(n.h1,{id:`управление-событиями`,children:`Управление событиями`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`EventItem`}),` — это продвинутая обертка для управления слушателями событий на DOM-элементах или объекте `,c.jsx(n.code,{children:`window`}),`. Он упрощает весь жизненный цикл событий, обеспечивает автоматический контроль наличия элемента в DOM и предоставляет встроенные оптимизации для высокочастотных событий.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { EventItem } from '@dxtmisha/functional-basic'

// 1. Инициализация
const event = new EventItem('.my-button', 'click', () => {
  console.log('Клик по кнопке!')
})

// 2. Управление жизненным циклом
event.start()  // Запустить прослушивание
event.stop()   // Остановить
event.toggle(true) // Переключить состояние
`})}),`
`,c.jsx(n.h2,{id:`мониторинг-элементов`,children:`Мониторинг элементов`}),`
`,c.jsxs(n.p,{children:[`Одной из ключевых особенностей `,c.jsx(n.code,{children:`EventItem`}),` является автоматическая деактивация события, если целевой элемент (или контрольный элемент) удаляется из DOM. Это предотвращает утечки памяти и ошибки в динамических интерфейсах.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Событие автоматически остановится, если элемент .my-button исчезнет из DOM
const event = new EventItem('.my-button', 'scroll', handler)
event.start()
`})}),`
`,c.jsx(n.h2,{id:`оптимизация-производительности`,children:`Оптимизация производительности`}),`
`,c.jsx(n.p,{children:`Класс включает встроенные механизмы оптимизации для тяжелых событий, таких как изменение размера окна или синхронизация прокрутки.`}),`
`,c.jsxs(n.h3,{id:`тип-resize`,children:[`Тип `,c.jsx(n.code,{children:`resize`})]}),`
`,c.jsxs(n.p,{children:[`Использует `,c.jsx(n.code,{children:`ResizeObserver`}),` вместо стандартного события `,c.jsx(n.code,{children:`resize`}),`, что позволяет отслеживать изменение размера конкретного элемента, а не только всего окна.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const resizeEvent = new EventItem('.container', 'resize', (entry) => {
  console.log('Новая ширина:', entry.contentRect.width)
})
`})}),`
`,c.jsxs(n.h3,{id:`тип-scroll-sync`,children:[`Тип `,c.jsx(n.code,{children:`scroll-sync`})]}),`
`,c.jsxs(n.p,{children:[`Оптимизирует обработку прокрутки через `,c.jsx(n.code,{children:`requestAnimationFrame`}),`, предотвращая избыточные вызовы обработчика и снижая нагрузку на процессор.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const scrollEvent = new EventItem(window, 'scroll-sync', () => {
  // Выполнится максимально плавно
})
`})}),`
`,c.jsx(n.h2,{id:`ручной-запуск-событий`,children:`Ручной запуск событий`}),`
`,c.jsxs(n.p,{children:[`Вы можете вручную инициировать выполнение события на целевом элементе через метод `,c.jsx(n.code,{children:`dispatch`}),`. Это полезно для программной имитации действий пользователя.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Имитация клика
event.dispatch()

// Передача дополнительных данных (detail)
const customEvent = new EventItem(window, 'my-event', (e, detail) => {
  console.log('Данные:', detail)
})
customEvent.dispatch({ id: 123 })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};