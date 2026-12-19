import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Functions/computedAsync - Асинхронное вычисляемое свойство`}),`
`,c.jsx(n.h1,{id:`computedasync`,children:c.jsx(n.code,{children:`computedAsync`})}),`
`,c.jsxs(n.p,{children:[`Создаёт вычисляемое свойство, которое может обрабатывать асинхронные геттеры. В отличие от стандартного `,c.jsx(n.code,{children:`computed`}),` из Vue, `,c.jsx(n.code,{children:`computedAsync`}),` позволяет передавать асинхронные функции, синхронные функции или прямые значения — результат автоматически разворачивается и становится реактивным. Инициализация происходит лениво при первом обращении к свойству.`]}),`
`,c.jsxs(n.p,{children:[`Результат обновляет только актуальное вычисление: поздние результаты и ошибки предыдущих запусков игнорируются. Наблюдатель принадлежит области эффектов, в которой создано свойство, даже если первое чтение произошло позже; при остановке области ожидающие результаты больше не применяются. На сервере возвращается только `,c.jsx(n.code,{children:`initialState`}),`, без выполнения геттера.`]}),`
`,c.jsxs(n.p,{children:[`Возвращённое значение, совпадающее с аргументом `,c.jsx(n.code,{children:`ignore`}),` (по умолчанию `,c.jsx(n.code,{children:`undefined`}),`), игнорируется и не перезаписывает предыдущие данные. Ошибка актуального геттера очищает данные и передаётся в `,c.jsx(n.code,{children:`ErrorCenter`}),` с группой `,c.jsx(n.code,{children:`functional`}),` и кодом `,c.jsx(n.code,{children:`computed-async`}),`. Реактивные зависимости должны быть прочитаны до первого выражения `,c.jsx(n.code,{children:`await`}),`, так как зависимости после асинхронной паузы не отслеживаются наблюдателем.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getter: (() => Promise<R> | R) | Promise<R> | R`}),` — Асинхронная функция, синхронная функция, промис или прямое значение для вычисления результата.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initialState?: (() => I) | I`}),` — Начальное значение результата или функция, вычисляемая один раз при создании (поддерживает независимый тип `,c.jsx(n.code,{children:`I`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ignore?: R`}),` — Значение для исключения из обработки (по умолчанию `,c.jsx(n.code,{children:`undefined`}),`, сохраняя предыдущие данные).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`debugOptions?: DebuggerOptions`}),` — Опции отладки реактивных вычислений Vue.js.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`ComputedRef<R | I | undefined>`}),` — Реактивное вычисляемое свойство с результатом выполнения геттера.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { computedAsync } from '@dxtmisha/functional'

// Начальное значение
const status = computedAsync(async () => {
  await new Promise(resolve => setTimeout(resolve, 1000))
  return 'online'
}, 'offline')
// status.value будет 'offline' сразу, и 'online' через 1 секунду

// Асинхронный геттер
const data = computedAsync(async () => {
  const response = await fetch('/api/data')
  return response.json()
})

// Синхронный геттер
const label = computedAsync(() => 'Hello, World!')

// Прямое значение
const count = computedAsync(42)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};