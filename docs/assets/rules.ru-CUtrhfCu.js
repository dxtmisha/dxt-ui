import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/rules - Вспомогательные функции`}),`
`,c.jsx(t.h1,{id:`вспомогательные-функции-rules`,children:`Вспомогательные функции (Rules)`}),`
`,c.jsxs(t.p,{children:[`Библиотека `,c.jsx(t.code,{children:`@dxtmisha/styles`}),` предоставляет низкоуровневые вспомогательные функции для проверки типов данных, обхода древовидных структур карт (Sass map), манипуляций со строками и извлечения селекторов.`]}),`
`,c.jsx(t.h2,{id:`функции`,children:`Функции`}),`
`,c.jsx(t.h3,{id:`свойства-css-и-селекторы`,children:`Свойства CSS и селекторы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isCustomVar($value): Boolean`}),` — Проверяет, отформатировано ли значение как CSS Custom Property (например, начинается с `,c.jsx(t.code,{children:`var(`}),` и заканчивается на `,c.jsx(t.code,{children:`)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFirstSelector($selector: &): String`}),` — Извлекает имя первого простого селектора из текущего контекста вложенности.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`работа-с-картами-sass-maps`,children:`Работа с картами (Sass Maps)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMapItem($map, $index, $default: null): Any`}),` — Рекурсивно извлекает значение из древовидной структуры карт по списку ключей или по одному ключу. Возвращает `,c.jsx(t.code,{children:`$default`}),`, если значение не найдено.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMapByIndex($map, $index, $default: null): Any`}),` — Напрямую извлекает значение из карты по ключу, возвращая `,c.jsx(t.code,{children:`$default`}),`, если ключ отсутствует.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setMapItem($map, $index, $value): Map`}),` — Добавляет или обновляет пару ключ-значение в карте и возвращает обновленный объект.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`обработка-строк`,children:`Обработка строк`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`strToList($value, $separator: '.'): List`}),` — Разбивает исходную строку на список подстрок с использованием указанного разделителя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`strReplace($value, $pattern, $replacement): String`}),` — Рекурсивно заменяет все вхождения подстроки поиска на указанную строку замены.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};