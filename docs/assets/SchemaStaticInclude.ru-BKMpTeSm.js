import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/SchemaStaticInclude - Построители микроразметки schema.org`}),`
`,c.jsx(t.h1,{id:`класс-schemastaticinclude`,children:`Класс SchemaStaticInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`SchemaStaticInclude`}),` формирует `,c.jsx(t.strong,{children:`статическую микроразметку schema.org`}),`: атрибуты и скрытые теги. Не хранит состояния и безопасен для SSR.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`атрибуты`,children:`Атрибуты`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`scope(type: SchemaType): SchemaList`}),` — открывает элемент указанного типа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`property(name: string): SchemaList`}),` — помечает элемент как свойство.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item(name: string, type: SchemaType): SchemaList`}),` — свойство с вложенным элементом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`meta(name, value?) / link(name, href?): SchemaList`}),` — атрибуты тегов `,c.jsx(t.code,{children:`meta`}),` и `,c.jsx(t.code,{children:`link`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`рендеринг`,children:`Рендеринг`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`renderMeta(name, value?) / renderLink(name, href?): VNode[]`}),` — рендерят тег только при наличии значения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url(term: string): string`}),` — полный адрес термина schema.org.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { SchemaStaticInclude } from '@dxtmisha/constructor'

SchemaStaticInclude.scope('Brand') // { itemscope: '', itemtype: 'https://schema.org/Brand' }
SchemaStaticInclude.property('name') // { itemprop: 'name' }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};