import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/color/| functions/getPalette - Переменная палитры`}),`
`,c.jsx(t.h1,{id:`getpalette`,children:c.jsx(t.code,{children:`getPalette`})}),`
`,c.jsx(t.p,{children:`Функция определяет правильную переменную палитры для заданного цвета, обрабатывая как именованные цвета палитры, так и прямые значения цвета.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$color: Color | String`}),` — входной цвет или ссылка на переменную CSS.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Возвращает:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`String`}),` — итоговая ссылка на переменную CSS или исходное значение цвета.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

$p: styles.getPalette('--sys-primary'); 
// var(--sys-palette-primary, 255, 255, 255) (концептуально)

$direct: styles.getPalette(#ff0000);
// var(--sys-palette, 255, 0, 0)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};