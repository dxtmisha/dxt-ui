import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/color/| functions/toCustomVarOpacity - Формат прозрачности`}),`
`,c.jsx(t.h1,{id:`tocustomvaropacity`,children:c.jsx(t.code,{children:`toCustomVarOpacity`})}),`
`,c.jsxs(t.p,{children:[`Функция модифицирует строку ссылки на переменную CSS (например, `,c.jsx(t.code,{children:`var(--name)`}),`) таким образом, чтобы она указывала на соответствующую ей переменную прозрачности (`,c.jsx(t.code,{children:`var(--name-opacity)`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$color: String`}),` — строка переменной CSS для модификации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$defaultValue: Number | null`}),` [null] — необязательное резервное значение прозрачности.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Возвращает:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`String`}),` — модифицированная строка переменной.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

$opacity: styles.toCustomVarOpacity(var(--sys-color)); 
// var(--sys-color-opacity)

$with-fallback: styles.toCustomVarOpacity(var(--sys-color), 0.5); 
// var(--sys-color-opacity, 0.5)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};