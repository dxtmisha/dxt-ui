import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/MapContextInclude - Bộ phân giải tham số bản đồ`}),`
`,c.jsx(n.h1,{id:`lớp-mapcontextinclude`,children:`Lớp MapContextInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`MapContextInclude`}),` đọc tham số bản đồ theo thứ tự: `,c.jsx(n.strong,{children:`prop khai báo rõ`}),` → `,c.jsxs(n.strong,{children:[`context của `,c.jsx(n.code,{children:`Map`}),` cha`]}),` → `,c.jsx(n.strong,{children:`giá trị mặc định`}),`. Lớp cũng tự động gỡ marker và overlay đăng ký qua slot.`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`new MapContextInclude(props, options?)`}),` — `,c.jsx(n.code,{children:`props`}),` là hàm trả về thuộc tính; context cha được lấy trong `,c.jsx(n.code,{children:`setup`}),`.`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`trạng-thái`,children:`Trạng thái`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDisabled / isFullscreen / isLocating / isReady / hasContext / hasMarkers(): boolean`}),` — trạng thái của bản đồ cha.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBounds / getCenter / getZoom / getMinZoom / getMaxZoom / getLatitude()`}),` — giá trị vùng nhìn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMapType / getMapView / getProvider / getProviderCountryCode()`}),` — lớp bản đồ và nhà cung cấp.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`điều-khiển-camera`,children:`Điều khiển camera`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCenter(center) / setZoom(zoom) / setMapType(mapType)`}),` — thay đổi bản đồ cha.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`panTo(center) / flyTo(center, zoom?) / zoomIn(step?) / zoomOut(step?)`}),` — di chuyển camera.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fitBounds(target, padding?) / fitMarkers(padding?)`}),` — căn vùng nhìn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`locateUser(options?, resolvePlace?, moveMap?, zoom?): Promise<MapGeolocationEvent | undefined>`}),` — vị trí hiện tại của người dùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toggleFullscreen(): Promise<void>`}),` — bật tắt toàn màn hình.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`marker-và-overlay`,children:`Marker và overlay`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`registerMarker(id, marker) / unregisterMarker()`}),` — marker trên bản đồ cha.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`registerOverlay(overlay) / unregisterOverlay()`}),` — overlay trên bản đồ cha.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MapContextInclude } from '@dxtmisha/constructor'

const context = new MapContextInclude(() => props)

context.zoomIn()
context.fitMarkers()
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};