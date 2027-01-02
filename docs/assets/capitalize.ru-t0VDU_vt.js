import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/capitalize - Делает первую букву строки заглавной`}),`
`,l.jsx(t.h1,{id:`capitalize`,children:l.jsx(t.code,{children:`capitalize`})}),`
`,l.jsx(t.p,{children:`Преобразует первую букву переданной строки в верхний регистр, сохраняя регистр всех последующих символов без изменений. Полностью изоморфна, учитывает локаль и корректно работает с символами астральной плоскости Юникода.`}),`
`,l.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Поддержка астральной плоскости Юникода и эмодзи`}),` — Корректно обрабатывает символы за пределами базовой многоязычной плоскости (BMP, кодовые точки > `,l.jsx(t.code,{children:`0xFFFF`}),`, включая суррогатные пары, алфавиты SMP и эмодзи), предотвращая разрыв 16-битных суррогатов и повреждение текста.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Капитализация с учетом языковой локали`}),` — Поддерживает языковые особенности регистра (например, турецкая точка над `,l.jsx(t.code,{children:`'i'`}),` -> `,l.jsx(t.code,{children:`'İ'`}),` вместо `,l.jsx(t.code,{children:`'I'`}),`) как через явный код локали BCP 47 (например, `,l.jsx(t.code,{children:`'tr-TR'`}),`), так и через текущую глобальную локаль приложения, получаемую из `,l.jsx(t.code,{children:`Geo.getLocation()`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Сохранение литеральных типов TypeScript`}),` — Поддерживает встроенный тип `,l.jsx(t.code,{children:`Capitalize<T>`}),` для строковых литералов (`,l.jsx(t.code,{children:`'user'`}),` -> `,l.jsx(t.code,{children:`'User'`}),`), обеспечивая строгую типизацию и автодополнение для имен событий, CSS-классов и ключей объектов на этапе компиляции.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Безопасное приведение входных данных`}),` — Использует `,l.jsx(t.code,{children:`toString()`}),` для безопасного преобразования не-строковых примитивов, чисел (`,l.jsx(t.code,{children:`0`}),`, `,l.jsx(t.code,{children:`-42`}),`), логических значений (`,l.jsx(t.code,{children:`false`}),`, `,l.jsx(t.code,{children:`true`}),`), `,l.jsx(t.code,{children:`null`}),` и `,l.jsx(t.code,{children:`undefined`}),` без падений и исключений во время выполнения.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Чистота, детерминированность и безопасность для SSR`}),` — Чистая функция без побочных эффектов и зависимостей от DOM-дерева, выполняющаяся за время $O(n)$ с памятью $O(n)$ для результата при длине строки $n$ в среде Node.js, Nitro, Bun и браузере.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value?: T`}),` — Исходная строка или значение для капитализации. Если значение опущено или равно nullish, возвращается пустая строка.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`locale: boolean | string = false`}),` — Если `,l.jsx(t.code,{children:`true`}),`, используется глобальная локаль приложения из `,l.jsx(t.code,{children:`Geo.getLocation()`}),`; если передана строка, она используется как явный тег локали BCP 47 (например, `,l.jsx(t.code,{children:`'tr-TR'`}),`).`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`T extends string ? Capitalize<T> : string`}),` — Строка с первой заглавной буквой.`]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};