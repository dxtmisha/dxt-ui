import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/color/borderByFilter - Граница через фильтр`}),`
`,c.jsx(t.h1,{id:`borderbyfilter`,children:c.jsx(t.code,{children:`borderByFilter`})}),`
`,c.jsxs(t.p,{children:[`Миксин рисует контур по видимой форме элемента четырьмя фильтрами `,c.jsx(t.code,{children:`drop-shadow`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$color: Color | String`}),` — цвет контура.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$width: Length`}),` [1px] — объявлен в сигнатуре, но не используется: смещение всегда 1px.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.icon-outlined {
  @include styles.borderByFilter(#ffffff);
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};