import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ChartContextInclude - Разрешение параметров графика`}),`
`,c.jsx(t.h1,{id:`класс-chartcontextinclude`,children:`Класс ChartContextInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`ChartContextInclude`}),` читает параметры графика со строгим приоритетом: `,c.jsx(t.strong,{children:`явный prop`}),` (не `,c.jsx(t.code,{children:`undefined`}),`) → `,c.jsxs(t.strong,{children:[`контекст родительского `,c.jsx(t.code,{children:`Chart`})]}),` → `,c.jsxs(t.strong,{children:[`локальный `,c.jsx(t.code,{children:`ChartScale`})]}),`. Поэтому части графика работают и внутри него, и отдельно.`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`new ChartContextInclude(props, options?)`}),` — родительский контекст берётся синхронно через `,c.jsx(t.code,{children:`inject`}),`, поэтому создавайте объект во время `,c.jsx(t.code,{children:`setup`}),`.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`состояние`,children:`Состояние`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isBaseline / isCompact / isDisabled / isShowTooltip / isStacked(): boolean`}),` — итоговые флаги.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasContext(): boolean`}),` — есть ли родительский график.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`геометрия-и-масштаб`,children:`Геометрия и масштаб`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDirection / getWidth / getHeight / getViewBox / getResolution()`}),` — направление оси и размеры холста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPaddingX / getPaddingY / getPaddingTop / getPaddingSizeX / getPaddingSizeY()`}),` — отступы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMinX / getMaxX / getMinY / getMaxY / getMinByAxis / getMaxByAxis()`}),` — границы значений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTickListX / getTickListY / getTickRounding / getGridLines / getGridLineStyle / getGridVisibility()`}),` — деления и линии сетки.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`серии-и-точки`,children:`Серии и точки`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSeriesList / getSeriesByName(name) / getSeriesByType(type)`}),` — серии с координатами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSeriesPosition(name) / getSeriesPositionByType(type, name) / getPeerPointsAtAxis(point, type?)`}),` — позиция серии и соседние точки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toCoordinateItem(item) / toCoordinates(list, seriesType?)`}),` — преобразуют сырые данные в координаты с прореживанием при `,c.jsx(t.code,{children:`maxPoints >= 2`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMaxPoints(): number | undefined`}),` — лимит точек.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`registerSeries(registration) / unregisterSeries()`}),` — регистрируют серию из слота в родителе; при уничтожении scope она снимается автоматически.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`фокус-подписи-и-подсказка`,children:`Фокус, подписи и подсказка`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFocus / getFocusIndex(name) / getTooltipPosition / getTooltipItems / getLegendItems()`}),` — состояние взаимодействия родителя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPointVisibility / getLabelVisibility / getDenseThreshold()`}),` — настройки видимости.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activateFocusByElement() / requestOverlapUpdate()`}),` — просят родителя обновить фокус и пересечения подписей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getPaletteClasses(design: string, palette?: string): ConstrClassObject`}),` — классы палитры элемента графика.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ChartContextInclude } from '@dxtmisha/constructor'

const context = new ChartContextInclude(() => props)

const points = context.toCoordinates(props.data ?? [])
const viewBox = context.getViewBox()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};