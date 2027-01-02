import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/MapContextInclude - Map parameter resolver`}),`
`,c.jsx(t.h1,{id:`mapcontextinclude-class`,children:`MapContextInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`MapContextInclude`}),` class reads map parameters with a strict precedence: `,c.jsx(t.strong,{children:`explicit prop`}),` → `,c.jsxs(t.strong,{children:[`context of the parent `,c.jsx(t.code,{children:`Map`})]}),` → `,c.jsx(t.strong,{children:`default`}),`. It also removes slot-registered markers and overlays automatically.`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`new MapContextInclude(props, options?)`}),` — `,c.jsx(t.code,{children:`props`}),` is a function returning the properties; the parent context is captured during `,c.jsx(t.code,{children:`setup`}),`.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`state`,children:`State`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDisabled / isFullscreen / isLocating / isReady / hasContext / hasMarkers(): boolean`}),` — state of the parent map.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBounds / getCenter / getZoom / getMinZoom / getMaxZoom / getLatitude()`}),` — viewport values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMapType / getMapView / getProvider / getProviderCountryCode()`}),` — layer and provider.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`camera-control`,children:`Camera control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCenter(center) / setZoom(zoom) / setMapType(mapType)`}),` — change the parent map.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`panTo(center) / flyTo(center, zoom?) / zoomIn(step?) / zoomOut(step?)`}),` — camera movement.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fitBounds(target, padding?) / fitMarkers(padding?)`}),` — fit the viewport.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`locateUser(options?, resolvePlace?, moveMap?, zoom?): Promise<MapGeolocationEvent | undefined>`}),` — current user position.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toggleFullscreen(): Promise<void>`}),` — toggles fullscreen.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`markers-and-overlays`,children:`Markers and overlays`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`registerMarker(id, marker) / unregisterMarker()`}),` — marker in the parent map.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`registerOverlay(overlay) / unregisterOverlay()`}),` — overlay in the parent map.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MapContextInclude } from '@dxtmisha/constructor'

const context = new MapContextInclude(() => props)

context.zoomIn()
context.fitMarkers()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};