import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/figma-code/Classes/FigmaItem - Lớp bọc node Figma`}),`
`,c.jsxs(n.h1,{id:`lớp-figmaitem`,children:[`Lớp `,c.jsx(n.code,{children:`FigmaItem`})]}),`
`,c.jsx(n.p,{children:`Một lớp bọc đa năng để tương tác với bất kỳ loại node Figma nào. Nó cung cấp các phương thức được định kiểu để kiểm tra kiểu, điều hướng cây node và các hoạt động phổ biến như xuất dữ liệu và quản lý khung nhìn (viewport).`}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn kiểu dữ liệu`}),` — Sử dụng Type Guards (`,c.jsx(n.code,{children:`isFrame`}),`, `,c.jsx(n.code,{children:`isText`}),`, v.v.) để truy cập an toàn vào các thuộc tính cụ thể của một số loại node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Điều hướng linh hoạt`}),` — Các phương thức thuận tiện để truy xuất các phần tử cha hoặc các node con đã được bọc trong các thực thể `,c.jsx(n.code,{children:`FigmaItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hành động tích hợp`}),` — Hỗ trợ tích hợp để xuất các node sang JPG/JSON và điều khiển khung nhìn Figma (lựa chọn và thu phóng).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Bọc bất kỳ node Figma nào trong một thực thể `,c.jsx(n.code,{children:`FigmaItem`}),` để truy cập các phương thức hỗ trợ của nó.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaItem } from '@dxtmisha/figma-code'

// Bọc một node (ví dụ: từ vùng lựa chọn)
const item = new FigmaItem(figma.currentPage.selection[0])

if (item.isFrame()) {
  console.log('Node là một frame:', item.getName())
}
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`kiểm-tra-kiểu-type-guards`,children:`Kiểm tra kiểu (Type Guards)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDocument(): boolean`}),` — Kiểm tra xem node là Document.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFrame(): boolean`}),` — Kiểm tra xem node là Frame.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSection(): boolean`}),` — Kiểm tra xem node là Section.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isText(): boolean`}),` — Kiểm tra xem node là Text node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTextNoValue(): boolean`}),` — Kiểm tra xem node có nội dung ý nghĩa hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inCurrentPage(): boolean`}),` — Kiểm tra xem node có thuộc trang đang hoạt động hay không.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`hệ-thống-cấp-bậc-và-điều-hướng`,children:`Hệ thống cấp bậc và Điều hướng`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): T`}),` — Trả về node Figma gốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParent(): UiFigmaNode | undefined`}),` — Trả về node cha gốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParentItem(): FigmaItem | undefined`}),` — Trả về node cha được bọc trong `,c.jsx(n.code,{children:`FigmaItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParentPage(): PageNode | undefined`}),` — Trả về trang cha của node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParentPageItem(): FigmaItem | undefined`}),` — Trả về trang cha được bọc trong `,c.jsx(n.code,{children:`FigmaItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getChildren(): UiFigmaNode[]`}),` — Trả về danh sách các node con ở định dạng gốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getChildrenItems(): FigmaItem[]`}),` — Trả về tất cả các node con được bọc trong `,c.jsx(n.code,{children:`FigmaItem`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`nội-dung-và-thông-tin`,children:`Nội dung và Thông tin`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getId(): string`}),` — Trả về mã định danh duy nhất của node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(): string`}),` — Trả về tên của node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getType(): string`}),` — Trả về chuỗi kiểu node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getText(): string`}),` — Trả về nội dung văn bản (chỉ dành cho text node).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getInfo(): Promise<UiFigmaFramesItem>`}),` — Thu thập thông tin cơ bản về node (tên, ID, ảnh chụp màn hình) một cách không đồng bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCss(): Promise<Record<string, string>>`}),` — Trích xuất các style CSS của node một cách không đồng bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStyles(): Promise<UiFigmaFrameStylesItem>`}),` — Trích xuất thông tin style mở rộng (CSS, văn bản, JSON) một cách không đồng bộ.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`xuất-và-hành-động`,children:`Xuất và Hành động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exportJpg(): Promise<Uint8Array>`}),` — Xuất node dưới dạng hình ảnh JPG.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exportSvg(svgIdAttribute: boolean = true): Promise<string | Uint8Array>`}),` — Xuất nút dưới dạng SVG.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exportJson(): Promise<any>`}),` — Xuất dữ liệu node đầy đủ ở định dạng JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exportJsonCompact(): Promise<UiFigmaFrameStylesData | undefined>`}),` — Xuất dữ liệu node ở định dạng JSON thu gọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toSelection(): void`}),` — Chọn node và tập trung khung nhìn vào nó.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toPageAndSelection(): Promise<void>`}),` — Chuyển đến trang của node và chọn nó.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h4,{id:`uifigmaframesitem`,children:c.jsx(n.code,{children:`UiFigmaFramesItem`})}),`
`,c.jsx(n.p,{children:`Thông tin đơn giản hóa về một phần tử để hiển thị trong giao diện.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Tên của phần tử trong Figma.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: string`}),` — Định danh duy nhất của node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image?: Uint8Array | string`}),` — Ảnh chụp màn hình của phần tử (dữ liệu nhị phân hoặc base64).`]}),`
`]}),`
`,c.jsx(n.h4,{id:`uifigmaframestylesitem`,children:c.jsx(n.code,{children:`UiFigmaFrameStylesItem`})}),`
`,c.jsxs(n.p,{children:[`Thông tin mở rộng về một phần tử, bao gồm style của nó. Kế thừa tất cả các trường từ `,c.jsx(n.code,{children:`UiFigmaFramesItem`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`json?: UiFigmaFrameStylesData`}),` — Cấu trúc dữ liệu node và style dưới định dạng JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: string`}),` — Nội dung văn bản (nếu node là một node văn bản).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styles?: Record<string, string>`}),` — Một đối tượng chứa các thuộc tính CSS của chính phần tử đó.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`childrenStyles?: Record<string, Record<string, string>>`}),` — Bản đồ các style CSS cho tất cả các phần tử con, được lập chỉ mục theo ID của chúng.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`uifigmaframestylesdata`,children:c.jsx(n.code,{children:`UiFigmaFrameStylesData`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`document: UiFigmaFrameStylesJson`}),` — Cây node dưới định dạng nén.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styles: Record<string, any>`}),` — Một từ điển các định nghĩa style của tài liệu.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`uifigmaframestylesjson`,children:c.jsx(n.code,{children:`UiFigmaFrameStylesJson`})}),`
`,c.jsx(n.p,{children:`Biểu diễn thu gọn của một node Figma để xuất JSON.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: string`}),` — Định danh duy nhất của node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Tên node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — Kiểu node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`characters?: string`}),` — Văn bản (cho text node).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`children?: UiFigmaFrameStylesJson[]`}),` — Danh sách các phần tử con đệ quy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`style?: Record<string, any>`}),` — Các tham số ngoại hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styles?: Record<string, any>`}),` — Các style liên quan.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};