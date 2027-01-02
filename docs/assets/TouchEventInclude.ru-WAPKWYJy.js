import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/TouchEventInclude - Обработчик жестов касания и мыши`}),`
`,c.jsx(t.h1,{id:`класс-toucheventinclude`,children:`Класс TouchEventInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`TouchEventInclude`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` обрабатывает жесты перетаскивания для касания и мыши с определением направления свайпа (порог `,c.jsx(t.code,{children:`±80px`}),`), синхронизацией CSS-переменных (`,c.jsx(t.code,{children:`--sys-touch-start-x/y`}),`, `,c.jsx(t.code,{children:`--sys-touch-move-x/y`}),`), защитой от асинхронных гонок и чистой очисткой таймеров.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единые обработчики касания и мыши`}),` — предоставляет готовые объекты `,c.jsx(t.code,{children:`onTouch`}),` (`,c.jsx(t.code,{children:`onTouchstart`}),`, `,c.jsx(t.code,{children:`onTouchmove`}),`, `,c.jsx(t.code,{children:`onTouchend`}),`, `,c.jsx(t.code,{children:`onTouchcancel`}),`) и `,c.jsx(t.code,{children:`onMouse`}),` (`,c.jsx(t.code,{children:`onMousedown`}),`, `,c.jsx(t.code,{children:`onMousemove`}),`, `,c.jsx(t.code,{children:`onMouseup`}),`) с ранним выходом при движении без активного нажатия.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Симметричное определение направления`}),` — классифицирует горизонтальные (`,c.jsx(t.code,{children:`'left'`}),` / `,c.jsx(t.code,{children:`'right'`}),` / `,c.jsx(t.code,{children:`'none'`}),`) и вертикальные (`,c.jsx(t.code,{children:`'top'`}),` / `,c.jsx(t.code,{children:`'bottom'`}),` / `,c.jsx(t.code,{children:`'none'`}),`) смещения симметрично по порогу `,c.jsx(t.code,{children:`±80px`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка HTML и SVG-целей`}),` — использует переданный `,c.jsx(t.code,{children:`Ref<HTMLElement | undefined>`}),` или ближайшего предка `,c.jsx(t.code,{children:`[data-touch]`}),` от любого `,c.jsx(t.code,{children:`Element`}),` (включая `,c.jsx(t.code,{children:`<svg>`}),` / `,c.jsx(t.code,{children:`<path>`}),` иконки) и кэширует активный элемент для корректного сброса при отпускании вне `,c.jsx(t.code,{children:`[data-touch]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от асинхронных гонок и отложенный сброс`}),` — поддерживает синхронные и асинхронные колбэки `,c.jsx(t.code,{children:`move`}),` / `,c.jsx(t.code,{children:`end`}),` через `,c.jsx(t.code,{children:`executePromise`}),` с монотонным счётчиком жестов, отбрасывающим устаревшие промисы; при возврате `,c.jsx(t.code,{children:`false`}),` из `,c.jsx(t.code,{children:`end`}),` после движения откладывает очистку CSS-переменных на `,c.jsx(t.code,{children:`400ms`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Явная очистка (`,c.jsx(t.code,{children:`destroy()`}),`) и SSR-безопасность`]}),` — защищает DOM-проверки через `,c.jsx(t.code,{children:`isDomRuntime()`}),` и предоставляет метод `,c.jsx(t.code,{children:`destroy()`}),` для мгновенной отмены таймеров, очистки реактивных `,c.jsx(t.code,{children:`ref`}),` и удаления CSS-переменных.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Инициализирует обработчики жестов касания и мыши с необязательными колбэками жизненного цикла и ссылкой на целевой элемент.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`start?: (mouse: TouchEventClient, touche?: Touch) => void`}),` — Необязательный колбэк начала жеста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`move?: TouchEventCallback`}),` — Необязательный синхронный/асинхронный колбэк движения; возврат `,c.jsx(t.code,{children:`false`}),` отменяет обновление `,c.jsx(t.code,{children:`--sys-touch-move-x/y`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`end?: TouchEventCallback`}),` — Необязательный синхронный/асинхронный колбэк завершения жеста; возврат `,c.jsx(t.code,{children:`false`}),` откладывает очистку CSS-переменных на `,c.jsx(t.code,{children:`400ms`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: Ref<HTMLElement | undefined>`}),` — Необязательная ссылка на целевой элемент (по умолчанию ищется ближайший предок `,c.jsx(t.code,{children:`[data-touch]`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`TouchEventInclude`}),` — Инициализированный экземпляр обработчика жестов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { TouchEventInclude } from '@dxtmisha/constructor'

const touchEvent = new TouchEventInclude(
  undefined,
  (_typeX, _typeY, _clientX, clientY) => clientY >= 0,
  (_typeX, typeY) => typeY !== 'bottom'
)
`})}),`
`,c.jsx(t.h3,{id:`жизненный-цикл-и-очистка`,children:`Жизненный цикл и очистка`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`destroy(): this`}),` — Увеличивает счётчик жестов, отменяет отложенный таймер сброса, очищает реактивные координаты и удаляет CSS-переменные `,c.jsx(t.code,{children:`--sys-touch-*`}),` с активного элемента.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`реактивные-свойства-и-обработчики`,children:`Реактивные свойства и обработчики`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly touche: Ref<Touch | undefined>`}),` — Начальная точка касания `,c.jsx(t.code,{children:`Touch`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly toucheMove: Ref<Touch | undefined>`}),` — Текущая точка касания `,c.jsx(t.code,{children:`Touch`}),` во время движения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly mouse: Ref<TouchEventClient | undefined>`}),` — Начальные координаты указателя `,c.jsx(t.code,{children:`{ x, y }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly mouseMove: Ref<TouchEventClient | undefined>`}),` — Текущие координаты указателя `,c.jsx(t.code,{children:`{ x, y }`}),` во время движения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly onTouch`}),` — Объект обработчиков `,c.jsx(t.code,{children:`onTouchstart`}),`, `,c.jsx(t.code,{children:`onTouchmove`}),`, `,c.jsx(t.code,{children:`onTouchend`}),`, `,c.jsx(t.code,{children:`onTouchcancel`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly onMouse`}),` — Объект обработчиков `,c.jsx(t.code,{children:`onMousedown`}),`, `,c.jsx(t.code,{children:`onMousemove`}),`, `,c.jsx(t.code,{children:`onMouseup`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`toucheventtypex--toucheventtypey`,children:`TouchEventTypeX / TouchEventTypeY`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TouchEventTypeX`}),`: `,c.jsx(t.code,{children:`'left' | 'right' | 'none'`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TouchEventTypeY`}),`: `,c.jsx(t.code,{children:`'top' | 'bottom' | 'none'`})]}),`
`]}),`
`,c.jsx(t.h3,{id:`toucheventclient`,children:`TouchEventClient`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`x: number`}),` — Горизонтальная координата или смещение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`y: number`}),` — Вертикальная координата или смещение.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`toucheventcallback`,children:`TouchEventCallback`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`(typeX: TouchEventTypeX, typeY: TouchEventTypeY, clientX: number, clientY: number, mouse?: TouchEventClient, mouseMove?: TouchEventClient, touche?: Touch, toucheMove?: Touch) => Promise<boolean> | boolean`})}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ActionSheet`}),` лениво создаёт `,c.jsx(t.code,{children:`TouchEventInclude`}),` при включённом `,c.jsx(t.code,{children:`touchClose`}),` и передаёт `,c.jsx(t.code,{children:`onTouch`}),` на элемент захвата свайпа, помечая контейнер атрибутом `,c.jsx(t.code,{children:`data-touch="touch"`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:"const binds = touchEvent.onTouch\n// Передайте `{ ...binds }` на элемент заголовка свайпа внутри контейнера `[data-touch]`\n"})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};