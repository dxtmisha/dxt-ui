import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignTypesMakeTsTransformer - Очистка деклараций через AST`}),`
`,c.jsx(r.h1,{id:`класс-designtypesmaketstransformer`,children:`Класс DesignTypesMakeTsTransformer`}),`
`,c.jsxs(r.p,{children:[`Класс `,c.jsx(r.code,{children:`DesignTypesMakeTsTransformer`}),` очищает содержимое `,c.jsx(r.code,{children:`.d.ts`}),` с помощью `,c.jsx(r.strong,{children:`преобразований TypeScript AST`}),`: удаляет относительные импорты и реэкспорты, `,c.jsx(r.code,{children:`private`}),` и `,c.jsx(r.code,{children:`protected`}),` члены классов и пустые строки.`]}),`
`,c.jsx(r.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`cleanContent(content: string): string`}),` — возвращает очищенный текст декларации.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { DesignTypesMakeTsTransformer } from '@dxtmisha/scripts'

const transformer = new DesignTypesMakeTsTransformer()

transformer.cleanContent(\`
import { Tool } from './Tool'
export declare class Item {
  private cache;
  getName(): string;
}
\`)
// остаются только публичные члены Item
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};