import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/MapContextInclude - Разрешение параметров карты`}),`
`,c.jsx(n.h1,{id:`класс-mapcontextinclude`,children:`Класс MapContextInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`MapContextInclude`}),` читает параметры карты со строгим приоритетом: `,c.jsx(n.strong,{children:`явный prop`}),` → `,c.jsxs(n.strong,{children:[`контекст родительской `,c.jsx(n.code,{children:`Map`})]}),` → `,c.jsx(n.strong,{children:`значение по умолчанию`}),`. Он также автоматически снимает маркеры и оверлеи, зарегистрированные из слотов.`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`new MapContextInclude(props, options?)`}),` — `,c.jsx(n.code,{children:`props`}),` — функция, возвращающая свойства; родительский контекст берётся во время `,c.jsx(n.code,{children:`setup`}),`.`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`состояние`,children:`Состояние`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDisabled / isFullscreen / isLocating / isReady / hasContext / hasMarkers(): boolean`}),` — состояние родительской карты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBounds / getCenter / getZoom / getMinZoom / getMaxZoom / getLatitude()`}),` — значения вьюпорта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMapType / getMapView / getProvider / getProviderCountryCode()`}),` — слой и провайдер.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`управление-камерой`,children:`Управление камерой`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCenter(center) / setZoom(zoom) / setMapType(mapType)`}),` — изменяют родительскую карту.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`panTo(center) / flyTo(center, zoom?) / zoomIn(step?) / zoomOut(step?)`}),` — движение камеры.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fitBounds(target, padding?) / fitMarkers(padding?)`}),` — подгоняют область просмотра.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`locateUser(options?, resolvePlace?, moveMap?, zoom?): Promise<MapGeolocationEvent | undefined>`}),` — текущее положение пользователя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toggleFullscreen(): Promise<void>`}),` — переключает полноэкранный режим.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`маркеры-и-оверлеи`,children:`Маркеры и оверлеи`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`registerMarker(id, marker) / unregisterMarker()`}),` — маркер в родительской карте.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`registerOverlay(overlay) / unregisterOverlay()`}),` — оверлей в родительской карте.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MapContextInclude } from '@dxtmisha/constructor'

const context = new MapContextInclude(() => props)

context.zoomIn()
context.fitMarkers()
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};