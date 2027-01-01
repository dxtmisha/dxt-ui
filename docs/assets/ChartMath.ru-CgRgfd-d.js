import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ChartMath - Математические помощники графиков`}),`
`,c.jsx(t.h1,{id:`класс-chartmath`,children:`Класс ChartMath`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`ChartMath`}),` содержит `,c.jsx(t.strong,{children:`чистые статические помощники`}),` для расчётов графиков: нормализацию, границы, округление и правила видимости.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`проверки`,children:`Проверки`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDataPointNull(point) / isNullValue(value)`}),` — является ли точка или значение разрывом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSeriesList(data)`}),` — является ли ввод списком серий.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isIndexVisible(index, length, visibilityMode) / isShowGridLine(item, forceShow?)`}),` — правила видимости.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`границы-и-нормализация`,children:`Границы и нормализация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMinValueByList / getMaxValueByList(axis, data)`}),` — границы списка точек.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMinValueBySeries / getMaxValueBySeries(axis, seriesList)`}),` — границы по всем сериям.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSumMaxValueBySeries(keyAxis, valueAxis, seriesList)`}),` — максимальная накопленная сумма.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMinMax(value) / normalizeSeriesList(data, fallbackType?)`}),` — канонический вид значений и серий.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getGridLinesX / getGridLinesY(list, forceShow?)`}),` — пользовательские линии сетки с корректной координатой.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`округление-и-геометрия`,children:`Округление и геометрия`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`roundByStep(value, step?) / getRoundStep(value, roundDown?) / getRoundValue(range, segments)`}),` — округление до «ровных» шагов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFractionDigits(step) / getPaddingFactor(padding) / sanitizeResolution(resolution?, fallback?)`}),` — значения для форматирования и размеров.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getControlPoints(point, pointPrevious)`}),` — контрольные точки кривой Безье.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUniqueKey(baseKey, usedKeys)`}),` — уникальный ключ VNode.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ChartMath } from '@dxtmisha/constructor'

ChartMath.roundByStep(12.34) // 12.3
ChartMath.getMinMax([4, 9])
ChartMath.isNullValue(null) // true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};