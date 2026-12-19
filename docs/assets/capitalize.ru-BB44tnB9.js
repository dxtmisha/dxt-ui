import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/capitalize - Делает первую букву строки заглавной`}),`
`,l.jsx(n.h1,{id:`capitalize`,children:l.jsx(n.code,{children:`capitalize`})}),`
`,l.jsx(n.p,{children:`Преобразует первую букву переданной строки в верхний регистр, сохраняя регистр всех последующих символов без изменений. Полностью изоморфна, учитывает локаль и корректно работает с символами астральной плоскости Юникода.`}),`
`,l.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Поддержка астральной плоскости Юникода и эмодзи`}),` — Корректно обрабатывает символы за пределами базовой многоязычной плоскости (BMP, кодовые точки > `,l.jsx(n.code,{children:`0xFFFF`}),`, включая суррогатные пары, алфавиты SMP и эмодзи), предотвращая разрыв 16-битных суррогатов и повреждение текста.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Капитализация с учетом языковой локали`}),` — Поддерживает языковые особенности регистра (например, турецкая точка над `,l.jsx(n.code,{children:`'i'`}),` -> `,l.jsx(n.code,{children:`'İ'`}),` вместо `,l.jsx(n.code,{children:`'I'`}),`) как через явный код локали BCP 47 (например, `,l.jsx(n.code,{children:`'tr-TR'`}),`), так и через текущую глобальную локаль приложения, получаемую из `,l.jsx(n.code,{children:`Geo.getLocation()`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Сохранение литеральных типов TypeScript`}),` — Поддерживает встроенный тип `,l.jsx(n.code,{children:`Capitalize<T>`}),` для строковых литералов (`,l.jsx(n.code,{children:`'user'`}),` -> `,l.jsx(n.code,{children:`'User'`}),`), обеспечивая строгую типизацию и автодополнение для имен событий, CSS-классов и ключей объектов на этапе компиляции.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Безопасное приведение входных данных`}),` — Использует `,l.jsx(n.code,{children:`toString()`}),` для безопасного преобразования не-строковых примитивов, чисел (`,l.jsx(n.code,{children:`0`}),`, `,l.jsx(n.code,{children:`-42`}),`), логических значений (`,l.jsx(n.code,{children:`false`}),`, `,l.jsx(n.code,{children:`true`}),`), `,l.jsx(n.code,{children:`null`}),` и `,l.jsx(n.code,{children:`undefined`}),` без падений и исключений во время выполнения.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Чистота, детерминированность и безопасность для SSR`}),` — Чистая функция без побочных эффектов и зависимостей от DOM-дерева, выполняющаяся за время $O(n)$ с памятью $O(n)$ для результата при длине строки $n$ в среде Node.js, Nitro, Bun и браузере.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value?: T`}),` — Исходная строка или значение для капитализации. Если значение опущено или равно nullish, возвращается пустая строка.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`locale: boolean | string = false`}),` — Если `,l.jsx(n.code,{children:`true`}),`, используется глобальная локаль приложения из `,l.jsx(n.code,{children:`Geo.getLocation()`}),`; если передана строка, она используется как явный тег локали BCP 47 (например, `,l.jsx(n.code,{children:`'tr-TR'`}),`).`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`T extends string ? Capitalize<T> : string`}),` — Строка с первой заглавной буквой.`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { capitalize, Geo } from '@dxtmisha/functional-basic'

// 1. Базовая капитализация
console.log(capitalize('hello'))     // 'Hello'
console.log(capitalize('helloWorld')) // 'HelloWorld' (регистр последующих символов сохраняется)
console.log(capitalize('A'))          // 'A'
console.log(capitalize(''))           // ''

// 2. Капитализация с учетом локали (турецкая 'i' с точкой)
console.log(capitalize('istanbul', false))     // 'Istanbul'
console.log(capitalize('istanbul', 'tr-TR'))   // 'İstanbul'

// Использование глобальной локали через Geo
Geo.set('tr-TR')
console.log(capitalize('i', true))             // 'İ'

// 3. Символы астральной плоскости Юникода и суррогатные пары (> 0xFFFF)
console.log(capitalize('𐐨abc'))                // '𐐀abc' (буква Deseret 'ee' -> 'Ee')
console.log(capitalize('🚀rocket'))             // '🚀rocket' (эмодзи сохраняется без повреждения)

// 4. Безопасное приведение не-строковых типов
console.log(capitalize(0))                     // '0'
console.log(capitalize(false))                 // 'False'
console.log(capitalize(null))                  // ''
console.log(capitalize(undefined))             // ''

// 5. Вывод литерального типа TypeScript
const status = capitalize('active' as const)
// Тип переменной status строго 'Active'
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};