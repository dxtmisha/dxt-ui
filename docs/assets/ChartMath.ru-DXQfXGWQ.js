import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ChartMath - Математические помощники графиков`}),`
`,c.jsx(n.h1,{id:`класс-chartmath`,children:`Класс ChartMath`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`ChartMath`}),` содержит `,c.jsx(n.strong,{children:`чистые статические помощники`}),` для расчётов графиков: нормализацию, границы, округление и правила видимости.`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`проверки`,children:`Проверки`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDataPointNull(point) / isNullValue(value)`}),` — является ли точка или значение разрывом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSeriesList(data)`}),` — является ли ввод списком серий.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isIndexVisible(index, length, visibilityMode) / isShowGridLine(item, forceShow?)`}),` — правила видимости.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`границы-и-нормализация`,children:`Границы и нормализация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMinValueByList / getMaxValueByList(axis, data)`}),` — границы списка точек.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMinValueBySeries / getMaxValueBySeries(axis, seriesList)`}),` — границы по всем сериям.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSumMaxValueBySeries(keyAxis, valueAxis, seriesList)`}),` — максимальная накопленная сумма.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMinMax(value) / normalizeSeriesList(data, fallbackType?)`}),` — канонический вид значений и серий.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getGridLinesX / getGridLinesY(list, forceShow?)`}),` — пользовательские линии сетки с корректной координатой.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`округление-и-геометрия`,children:`Округление и геометрия`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`roundByStep(value, step?) / getRoundStep(value, roundDown?) / getRoundValue(range, segments)`}),` — округление до «ровных» шагов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFractionDigits(step) / getPaddingFactor(padding) / sanitizeResolution(resolution?, fallback?)`}),` — значения для форматирования и размеров.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getControlPoints(point, pointPrevious)`}),` — контрольные точки кривой Безье.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUniqueKey(baseKey, usedKeys)`}),` — уникальный ключ VNode.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ChartMath } from '@dxtmisha/constructor'

ChartMath.roundByStep(12.34) // 12.3
ChartMath.getMinMax([4, 9])
ChartMath.isNullValue(null) // true
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};