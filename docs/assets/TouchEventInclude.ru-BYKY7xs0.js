import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/TouchEventInclude - Обработчик жестов касания и мыши`}),`
`,c.jsx(n.h1,{id:`класс-toucheventinclude`,children:`Класс TouchEventInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`TouchEventInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` обрабатывает жесты перетаскивания для касания и мыши с определением направления свайпа (порог `,c.jsx(n.code,{children:`±80px`}),`), синхронизацией CSS-переменных (`,c.jsx(n.code,{children:`--sys-touch-start-x/y`}),`, `,c.jsx(n.code,{children:`--sys-touch-move-x/y`}),`), защитой от асинхронных гонок и чистой очисткой таймеров.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единые обработчики касания и мыши`}),` — предоставляет готовые объекты `,c.jsx(n.code,{children:`onTouch`}),` (`,c.jsx(n.code,{children:`onTouchstart`}),`, `,c.jsx(n.code,{children:`onTouchmove`}),`, `,c.jsx(n.code,{children:`onTouchend`}),`, `,c.jsx(n.code,{children:`onTouchcancel`}),`) и `,c.jsx(n.code,{children:`onMouse`}),` (`,c.jsx(n.code,{children:`onMousedown`}),`, `,c.jsx(n.code,{children:`onMousemove`}),`, `,c.jsx(n.code,{children:`onMouseup`}),`) с ранним выходом при движении без активного нажатия.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Симметричное определение направления`}),` — классифицирует горизонтальные (`,c.jsx(n.code,{children:`'left'`}),` / `,c.jsx(n.code,{children:`'right'`}),` / `,c.jsx(n.code,{children:`'none'`}),`) и вертикальные (`,c.jsx(n.code,{children:`'top'`}),` / `,c.jsx(n.code,{children:`'bottom'`}),` / `,c.jsx(n.code,{children:`'none'`}),`) смещения симметрично по порогу `,c.jsx(n.code,{children:`±80px`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка HTML и SVG-целей`}),` — использует переданный `,c.jsx(n.code,{children:`Ref<HTMLElement | undefined>`}),` или ближайшего предка `,c.jsx(n.code,{children:`[data-touch]`}),` от любого `,c.jsx(n.code,{children:`Element`}),` (включая `,c.jsx(n.code,{children:`<svg>`}),` / `,c.jsx(n.code,{children:`<path>`}),` иконки) и кэширует активный элемент для корректного сброса при отпускании вне `,c.jsx(n.code,{children:`[data-touch]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от асинхронных гонок и отложенный сброс`}),` — поддерживает синхронные и асинхронные колбэки `,c.jsx(n.code,{children:`move`}),` / `,c.jsx(n.code,{children:`end`}),` через `,c.jsx(n.code,{children:`executePromise`}),` с монотонным счётчиком жестов, отбрасывающим устаревшие промисы; при возврате `,c.jsx(n.code,{children:`false`}),` из `,c.jsx(n.code,{children:`end`}),` после движения откладывает очистку CSS-переменных на `,c.jsx(n.code,{children:`400ms`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Явная очистка (`,c.jsx(n.code,{children:`destroy()`}),`) и SSR-безопасность`]}),` — защищает DOM-проверки через `,c.jsx(n.code,{children:`isDomRuntime()`}),` и предоставляет метод `,c.jsx(n.code,{children:`destroy()`}),` для мгновенной отмены таймеров, очистки реактивных `,c.jsx(n.code,{children:`ref`}),` и удаления CSS-переменных.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Инициализирует обработчики жестов касания и мыши с необязательными колбэками жизненного цикла и ссылкой на целевой элемент.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`start?: (mouse: TouchEventClient, touche?: Touch) => void`}),` — Необязательный колбэк начала жеста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`move?: TouchEventCallback`}),` — Необязательный синхронный/асинхронный колбэк движения; возврат `,c.jsx(n.code,{children:`false`}),` отменяет обновление `,c.jsx(n.code,{children:`--sys-touch-move-x/y`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`end?: TouchEventCallback`}),` — Необязательный синхронный/асинхронный колбэк завершения жеста; возврат `,c.jsx(n.code,{children:`false`}),` откладывает очистку CSS-переменных на `,c.jsx(n.code,{children:`400ms`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: Ref<HTMLElement | undefined>`}),` — Необязательная ссылка на целевой элемент (по умолчанию ищется ближайший предок `,c.jsx(n.code,{children:`[data-touch]`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`TouchEventInclude`}),` — Инициализированный экземпляр обработчика жестов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { TouchEventInclude } from '@dxtmisha/constructor'

const touchEvent = new TouchEventInclude(
  undefined,
  (_typeX, _typeY, _clientX, clientY) => clientY >= 0,
  (_typeX, typeY) => typeY !== 'bottom'
)
`})}),`
`,c.jsx(n.h3,{id:`жизненный-цикл-и-очистка`,children:`Жизненный цикл и очистка`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`destroy(): this`}),` — Увеличивает счётчик жестов, отменяет отложенный таймер сброса, очищает реактивные координаты и удаляет CSS-переменные `,c.jsx(n.code,{children:`--sys-touch-*`}),` с активного элемента.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`реактивные-свойства-и-обработчики`,children:`Реактивные свойства и обработчики`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly touche: Ref<Touch | undefined>`}),` — Начальная точка касания `,c.jsx(n.code,{children:`Touch`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly toucheMove: Ref<Touch | undefined>`}),` — Текущая точка касания `,c.jsx(n.code,{children:`Touch`}),` во время движения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly mouse: Ref<TouchEventClient | undefined>`}),` — Начальные координаты указателя `,c.jsx(n.code,{children:`{ x, y }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly mouseMove: Ref<TouchEventClient | undefined>`}),` — Текущие координаты указателя `,c.jsx(n.code,{children:`{ x, y }`}),` во время движения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly onTouch`}),` — Объект обработчиков `,c.jsx(n.code,{children:`onTouchstart`}),`, `,c.jsx(n.code,{children:`onTouchmove`}),`, `,c.jsx(n.code,{children:`onTouchend`}),`, `,c.jsx(n.code,{children:`onTouchcancel`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly onMouse`}),` — Объект обработчиков `,c.jsx(n.code,{children:`onMousedown`}),`, `,c.jsx(n.code,{children:`onMousemove`}),`, `,c.jsx(n.code,{children:`onMouseup`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`toucheventtypex--toucheventtypey`,children:`TouchEventTypeX / TouchEventTypeY`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TouchEventTypeX`}),`: `,c.jsx(n.code,{children:`'left' | 'right' | 'none'`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TouchEventTypeY`}),`: `,c.jsx(n.code,{children:`'top' | 'bottom' | 'none'`})]}),`
`]}),`
`,c.jsx(n.h3,{id:`toucheventclient`,children:`TouchEventClient`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`x: number`}),` — Горизонтальная координата или смещение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`y: number`}),` — Вертикальная координата или смещение.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`toucheventcallback`,children:`TouchEventCallback`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`(typeX: TouchEventTypeX, typeY: TouchEventTypeY, clientX: number, clientY: number, mouse?: TouchEventClient, mouseMove?: TouchEventClient, touche?: Touch, toucheMove?: Touch) => Promise<boolean> | boolean`})}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ActionSheet`}),` лениво создаёт `,c.jsx(n.code,{children:`TouchEventInclude`}),` при включённом `,c.jsx(n.code,{children:`touchClose`}),` и передаёт `,c.jsx(n.code,{children:`onTouch`}),` на элемент захвата свайпа, помечая контейнер атрибутом `,c.jsx(n.code,{children:`data-touch="touch"`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:"const binds = touchEvent.onTouch\n// Передайте `{ ...binds }` на элемент заголовка свайпа внутри контейнера `[data-touch]`\n"})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};