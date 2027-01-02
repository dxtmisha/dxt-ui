import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/figma-code/Classes/FigmaItem - Lớp bọc node Figma`}),`
`,c.jsxs(t.h1,{id:`lớp-figmaitem`,children:[`Lớp `,c.jsx(t.code,{children:`FigmaItem`})]}),`
`,c.jsx(t.p,{children:`Một lớp bọc đa năng để tương tác với bất kỳ loại node Figma nào. Nó cung cấp các phương thức được định kiểu để kiểm tra kiểu, điều hướng cây node và các hoạt động phổ biến như xuất dữ liệu và quản lý khung nhìn (viewport).`}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn kiểu dữ liệu`}),` — Sử dụng Type Guards (`,c.jsx(t.code,{children:`isFrame`}),`, `,c.jsx(t.code,{children:`isText`}),`, v.v.) để truy cập an toàn vào các thuộc tính cụ thể của một số loại node.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Điều hướng linh hoạt`}),` — Các phương thức thuận tiện để truy xuất các phần tử cha hoặc các node con đã được bọc trong các thực thể `,c.jsx(t.code,{children:`FigmaItem`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hành động tích hợp`}),` — Hỗ trợ tích hợp để xuất các node sang JPG/JSON và điều khiển khung nhìn Figma (lựa chọn và thu phóng).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Bọc bất kỳ node Figma nào trong một thực thể `,c.jsx(t.code,{children:`FigmaItem`}),` để truy cập các phương thức hỗ trợ của nó.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaItem } from '@dxtmisha/figma-code'

// Bọc một node (ví dụ: từ vùng lựa chọn)
const item = new FigmaItem(figma.currentPage.selection[0])

if (item.isFrame()) {
  console.log('Node là một frame:', item.getName())
}
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`kiểm-tra-kiểu-type-guards`,children:`Kiểm tra kiểu (Type Guards)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDocument(): boolean`}),` — Kiểm tra xem node là Document.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFrame(): boolean`}),` — Kiểm tra xem node là Frame.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSection(): boolean`}),` — Kiểm tra xem node là Section.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isText(): boolean`}),` — Kiểm tra xem node là Text node.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isTextNoValue(): boolean`}),` — Kiểm tra xem node có nội dung ý nghĩa hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inCurrentPage(): boolean`}),` — Kiểm tra xem node có thuộc trang đang hoạt động hay không.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`hệ-thống-cấp-bậc-và-điều-hướng`,children:`Hệ thống cấp bậc và Điều hướng`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): T`}),` — Trả về node Figma gốc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParent(): UiFigmaNode | undefined`}),` — Trả về node cha gốc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParentItem(): FigmaItem | undefined`}),` — Trả về node cha được bọc trong `,c.jsx(t.code,{children:`FigmaItem`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParentPage(): PageNode | undefined`}),` — Trả về trang cha của node.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParentPageItem(): FigmaItem | undefined`}),` — Trả về trang cha được bọc trong `,c.jsx(t.code,{children:`FigmaItem`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getChildren(): UiFigmaNode[]`}),` — Trả về danh sách các node con ở định dạng gốc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getChildrenItems(): FigmaItem[]`}),` — Trả về tất cả các node con được bọc trong `,c.jsx(t.code,{children:`FigmaItem`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`nội-dung-và-thông-tin`,children:`Nội dung và Thông tin`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getId(): string`}),` — Trả về mã định danh duy nhất của node.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(): string`}),` — Trả về tên của node.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getType(): string`}),` — Trả về chuỗi kiểu node.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getText(): string`}),` — Trả về nội dung văn bản (chỉ dành cho text node).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getInfo(): Promise<UiFigmaFramesItem>`}),` — Thu thập thông tin cơ bản về node (tên, ID, ảnh chụp màn hình) một cách không đồng bộ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCss(): Promise<Record<string, string>>`}),` — Trích xuất các style CSS của node một cách không đồng bộ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStyles(): Promise<UiFigmaFrameStylesItem>`}),` — Trích xuất thông tin style mở rộng (CSS, văn bản, JSON) một cách không đồng bộ.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`xuất-và-hành-động`,children:`Xuất và Hành động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exportJpg(): Promise<Uint8Array>`}),` — Xuất node dưới dạng hình ảnh JPG.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exportSvg(svgIdAttribute: boolean = true): Promise<string | Uint8Array>`}),` — Xuất nút dưới dạng SVG.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exportJson(): Promise<any>`}),` — Xuất dữ liệu node đầy đủ ở định dạng JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exportJsonCompact(): Promise<UiFigmaFrameStylesData | undefined>`}),` — Xuất dữ liệu node ở định dạng JSON thu gọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toSelection(): void`}),` — Chọn node và tập trung khung nhìn vào nó.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toPageAndSelection(): Promise<void>`}),` — Chuyển đến trang của node và chọn nó.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h4,{id:`uifigmaframesitem`,children:c.jsx(t.code,{children:`UiFigmaFramesItem`})}),`
`,c.jsx(t.p,{children:`Thông tin đơn giản hóa về một phần tử để hiển thị trong giao diện.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Tên của phần tử trong Figma.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: string`}),` — Định danh duy nhất của node.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image?: Uint8Array | string`}),` — Ảnh chụp màn hình của phần tử (dữ liệu nhị phân hoặc base64).`]}),`
`]}),`
`,c.jsx(t.h4,{id:`uifigmaframestylesitem`,children:c.jsx(t.code,{children:`UiFigmaFrameStylesItem`})}),`
`,c.jsxs(t.p,{children:[`Thông tin mở rộng về một phần tử, bao gồm style của nó. Kế thừa tất cả các trường từ `,c.jsx(t.code,{children:`UiFigmaFramesItem`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`json?: UiFigmaFrameStylesData`}),` — Cấu trúc dữ liệu node và style dưới định dạng JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: string`}),` — Nội dung văn bản (nếu node là một node văn bản).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styles?: Record<string, string>`}),` — Một đối tượng chứa các thuộc tính CSS của chính phần tử đó.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`childrenStyles?: Record<string, Record<string, string>>`}),` — Bản đồ các style CSS cho tất cả các phần tử con, được lập chỉ mục theo ID của chúng.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`uifigmaframestylesdata`,children:c.jsx(t.code,{children:`UiFigmaFrameStylesData`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`document: UiFigmaFrameStylesJson`}),` — Cây node dưới định dạng nén.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styles: Record<string, any>`}),` — Một từ điển các định nghĩa style của tài liệu.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`uifigmaframestylesjson`,children:c.jsx(t.code,{children:`UiFigmaFrameStylesJson`})}),`
`,c.jsx(t.p,{children:`Biểu diễn thu gọn của một node Figma để xuất JSON.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: string`}),` — Định danh duy nhất của node.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Tên node.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — Kiểu node.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`characters?: string`}),` — Văn bản (cho text node).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`children?: UiFigmaFrameStylesJson[]`}),` — Danh sách các phần tử con đệ quy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`style?: Record<string, any>`}),` — Các tham số ngoại hình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styles?: Record<string, any>`}),` — Các style liên quan.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};