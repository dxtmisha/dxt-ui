import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/computedAsync - Асинхронное вычисляемое свойство`}),`
`,c.jsx(t.h1,{id:`computedasync`,children:c.jsx(t.code,{children:`computedAsync`})}),`
`,c.jsxs(t.p,{children:[`Создаёт вычисляемое свойство, которое может обрабатывать асинхронные геттеры. В отличие от стандартного `,c.jsx(t.code,{children:`computed`}),` из Vue, `,c.jsx(t.code,{children:`computedAsync`}),` позволяет передавать асинхронные функции, синхронные функции или прямые значения — результат автоматически разворачивается и становится реактивным. Инициализация происходит лениво при первом обращении к свойству.`]}),`
`,c.jsxs(t.p,{children:[`Результат обновляет только актуальное вычисление: поздние результаты и ошибки предыдущих запусков игнорируются. Наблюдатель принадлежит области эффектов, в которой создано свойство, даже если первое чтение произошло позже; при остановке области ожидающие результаты больше не применяются. На сервере возвращается только `,c.jsx(t.code,{children:`initialState`}),`, без выполнения геттера.`]}),`
`,c.jsxs(t.p,{children:[`Возвращённое значение, совпадающее с аргументом `,c.jsx(t.code,{children:`ignore`}),` (по умолчанию `,c.jsx(t.code,{children:`undefined`}),`), игнорируется и не перезаписывает предыдущие данные. Ошибка актуального геттера очищает данные и передаётся в `,c.jsx(t.code,{children:`ErrorCenter`}),` с группой `,c.jsx(t.code,{children:`functional`}),` и кодом `,c.jsx(t.code,{children:`computed-async`}),`. Реактивные зависимости должны быть прочитаны до первого выражения `,c.jsx(t.code,{children:`await`}),`, так как зависимости после асинхронной паузы не отслеживаются наблюдателем.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getter: (() => Promise<R> | R) | Promise<R> | R`}),` — Асинхронная функция, синхронная функция, промис или прямое значение для вычисления результата.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initialState?: (() => I) | I`}),` — Начальное значение результата или функция, вычисляемая один раз при создании (поддерживает независимый тип `,c.jsx(t.code,{children:`I`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ignore?: R`}),` — Значение для исключения из обработки (по умолчанию `,c.jsx(t.code,{children:`undefined`}),`, сохраняя предыдущие данные).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`debugOptions?: DebuggerOptions`}),` — Опции отладки реактивных вычислений Vue.js.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`ComputedRef<R | I | undefined>`}),` — Реактивное вычисляемое свойство с результатом выполнения геттера.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { computedAsync } from '@dxtmisha/functional'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};