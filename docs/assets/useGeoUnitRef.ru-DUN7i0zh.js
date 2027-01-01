import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useGeoUnitRef - Форматирование единиц измерения`}),`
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};