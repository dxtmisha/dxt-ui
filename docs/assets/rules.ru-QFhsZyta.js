import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/styles/rules - Вспомогательные функции`}),`
`,c.jsx(n.h1,{id:`вспомогательные-функции-rules`,children:`Вспомогательные функции (Rules)`}),`
`,c.jsxs(n.p,{children:[`Библиотека `,c.jsx(n.code,{children:`@dxtmisha/styles`}),` предоставляет низкоуровневые вспомогательные функции для проверки типов данных, обхода древовидных структур карт (Sass map), манипуляций со строками и извлечения селекторов.`]}),`
`,c.jsx(n.h2,{id:`функции`,children:`Функции`}),`
`,c.jsx(n.h3,{id:`свойства-css-и-селекторы`,children:`Свойства CSS и селекторы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isCustomVar($value): Boolean`}),` — Проверяет, отформатировано ли значение как CSS Custom Property (например, начинается с `,c.jsx(n.code,{children:`var(`}),` и заканчивается на `,c.jsx(n.code,{children:`)`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFirstSelector($selector: &): String`}),` — Извлекает имя первого простого селектора из текущего контекста вложенности.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`работа-с-картами-sass-maps`,children:`Работа с картами (Sass Maps)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMapItem($map, $index, $default: null): Any`}),` — Рекурсивно извлекает значение из древовидной структуры карт по списку ключей или по одному ключу. Возвращает `,c.jsx(n.code,{children:`$default`}),`, если значение не найдено.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMapByIndex($map, $index, $default: null): Any`}),` — Напрямую извлекает значение из карты по ключу, возвращая `,c.jsx(n.code,{children:`$default`}),`, если ключ отсутствует.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setMapItem($map, $index, $value): Map`}),` — Добавляет или обновляет пару ключ-значение в карте и возвращает обновленный объект.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`обработка-строк`,children:`Обработка строк`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`strToList($value, $separator: '.'): List`}),` — Разбивает исходную строку на список подстрок с использованием указанного разделителя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`strReplace($value, $pattern, $replacement): String`}),` — Рекурсивно заменяет все вхождения подстроки поиска на указанную строку замены.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};