import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/ResumableTimer - Таймер с паузой`}),`
`,c.jsx(n.h1,{id:`класс-resumabletimer`,children:`Класс ResumableTimer`}),`
`,c.jsx(n.p,{children:`Класс для создания таймера, который можно приостанавливать, возобновлять, сбрасывать и очищать. Он полезен для элементов интерфейса, которым необходимо отслеживать прошедшее время даже при прерывании, таких как прогресс-бары, автоматически закрывающиеся уведомления или слайды.`}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пауза и возобновление`}),` — сохраняет оставшуюся задержку и продолжает обратный отсчёт позже; точность вызова зависит от среды выполнения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отслеживание завершения`}),` — явно отслеживает, закончил ли таймер свое выполнение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Надежная логика`}),` — обрабатывает крайние случаи, такие как возобновление, когда время уже истекло.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fluent Interface`}),` — методы возвращают `,c.jsx(n.code,{children:`this`}),`, что позволяет использовать цепочки вызовов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`ResumableTimer(callback, delay, blockStart)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: FunctionVoid`}),` — функция, которая будет вызвана после задержки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delay: number = 320`}),` — задержка в миллисекундах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`blockStart: boolean = false`}),` — если true, таймер не запустится сразу.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ResumableTimer } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resume(): this`}),` — Запускает или возобновляет таймер.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pause(): this`}),` — Приостанавливает таймер и вычисляет оставшееся время.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Полностью сбрасывает текущее состояние и перезапускает таймер с исходной задержкой.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear(): this`}),` — Полностью останавливает таймер и сбрасывает все внутренние состояния.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`При `,c.jsx(n.code,{children:`delay <= 0`}),` callback выполняется синхронно во время запуска. После завершения `,c.jsx(n.code,{children:`resume()`}),` ничего не делает; `,c.jsx(n.code,{children:`reset()`}),` начинает новый полный интервал. После `,c.jsx(n.code,{children:`clear()`}),` следующий `,c.jsx(n.code,{children:`resume()`}),` также использует полную исходную задержку.`]}),`
`,c.jsxs(n.p,{children:[`Класс не обращается к DOM и может создавать таймеры как в браузере, так и на сервере. Владелец вызывает `,c.jsx(n.code,{children:`clear()`}),` при завершении своей работы, например при размонтировании компонента.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};