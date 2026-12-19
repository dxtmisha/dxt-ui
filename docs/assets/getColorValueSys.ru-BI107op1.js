import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/styles/color/| functions/getColorValueSys - Системный цвет`}),`
`,c.jsx(n.h1,{id:`getcolorvaluesys`,children:c.jsx(n.code,{children:`getColorValueSys`})}),`
`,c.jsxs(n.p,{children:[`Функция возвращает отформатированное значение CSS `,c.jsx(n.code,{children:`rgba()`}),` специально для текущего цвета, фона, обводки или свойств заливки дизайн-системы.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$prop: String`}),` — имя системного свойства (например,, 'color', 'background', 'border').`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$defaultValue: Color | String`}),` [null] — необязательное резервное значение цвета.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Возвращает:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`String`}),` — отформатированная строка CSS `,c.jsx(n.code,{children:`rgba()`}),`, ссылающаяся на `,c.jsx(n.code,{children:`--sys-[prop]`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

$color: styles.getColorValueSys('color'); 
// rgba(var(--sys-color), var(--sys-color-opacity, var(--sys-color-opacity-custom, 1)))

$border: styles.getColorValueSys('border', #cccccc);
// rgba(var(--sys-border, 204, 204, 204), var(--sys-border-opacity, var(--sys-border-opacity-custom, 1)))
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};