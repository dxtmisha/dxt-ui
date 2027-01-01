import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/color/colorInit - Применить цвет`}),`
`,c.jsx(r.h1,{id:`colorinit`,children:c.jsx(r.code,{children:`colorInit`})}),`
`,c.jsxs(r.p,{children:[`Миксин применяет текущий вычисленный системный цвет к свойству `,c.jsx(r.code,{children:`color`}),`.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`$important: Boolean | String`}),` [false] — если `,c.jsx(r.code,{children:`true`}),`, добавляет `,c.jsx(r.code,{children:`!important`}),`; строка используется как имя свойства вместо `,c.jsx(r.code,{children:`$propertyName`}),`.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`$propertyName: String`}),` ['color'] — устанавливаемое CSS-свойство.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.text-update {
  @include styles.colorInit;
}

.text-force {
  @include styles.colorInit(true);
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};