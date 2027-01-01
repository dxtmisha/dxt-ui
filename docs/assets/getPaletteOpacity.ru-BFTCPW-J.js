import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/color/| functions/getPaletteOpacity - Прозрачность палитры`}),`
`,c.jsx(r.h1,{id:`getpaletteopacity`,children:c.jsx(r.code,{children:`getPaletteOpacity`})}),`
`,c.jsx(r.p,{children:`Функция определяет правильную переменную прозрачности палитры для заданного цвета, обрабатывая как именованные цвета палитры, так и прямые значения цвета.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`$color: Color | String`}),` — входной цвет или ссылка на переменную CSS.`]}),`
`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Прозрачность:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`String`}),` — итоговая ссылка на переменную CSS для прозрачности.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

$o: styles.getPaletteOpacity('--sys-primary'); 
// var(--sys-palette-primary-opacity, 1)

$direct: styles.getPaletteOpacity(#ff0000);
// var(--sys-palette-opacity, 1)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};