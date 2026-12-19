import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Composables/useGeoUnitRef - Форматирование единиц измерения`}),`
`,c.jsx(n.h1,{id:`usegeounitref`,children:c.jsx(n.code,{children:`useGeoUnitRef`})}),`
`,c.jsxs(n.p,{children:[`Composable, возвращающий экземпляр класса `,c.jsx(n.code,{children:`GeoUnitRef`}),` для реактивного форматирования и автоматической региональной конвертации единиц измерения (длина, площадь, вес, объем, температура, скорость).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string>`}),` — Код локали, страны или языка (поддерживает реактивную ссылку `,c.jsx(n.code,{children:`Ref`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Возвращает (`,c.jsx(n.code,{children:`GeoUnitRef`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Объект класса `,c.jsx(n.code,{children:`GeoUnitRef`}),`, предоставляющий методы для реактивного форматирования единиц измерения.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useGeoUnitRef } from '@dxtmisha/functional'

const unit = useGeoUnitRef()

// Реактивное форматирование расстояния и веса с учетом региона
const distance = unit.kilometer(10)
const weight = unit.gram(500)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};