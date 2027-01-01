import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/MapContextInclude - Bộ phân giải tham số bản đồ`}),`
`,c.jsx(t.h1,{id:`lớp-mapcontextinclude`,children:`Lớp MapContextInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`MapContextInclude`}),` đọc tham số bản đồ theo thứ tự: `,c.jsx(t.strong,{children:`prop khai báo rõ`}),` → `,c.jsxs(t.strong,{children:[`context của `,c.jsx(t.code,{children:`Map`}),` cha`]}),` → `,c.jsx(t.strong,{children:`giá trị mặc định`}),`. Lớp cũng tự động gỡ marker và overlay đăng ký qua slot.`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`new MapContextInclude(props, options?)`}),` — `,c.jsx(t.code,{children:`props`}),` là hàm trả về thuộc tính; context cha được lấy trong `,c.jsx(t.code,{children:`setup`}),`.`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`trạng-thái`,children:`Trạng thái`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDisabled / isFullscreen / isLocating / isReady / hasContext / hasMarkers(): boolean`}),` — trạng thái của bản đồ cha.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBounds / getCenter / getZoom / getMinZoom / getMaxZoom / getLatitude()`}),` — giá trị vùng nhìn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMapType / getMapView / getProvider / getProviderCountryCode()`}),` — lớp bản đồ và nhà cung cấp.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`điều-khiển-camera`,children:`Điều khiển camera`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCenter(center) / setZoom(zoom) / setMapType(mapType)`}),` — thay đổi bản đồ cha.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`panTo(center) / flyTo(center, zoom?) / zoomIn(step?) / zoomOut(step?)`}),` — di chuyển camera.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fitBounds(target, padding?) / fitMarkers(padding?)`}),` — căn vùng nhìn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`locateUser(options?, resolvePlace?, moveMap?, zoom?): Promise<MapGeolocationEvent | undefined>`}),` — vị trí hiện tại của người dùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toggleFullscreen(): Promise<void>`}),` — bật tắt toàn màn hình.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`marker-và-overlay`,children:`Marker và overlay`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`registerMarker(id, marker) / unregisterMarker()`}),` — marker trên bản đồ cha.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`registerOverlay(overlay) / unregisterOverlay()`}),` — overlay trên bản đồ cha.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MapContextInclude } from '@dxtmisha/constructor'

const context = new MapContextInclude(() => props)

context.zoomIn()
context.fitMarkers()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};