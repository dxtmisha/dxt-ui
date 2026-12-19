import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Поиск и RegExp/getExactSearchExp - Создание RegExp для точного поиска`}),`
`,c.jsx(n.h1,{id:`getexactsearchexp`,children:c.jsx(n.code,{children:`getExactSearchExp`})}),`
`,c.jsxs(n.p,{children:[`Утилита, создающая регистронезависимое регулярное выражение `,c.jsx(n.code,{children:`RegExp`}),` для поиска точного совпадения фразы (без якорей `,c.jsx(n.code,{children:`^`}),` и `,c.jsx(n.code,{children:`$`}),`).`]}),`
`,c.jsxs(n.p,{children:[`В отличие от `,c.jsx(n.code,{children:`getSearchExp`}),`, эта функция ищет фразу целиком как непрерывную подстроку (с экранированием спецсимволов), не разделяя её на отдельные слова.`]}),`
`,c.jsxs(n.p,{children:[`Пустое, null или undefined значение даёт шаблон `,c.jsx(n.code,{children:`()`}),`, совпадающий с пустой строкой внутри любого текста. Строка сохраняет пробелы и не разбивается на слова. Флага `,c.jsx(n.code,{children:`g`}),` нет, повторные вызовы `,c.jsx(n.code,{children:`test()`}),` не меняют результат из-за lastIndex.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: unknown`}),` — (опционально) Строка поиска или значение для точного сопоставления фразы.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`RegExp`}),` — Регулярное выражение с флагом `,c.jsx(n.code,{children:`i`}),` (без учёта регистра) и шаблоном `,c.jsx(n.code,{children:`(:value)`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getExactSearchExp } from '@dxtmisha/functional-basic'

const regex = getExactSearchExp('hello world')

regex.test('say hello world!')      // true — содержит точную фразу
regex.test('HELLO WORLD')           // true — без учёта регистра
regex.test('hello beautiful world') // false — слова разделены
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};