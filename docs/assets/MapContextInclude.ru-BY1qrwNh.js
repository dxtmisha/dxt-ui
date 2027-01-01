import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/MapContextInclude - Разрешение параметров карты`}),`
`,c.jsx(t.h1,{id:`класс-mapcontextinclude`,children:`Класс MapContextInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`MapContextInclude`}),` читает параметры карты со строгим приоритетом: `,c.jsx(t.strong,{children:`явный prop`}),` → `,c.jsxs(t.strong,{children:[`контекст родительской `,c.jsx(t.code,{children:`Map`})]}),` → `,c.jsx(t.strong,{children:`значение по умолчанию`}),`. Он также автоматически снимает маркеры и оверлеи, зарегистрированные из слотов.`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`new MapContextInclude(props, options?)`}),` — `,c.jsx(t.code,{children:`props`}),` — функция, возвращающая свойства; родительский контекст берётся во время `,c.jsx(t.code,{children:`setup`}),`.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`состояние`,children:`Состояние`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDisabled / isFullscreen / isLocating / isReady / hasContext / hasMarkers(): boolean`}),` — состояние родительской карты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBounds / getCenter / getZoom / getMinZoom / getMaxZoom / getLatitude()`}),` — значения вьюпорта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMapType / getMapView / getProvider / getProviderCountryCode()`}),` — слой и провайдер.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`управление-камерой`,children:`Управление камерой`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCenter(center) / setZoom(zoom) / setMapType(mapType)`}),` — изменяют родительскую карту.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`panTo(center) / flyTo(center, zoom?) / zoomIn(step?) / zoomOut(step?)`}),` — движение камеры.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fitBounds(target, padding?) / fitMarkers(padding?)`}),` — подгоняют область просмотра.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`locateUser(options?, resolvePlace?, moveMap?, zoom?): Promise<MapGeolocationEvent | undefined>`}),` — текущее положение пользователя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toggleFullscreen(): Promise<void>`}),` — переключает полноэкранный режим.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`маркеры-и-оверлеи`,children:`Маркеры и оверлеи`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`registerMarker(id, marker) / unregisterMarker()`}),` — маркер в родительской карте.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`registerOverlay(overlay) / unregisterOverlay()`}),` — оверлей в родительской карте.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MapContextInclude } from '@dxtmisha/constructor'

const context = new MapContextInclude(() => props)

context.zoomIn()
context.fitMarkers()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};