import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useGeoUnitRef - Форматирование единиц измерения`}),`
`,c.jsx(t.h1,{id:`usegeounitref`,children:c.jsx(t.code,{children:`useGeoUnitRef`})}),`
`,c.jsxs(t.p,{children:[`Composable, возвращающий экземпляр класса `,c.jsx(t.code,{children:`GeoUnitRef`}),` для реактивного форматирования и автоматической региональной конвертации единиц измерения (длина, площадь, вес, объем, температура, скорость).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: RefOrNormal<string>`}),` — Код локали, страны или языка (поддерживает реактивную ссылку `,c.jsx(t.code,{children:`Ref`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Возвращает (`,c.jsx(t.code,{children:`GeoUnitRef`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Объект класса `,c.jsx(t.code,{children:`GeoUnitRef`}),`, предоставляющий методы для реактивного форматирования единиц измерения.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useGeoUnitRef } from '@dxtmisha/functional'

const unit = useGeoUnitRef()

// Реактивное форматирование расстояния и веса с учетом региона
const distance = unit.kilometer(10)
const weight = unit.gram(500)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};