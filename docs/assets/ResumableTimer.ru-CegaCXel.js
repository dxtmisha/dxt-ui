import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ResumableTimer - Таймер с паузой`}),`
`,c.jsx(t.h1,{id:`класс-resumabletimer`,children:`Класс ResumableTimer`}),`
`,c.jsx(t.p,{children:`Класс для создания таймера, который можно приостанавливать, возобновлять, сбрасывать и очищать. Он полезен для элементов интерфейса, которым необходимо отслеживать прошедшее время даже при прерывании, таких как прогресс-бары, автоматически закрывающиеся уведомления или слайды.`}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пауза и возобновление`}),` — сохраняет оставшуюся задержку и продолжает обратный отсчёт позже; точность вызова зависит от среды выполнения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отслеживание завершения`}),` — явно отслеживает, закончил ли таймер свое выполнение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Надежная логика`}),` — обрабатывает крайние случаи, такие как возобновление, когда время уже истекло.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fluent Interface`}),` — методы возвращают `,c.jsx(t.code,{children:`this`}),`, что позволяет использовать цепочки вызовов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`ResumableTimer(callback, delay, blockStart)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: FunctionVoid`}),` — функция, которая будет вызвана после задержки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delay: number = 320`}),` — задержка в миллисекундах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`blockStart: boolean = false`}),` — если true, таймер не запустится сразу.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ResumableTimer } from '@dxtmisha/functional-basic'

// 1. Базовая инициализация (запускается сразу)
const timer = new ResumableTimer(() => {
  console.log('Таймер завершен!')
}, 5000)

// 2. Инициализация без немедленного запуска
const delayedTimer = new ResumableTimer(
  () => console.log('Задача запущена!'),
  3000,
  true
)

delayedTimer.resume() // Запуск вручную
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resume(): this`}),` — Запускает или возобновляет таймер.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pause(): this`}),` — Приостанавливает таймер и вычисляет оставшееся время.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Полностью сбрасывает текущее состояние и перезапускает таймер с исходной задержкой.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear(): this`}),` — Полностью останавливает таймер и сбрасывает все внутренние состояния.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`При `,c.jsx(t.code,{children:`delay <= 0`}),` callback выполняется синхронно во время запуска. После завершения `,c.jsx(t.code,{children:`resume()`}),` ничего не делает; `,c.jsx(t.code,{children:`reset()`}),` начинает новый полный интервал. После `,c.jsx(t.code,{children:`clear()`}),` следующий `,c.jsx(t.code,{children:`resume()`}),` также использует полную исходную задержку.`]}),`
`,c.jsxs(t.p,{children:[`Класс не обращается к DOM и может создавать таймеры как в браузере, так и на сервере. Владелец вызывает `,c.jsx(t.code,{children:`clear()`}),` при завершении своей работы, например при размонтировании компонента.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};