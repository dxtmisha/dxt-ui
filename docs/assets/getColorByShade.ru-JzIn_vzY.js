import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/color/| functions/getColorByShade - Цвет по оттенку`}),`
`,c.jsx(t.h1,{id:`getcolorbyshade`,children:c.jsx(t.code,{children:`getColorByShade`})}),`
`,c.jsxs(t.p,{children:[`Функция ищет конкретный уровень насыщенности (оттенок) в списке оттенков активного дизайна из файла `,c.jsx(t.code,{children:`variables.scss`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$color: String`}),` — значение цвета или строка переменной для поиска.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Возвращает:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`String | null`}),` — полное имя переменной оттенка (например,, `,c.jsx(t.code,{children:`--d1-palette-500`}),`) или null,, если совпадение не найдено.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

$shade: styles.getColorByShade('var(--d1-500)'); // '--d1-palette-500'
$none: styles.getColorByShade('red'); // null
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};