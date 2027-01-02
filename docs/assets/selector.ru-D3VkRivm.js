import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/selector - Селекторы состояний`}),`
`,c.jsx(t.h1,{id:`селекторы-состояний`,children:`Селекторы состояний`}),`
`,c.jsxs(t.p,{children:[`Библиотека `,c.jsx(t.code,{children:`@dxtmisha/styles`}),` предоставляет вспомогательные миксины для управления интерактивными состояниями элементов (наведение, фокус, нажатие, отключенное состояние, режим чтения) с автоматической фильтрацией активных (enabled) элементов. Это предотвращает срабатывание стилей наведения и активации для отключенных, загружающихся или заблокированных элементов.`]}),`
`,c.jsx(t.h2,{id:`миксины`,children:`Миксины`}),`
`,c.jsx(t.h3,{id:`интерактивные-состояния`,children:`Интерактивные состояния`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hover($parent: &)`}),` — Применяет стили наведения `,c.jsx(t.code,{children:`:hover`}),` только для активных элементов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`active($parent: &)`}),` — Применяет стили нажатия `,c.jsx(t.code,{children:`:active`}),` только для активных элементов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`focus($parent: &)`}),` — Применяет стили фокуса `,c.jsx(t.code,{children:`:focus`}),` только для активных элементов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`базовые-селекторы-состояний`,children:`Базовые селекторы состояний`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selector($name, $parent: &)`}),` — Применяет псевдокласс или модификатор состояния (например, для `,c.jsx(t.code,{children:`focus`}),` автоматически задает `,c.jsx(t.code,{children:`:focus`}),`, `,c.jsx(t.code,{children:`:focus-within`}),` и класс `,c.jsx(t.code,{children:`--focus`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`enabled($parent: &)`}),` — Ограничивает область действия стилей только активными элементами (исключает `,c.jsx(t.code,{children:`:disabled`}),`, `,c.jsx(t.code,{children:`--disabled`}),`, `,c.jsx(t.code,{children:`--readonly`}),` и `,c.jsx(t.code,{children:`--loading`}),` с помощью `,c.jsx(t.code,{children:`:not`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`enabledSelector($name, $parent: &)`}),` — Объединяет проверку активности `,c.jsx(t.code,{children:`enabled`}),` и выбор псевдокласса `,c.jsx(t.code,{children:`selector`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disabled($parent: &)`}),` — Задает стили для заблокированного состояния (целится в `,c.jsx(t.code,{children:`:disabled`}),`, а также BEM-классы `,c.jsx(t.code,{children:`--disabled`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly($parent: &)`}),` — Задает стили для режима "только чтение" (целится в BEM-классы `,c.jsx(t.code,{children:`--readonly`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};