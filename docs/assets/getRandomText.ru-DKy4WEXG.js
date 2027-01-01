import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/getRandomText - Генерация случайного текста`}),`
`,c.jsx(t.h1,{id:`getrandomtext`,children:c.jsx(t.code,{children:`getRandomText`})}),`
`,c.jsx(t.p,{children:`Генерирует строку, состоящую из случайного количества «слов». Под словом понимается последовательность одинаковых символов заданной длины. Функция полезна для заполнения интерфейса заглушками (placeholder), похожими на текст, но не имеющими смысла или языковой привязки.`}),`
`,c.jsxs(t.p,{children:[`Она работает на основе утилит `,c.jsx(t.code,{children:`random`}),` (для выбора случайных чисел) и `,c.jsx(t.code,{children:`strFill`}),` (для заполнения слова символами).`]}),`
`,c.jsxs(t.p,{children:[`Каждое слово повторяет строковое представление `,c.jsx(t.code,{children:`symbol`}),`; границы длины задают число повторений. Для многосимвольного значения `,c.jsx(t.code,{children:`'ab'`}),` три повторения дают `,c.jsx(t.code,{children:`'ababab'`}),`. Null-символ создаёт пустые слова с сохранением пробелов-разделителей. Undefined-символ использует значение по умолчанию `,c.jsx(t.code,{children:`'#'`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`min?: number`}),` — (Необязательно) Минимальное количество слов в итоговой строке. По умолчанию `,c.jsx(t.code,{children:`1`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`max?: number`}),` — (Необязательно) Максимальное количество слов в итоговой строке. По умолчанию `,c.jsx(t.code,{children:`10`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`symbol?: unknown`}),` — (Необязательно) Значение для повторения внутри каждого слова, преобразуемое через `,c.jsx(t.code,{children:`strFill`}),`. По умолчанию `,c.jsx(t.code,{children:`'#'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lengthMin?: number`}),` — (Необязательно) Минимальное количество повторений в слове. По умолчанию `,c.jsx(t.code,{children:`2`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lengthMax?: number`}),` — (Необязательно) Максимальное количество повторений в слове. По умолчанию `,c.jsx(t.code,{children:`12`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string`}),` — Строку, состоящую из слов, разделённых пробелами.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getRandomText } from '@dxtmisha/functional-basic'

// Сгенерирует от 2 до 5 слов, состоящих из символа '#'
// Длина каждого слова от 2 до 12 символов
console.log(getRandomText(2, 5)) // '#### ## #######'

// Генерация точного числа слов (3) из определенного символа ('*')
// Длина слов строго по 5 символов
console.log(getRandomText(3, 3, '*', 5, 5)) // '***** ***** *****'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};