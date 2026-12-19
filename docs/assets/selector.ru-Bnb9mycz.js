import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/styles/selector - Селекторы состояний`}),`
`,c.jsx(n.h1,{id:`селекторы-состояний`,children:`Селекторы состояний`}),`
`,c.jsxs(n.p,{children:[`Библиотека `,c.jsx(n.code,{children:`@dxtmisha/styles`}),` предоставляет вспомогательные миксины для управления интерактивными состояниями элементов (наведение, фокус, нажатие, отключенное состояние, режим чтения) с автоматической фильтрацией активных (enabled) элементов. Это предотвращает срабатывание стилей наведения и активации для отключенных, загружающихся или заблокированных элементов.`]}),`
`,c.jsx(n.h2,{id:`миксины`,children:`Миксины`}),`
`,c.jsx(n.h3,{id:`интерактивные-состояния`,children:`Интерактивные состояния`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hover($parent: &)`}),` — Применяет стили наведения `,c.jsx(n.code,{children:`:hover`}),` только для активных элементов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`active($parent: &)`}),` — Применяет стили нажатия `,c.jsx(n.code,{children:`:active`}),` только для активных элементов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`focus($parent: &)`}),` — Применяет стили фокуса `,c.jsx(n.code,{children:`:focus`}),` только для активных элементов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`базовые-селекторы-состояний`,children:`Базовые селекторы состояний`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selector($name, $parent: &)`}),` — Применяет псевдокласс или модификатор состояния (например, для `,c.jsx(n.code,{children:`focus`}),` автоматически задает `,c.jsx(n.code,{children:`:focus`}),`, `,c.jsx(n.code,{children:`:focus-within`}),` и класс `,c.jsx(n.code,{children:`--focus`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`enabled($parent: &)`}),` — Ограничивает область действия стилей только активными элементами (исключает `,c.jsx(n.code,{children:`:disabled`}),`, `,c.jsx(n.code,{children:`--disabled`}),`, `,c.jsx(n.code,{children:`--readonly`}),` и `,c.jsx(n.code,{children:`--loading`}),` с помощью `,c.jsx(n.code,{children:`:not`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`enabledSelector($name, $parent: &)`}),` — Объединяет проверку активности `,c.jsx(n.code,{children:`enabled`}),` и выбор псевдокласса `,c.jsx(n.code,{children:`selector`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disabled($parent: &)`}),` — Задает стили для заблокированного состояния (целится в `,c.jsx(n.code,{children:`:disabled`}),`, а также BEM-классы `,c.jsx(n.code,{children:`--disabled`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly($parent: &)`}),` — Задает стили для режима "только чтение" (целится в BEM-классы `,c.jsx(n.code,{children:`--readonly`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};