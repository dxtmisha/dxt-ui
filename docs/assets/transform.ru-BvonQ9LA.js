import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/transform - Трансформации`}),`
`,c.jsx(t.h1,{id:`трансформации-элементов-transformations`,children:`Трансформации элементов (Transformations)`}),`
`,c.jsx(t.p,{children:`Библиотека предоставляет миксины для сдвигов по координатам, масштабирования, вращения и трансформаций с поддержкой направления раскладки.`}),`
`,c.jsx(t.h2,{id:`миксины`,children:`Миксины`}),`
`,c.jsx(t.h3,{id:`инициализация-трансформации`,children:`Инициализация трансформации`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initTransform()`}),` — Инициализирует стандартные переменные трансформации (`,c.jsx(t.code,{children:`--sys-transform-translateX`}),`, `,c.jsx(t.code,{children:`--sys-transform-translateY`}),`, `,c.jsx(t.code,{children:`--sys-transform-scale`}),` и `,c.jsx(t.code,{children:`--sys-transform-rotate`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`сдвиг-масштаб-и-вращение`,children:`Сдвиг, масштаб и вращение`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translateX($value)`}),` — Устанавливает переменную горизонтального сдвига `,c.jsx(t.code,{children:`--sys-transform-translateX`}),` и применяет смещение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translateY($value)`}),` — Устанавливает переменную вертикального сдвига `,c.jsx(t.code,{children:`--sys-transform-translateY`}),` и применяет смещение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`scale($value)`}),` — Напрямую устанавливает CSS-свойство `,c.jsx(t.code,{children:`scale`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rotate($value)`}),` — Напрямую устанавливает CSS-свойство `,c.jsx(t.code,{children:`rotate`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformInit()`}),` — Объединяет системные переменные для установки свойства `,c.jsx(t.code,{children:`transform`}),`, учитывая множитель направления для горизонтальных смещений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translateInit()`}),` — Объединяет системные переменные для установки CSS-свойства `,c.jsx(t.code,{children:`translate`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};