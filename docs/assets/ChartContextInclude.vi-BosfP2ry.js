import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ChartContextInclude - Bộ phân giải tham số biểu đồ`}),`
`,c.jsx(t.h1,{id:`lớp-chartcontextinclude`,children:`Lớp ChartContextInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`ChartContextInclude`}),` đọc tham số biểu đồ theo thứ tự ưu tiên chặt chẽ: `,c.jsx(t.strong,{children:`prop khai báo rõ`}),` (khác `,c.jsx(t.code,{children:`undefined`}),`) → `,c.jsxs(t.strong,{children:[`context của `,c.jsx(t.code,{children:`Chart`}),` cha`]}),` → `,c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ChartScale`}),` cục bộ`]}),`. Nhờ vậy các thành phần biểu đồ hoạt động cả khi nằm trong biểu đồ lẫn khi đứng riêng.`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`new ChartContextInclude(props, options?)`}),` — context cha được lấy đồng bộ qua `,c.jsx(t.code,{children:`inject`}),`, nên hãy tạo đối tượng trong `,c.jsx(t.code,{children:`setup`}),`.`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`trạng-thái`,children:`Trạng thái`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isBaseline / isCompact / isDisabled / isShowTooltip / isStacked(): boolean`}),` — các cờ sau khi phân giải.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasContext(): boolean`}),` — có biểu đồ cha hay không.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`hình-học-và-tỷ-lệ`,children:`Hình học và tỷ lệ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDirection / getWidth / getHeight / getViewBox / getResolution()`}),` — hướng trục và kích thước vùng vẽ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPaddingX / getPaddingY / getPaddingTop / getPaddingSizeX / getPaddingSizeY()`}),` — khoảng đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMinX / getMaxX / getMinY / getMaxY / getMinByAxis / getMaxByAxis()`}),` — giới hạn giá trị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTickListX / getTickListY / getTickRounding / getGridLines / getGridLineStyle / getGridVisibility()`}),` — vạch chia và đường lưới.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`chuỗi-dữ-liệu-và-điểm`,children:`Chuỗi dữ liệu và điểm`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSeriesList / getSeriesByName(name) / getSeriesByType(type)`}),` — các chuỗi kèm tọa độ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSeriesPosition(name) / getSeriesPositionByType(type, name) / getPeerPointsAtAxis(point, type?)`}),` — vị trí của chuỗi và các điểm cùng trục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toCoordinateItem(item) / toCoordinates(list, seriesType?)`}),` — chuyển dữ liệu thô thành tọa độ, giảm mẫu khi `,c.jsx(t.code,{children:`maxPoints >= 2`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMaxPoints(): number | undefined`}),` — giới hạn số điểm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`registerSeries(registration) / unregisterSeries()`}),` — đăng ký chuỗi khai báo qua slot vào biểu đồ cha; tự gỡ khi scope bị hủy.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`focus-nhãn-và-tooltip`,children:`Focus, nhãn và tooltip`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFocus / getFocusIndex(name) / getTooltipPosition / getTooltipItems / getLegendItems()`}),` — trạng thái tương tác của biểu đồ cha.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPointVisibility / getLabelVisibility / getDenseThreshold()`}),` — thiết lập hiển thị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activateFocusByElement() / requestOverlapUpdate()`}),` — yêu cầu biểu đồ cha cập nhật focus và chồng lấn nhãn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getPaletteClasses(design: string, palette?: string): ConstrClassObject`}),` — class bảng màu của phần tử biểu đồ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ChartContextInclude } from '@dxtmisha/constructor'

const context = new ChartContextInclude(() => props)

const points = context.toCoordinates(props.data ?? [])
const viewBox = context.getViewBox()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};