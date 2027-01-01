import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/MapContextInclude - Map parameter resolver`}),`
`,c.jsx(n.h1,{id:`mapcontextinclude-class`,children:`MapContextInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`MapContextInclude`}),` class reads map parameters with a strict precedence: `,c.jsx(n.strong,{children:`explicit prop`}),` → `,c.jsxs(n.strong,{children:[`context of the parent `,c.jsx(n.code,{children:`Map`})]}),` → `,c.jsx(n.strong,{children:`default`}),`. It also removes slot-registered markers and overlays automatically.`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`new MapContextInclude(props, options?)`}),` — `,c.jsx(n.code,{children:`props`}),` is a function returning the properties; the parent context is captured during `,c.jsx(n.code,{children:`setup`}),`.`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`state`,children:`State`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDisabled / isFullscreen / isLocating / isReady / hasContext / hasMarkers(): boolean`}),` — state of the parent map.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBounds / getCenter / getZoom / getMinZoom / getMaxZoom / getLatitude()`}),` — viewport values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMapType / getMapView / getProvider / getProviderCountryCode()`}),` — layer and provider.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`camera-control`,children:`Camera control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCenter(center) / setZoom(zoom) / setMapType(mapType)`}),` — change the parent map.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`panTo(center) / flyTo(center, zoom?) / zoomIn(step?) / zoomOut(step?)`}),` — camera movement.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fitBounds(target, padding?) / fitMarkers(padding?)`}),` — fit the viewport.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`locateUser(options?, resolvePlace?, moveMap?, zoom?): Promise<MapGeolocationEvent | undefined>`}),` — current user position.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toggleFullscreen(): Promise<void>`}),` — toggles fullscreen.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`markers-and-overlays`,children:`Markers and overlays`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`registerMarker(id, marker) / unregisterMarker()`}),` — marker in the parent map.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`registerOverlay(overlay) / unregisterOverlay()`}),` — overlay in the parent map.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MapContextInclude } from '@dxtmisha/constructor'

const context = new MapContextInclude(() => props)

context.zoomIn()
context.fitMarkers()
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};