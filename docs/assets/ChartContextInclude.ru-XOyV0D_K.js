import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ChartContextInclude - Разрешение параметров графика`}),`
`,c.jsx(n.h1,{id:`класс-chartcontextinclude`,children:`Класс ChartContextInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`ChartContextInclude`}),` читает параметры графика со строгим приоритетом: `,c.jsx(n.strong,{children:`явный prop`}),` (не `,c.jsx(n.code,{children:`undefined`}),`) → `,c.jsxs(n.strong,{children:[`контекст родительского `,c.jsx(n.code,{children:`Chart`})]}),` → `,c.jsxs(n.strong,{children:[`локальный `,c.jsx(n.code,{children:`ChartScale`})]}),`. Поэтому части графика работают и внутри него, и отдельно.`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`new ChartContextInclude(props, options?)`}),` — родительский контекст берётся синхронно через `,c.jsx(n.code,{children:`inject`}),`, поэтому создавайте объект во время `,c.jsx(n.code,{children:`setup`}),`.`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`состояние`,children:`Состояние`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isBaseline / isCompact / isDisabled / isShowTooltip / isStacked(): boolean`}),` — итоговые флаги.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasContext(): boolean`}),` — есть ли родительский график.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`геометрия-и-масштаб`,children:`Геометрия и масштаб`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDirection / getWidth / getHeight / getViewBox / getResolution()`}),` — направление оси и размеры холста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPaddingX / getPaddingY / getPaddingTop / getPaddingSizeX / getPaddingSizeY()`}),` — отступы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMinX / getMaxX / getMinY / getMaxY / getMinByAxis / getMaxByAxis()`}),` — границы значений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTickListX / getTickListY / getTickRounding / getGridLines / getGridLineStyle / getGridVisibility()`}),` — деления и линии сетки.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`серии-и-точки`,children:`Серии и точки`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSeriesList / getSeriesByName(name) / getSeriesByType(type)`}),` — серии с координатами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSeriesPosition(name) / getSeriesPositionByType(type, name) / getPeerPointsAtAxis(point, type?)`}),` — позиция серии и соседние точки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toCoordinateItem(item) / toCoordinates(list, seriesType?)`}),` — преобразуют сырые данные в координаты с прореживанием при `,c.jsx(n.code,{children:`maxPoints >= 2`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMaxPoints(): number | undefined`}),` — лимит точек.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`registerSeries(registration) / unregisterSeries()`}),` — регистрируют серию из слота в родителе; при уничтожении scope она снимается автоматически.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`фокус-подписи-и-подсказка`,children:`Фокус, подписи и подсказка`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFocus / getFocusIndex(name) / getTooltipPosition / getTooltipItems / getLegendItems()`}),` — состояние взаимодействия родителя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPointVisibility / getLabelVisibility / getDenseThreshold()`}),` — настройки видимости.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activateFocusByElement() / requestOverlapUpdate()`}),` — просят родителя обновить фокус и пересечения подписей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getPaletteClasses(design: string, palette?: string): ConstrClassObject`}),` — классы палитры элемента графика.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ChartContextInclude } from '@dxtmisha/constructor'

const context = new ChartContextInclude(() => props)

const points = context.toCoordinates(props.data ?? [])
const viewBox = context.getViewBox()
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};