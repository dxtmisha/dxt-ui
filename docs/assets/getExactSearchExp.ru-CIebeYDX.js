import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Поиск и RegExp/getExactSearchExp - Создание RegExp для точного поиска`}),`
`,c.jsx(t.h1,{id:`getexactsearchexp`,children:c.jsx(t.code,{children:`getExactSearchExp`})}),`
`,c.jsxs(t.p,{children:[`Утилита, создающая регистронезависимое регулярное выражение `,c.jsx(t.code,{children:`RegExp`}),` для поиска точного совпадения фразы (без якорей `,c.jsx(t.code,{children:`^`}),` и `,c.jsx(t.code,{children:`$`}),`).`]}),`
`,c.jsxs(t.p,{children:[`В отличие от `,c.jsx(t.code,{children:`getSearchExp`}),`, эта функция ищет фразу целиком как непрерывную подстроку (с экранированием спецсимволов), не разделяя её на отдельные слова.`]}),`
`,c.jsxs(t.p,{children:[`Пустое, null или undefined значение даёт шаблон `,c.jsx(t.code,{children:`()`}),`, совпадающий с пустой строкой внутри любого текста. Строка сохраняет пробелы и не разбивается на слова. Флага `,c.jsx(t.code,{children:`g`}),` нет, повторные вызовы `,c.jsx(t.code,{children:`test()`}),` не меняют результат из-за lastIndex.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search?: unknown`}),` — (опционально) Строка поиска или значение для точного сопоставления фразы.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`RegExp`}),` — Регулярное выражение с флагом `,c.jsx(t.code,{children:`i`}),` (без учёта регистра) и шаблоном `,c.jsx(t.code,{children:`(:value)`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getExactSearchExp } from '@dxtmisha/functional-basic'

const regex = getExactSearchExp('hello world')

regex.test('say hello world!')      // true — содержит точную фразу
regex.test('HELLO WORLD')           // true — без учёта регистра
regex.test('hello beautiful world') // false — слова разделены
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};