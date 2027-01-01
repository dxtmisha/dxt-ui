import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ChartContextInclude - Bộ phân giải tham số biểu đồ`}),`
`,c.jsx(n.h1,{id:`lớp-chartcontextinclude`,children:`Lớp ChartContextInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`ChartContextInclude`}),` đọc tham số biểu đồ theo thứ tự ưu tiên chặt chẽ: `,c.jsx(n.strong,{children:`prop khai báo rõ`}),` (khác `,c.jsx(n.code,{children:`undefined`}),`) → `,c.jsxs(n.strong,{children:[`context của `,c.jsx(n.code,{children:`Chart`}),` cha`]}),` → `,c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ChartScale`}),` cục bộ`]}),`. Nhờ vậy các thành phần biểu đồ hoạt động cả khi nằm trong biểu đồ lẫn khi đứng riêng.`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`new ChartContextInclude(props, options?)`}),` — context cha được lấy đồng bộ qua `,c.jsx(n.code,{children:`inject`}),`, nên hãy tạo đối tượng trong `,c.jsx(n.code,{children:`setup`}),`.`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`trạng-thái`,children:`Trạng thái`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isBaseline / isCompact / isDisabled / isShowTooltip / isStacked(): boolean`}),` — các cờ sau khi phân giải.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasContext(): boolean`}),` — có biểu đồ cha hay không.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`hình-học-và-tỷ-lệ`,children:`Hình học và tỷ lệ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDirection / getWidth / getHeight / getViewBox / getResolution()`}),` — hướng trục và kích thước vùng vẽ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPaddingX / getPaddingY / getPaddingTop / getPaddingSizeX / getPaddingSizeY()`}),` — khoảng đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMinX / getMaxX / getMinY / getMaxY / getMinByAxis / getMaxByAxis()`}),` — giới hạn giá trị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTickListX / getTickListY / getTickRounding / getGridLines / getGridLineStyle / getGridVisibility()`}),` — vạch chia và đường lưới.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`chuỗi-dữ-liệu-và-điểm`,children:`Chuỗi dữ liệu và điểm`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSeriesList / getSeriesByName(name) / getSeriesByType(type)`}),` — các chuỗi kèm tọa độ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSeriesPosition(name) / getSeriesPositionByType(type, name) / getPeerPointsAtAxis(point, type?)`}),` — vị trí của chuỗi và các điểm cùng trục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toCoordinateItem(item) / toCoordinates(list, seriesType?)`}),` — chuyển dữ liệu thô thành tọa độ, giảm mẫu khi `,c.jsx(n.code,{children:`maxPoints >= 2`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMaxPoints(): number | undefined`}),` — giới hạn số điểm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`registerSeries(registration) / unregisterSeries()`}),` — đăng ký chuỗi khai báo qua slot vào biểu đồ cha; tự gỡ khi scope bị hủy.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`focus-nhãn-và-tooltip`,children:`Focus, nhãn và tooltip`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFocus / getFocusIndex(name) / getTooltipPosition / getTooltipItems / getLegendItems()`}),` — trạng thái tương tác của biểu đồ cha.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPointVisibility / getLabelVisibility / getDenseThreshold()`}),` — thiết lập hiển thị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activateFocusByElement() / requestOverlapUpdate()`}),` — yêu cầu biểu đồ cha cập nhật focus và chồng lấn nhãn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getPaletteClasses(design: string, palette?: string): ConstrClassObject`}),` — class bảng màu của phần tử biểu đồ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ChartContextInclude } from '@dxtmisha/constructor'

const context = new ChartContextInclude(() => props)

const points = context.toCoordinates(props.data ?? [])
const viewBox = context.getViewBox()
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};