import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/figma-code/Classes/FigmaFrame - Phân tích cấu trúc Figma`}),`
`,c.jsxs(n.h1,{id:`lớp-figmaframe`,children:[`Lớp `,c.jsx(n.code,{children:`FigmaFrame`})]}),`
`,c.jsx(n.p,{children:`Một lớp tiện ích để phân tích và tương tác với cấu trúc của các trang hoặc các vùng lựa chọn trong Figma. Nó quét đệ quy cây node, lọc các phần tử theo loại và cung cấp các phương thức hỗ trợ để trích xuất văn bản và tạo ảnh chụp màn hình.`}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quét đệ quy`}),` — Tự động lập chỉ mục cho tất cả các phần tử lồng nhau bên trong ngữ cảnh được cung cấp (trang hoặc vùng lựa chọn).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ lựa chọn`}),` — Có thể được khởi tạo để nhắm mục tiêu vào toàn bộ trang tài liệu hoặc chỉ vùng lựa chọn hiện tại của người dùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tổng hợp văn bản`}),` — Phương thức `,c.jsx(n.code,{children:`getTexts()`}),` nhóm các chuỗi văn bản giống hệt nhau lại với nhau, cung cấp danh sách các giá trị duy nhất và các ID node liên kết với chúng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xuất dữ liệu tự động`}),` — Đơn giản hóa quá trình tạo ảnh chụp màn hình cho các phần tử chính bên trong frame.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:`Tạo một thực thể mới bằng cách cung cấp một node bắt đầu (thường là một trang) và chỉ định xem nó có nên tập trung vào vùng lựa chọn hay không.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaFrame } from '@dxtmisha/figma-code'

// Phân tích toàn bộ trang hiện tại
const frameAnalyzer = new FigmaFrame(figma.currentPage)

// Chỉ phân tích các mục được chọn
const selectionAnalyzer = new FigmaFrame(figma.currentPage, true)
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`trạng-thái-và-điều-hướng`,children:`Trạng thái và Điều hướng`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSelection(): boolean`}),` — Kiểm tra xem trình phân tích có được khởi tạo để làm việc với vùng chọn hiện tại của người dùng hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMainFrames(): FigmaItem[]`}),` — Trích xuất các frame hoặc section chính từ gốc của ngữ cảnh hiện tại.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`lọc-và-lựa-chọn`,children:`Lọc và Lựa chọn`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItemsFrame(): FigmaItem<FrameNode>[]`}),` — Trả về danh sách tất cả các node lồng nhau là frame.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItemsSection(): FigmaItem<SectionNode>[]`}),` — Trả về danh sách tất cả các node lồng nhau là section.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItemsText(): FigmaItem<TextNode>[]`}),` — Trả về danh sách tất cả các node văn bản lồng nhau.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`nội-dung-và-thông-tin`,children:`Nội dung và Thông tin`}),`
`,c.jsx(n.h4,{id:`getitemsinfo`,children:c.jsx(n.code,{children:`getItemsInfo`})}),`
`,c.jsx(n.p,{children:`Thu thập thông tin chi tiết (tên, ID, ảnh chụp màn hình) một cách không đồng bộ cho tất cả các mục trong frame.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<UiFigmaFramesList>`}),` — Một promise chứa danh sách thông tin các mục.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const infoList: UiFigmaFramesList = await frame.getItemsInfo()
/*
[
  { id: '1:10', name: 'Button', image: Uint8Array[...] },
  { id: '1:25', name: 'Card', image: 'data:image/png;base64...' }
]
*/
`})}),`
`,c.jsx(n.h4,{id:`getmainitemsinfo`,children:c.jsx(n.code,{children:`getMainItemsInfo`})}),`
`,c.jsx(n.p,{children:`Thu thập thông tin chi tiết một cách không đồng bộ chỉ cho các mục chính (cấp cao nhất).`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<UiFigmaFramesList>`}),` — Một promise chứa danh sách thông tin các mục chính.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const mainInfoList: UiFigmaFramesList = await frame.getMainItemsInfo()
/*
[
  { id: '1:10', name: 'Login Screen', image: Uint8Array[...] }
]
*/
`})}),`
`,c.jsx(n.h4,{id:`gettexts`,children:c.jsx(n.code,{children:`getTexts`})}),`
`,c.jsx(n.p,{children:`Nhóm các node văn bản theo nội dung của chúng, trả về các chuỗi duy nhất và danh sách các ID node tương ứng.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`UiFigmaItemText[]`}),` — Một mảng các mục văn bản đã được nhóm.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const groupedTexts: UiFigmaItemText[] = frame.getTexts()
/*
[
  { id: ['1:10', '1:15'], text: 'Submit' },
  { id: ['1:20'], text: 'Cancel' }
]
*/
`})}),`
`,c.jsx(n.h3,{id:`phân-tích-style`,children:`Phân tích Style`}),`
`,c.jsx(n.h4,{id:`getitemscss`,children:c.jsx(n.code,{children:`getItemsCss`})}),`
`,c.jsx(n.p,{children:`Tạo một bản đồ các style CSS cho tất cả các mục trong frame.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<UiFigmaFrameStylesCssList>`}),` — Một promise chứa bản đồ style được lập chỉ mục theo ID node.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const cssStyles: UiFigmaFrameStylesCssList = await frame.getItemsCss()
/*
{
  '1:10': { 'color': '#ff0000', 'font-size': '14px' },
  '1:12': { 'background': '#ffffff', 'padding': '10px' }
}
*/
`})}),`
`,c.jsx(n.h4,{id:`getitemsstyles`,children:c.jsx(n.code,{children:`getItemsStyles`})}),`
`,c.jsx(n.p,{children:`Trích xuất dữ liệu style đầy đủ (cấu trúc JSON của tài liệu, văn bản, CSS) cho tất cả các mục.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<UiFigmaFrameStylesList>`}),` — Một promise chứa danh sách dữ liệu style mở rộng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const stylesList: UiFigmaFrameStylesList = await frame.getItemsStyles()
/*
[
  { 
    id: '1:10', 
    name: 'Label', 
    text: 'Username', 
    styles: { 'color': '#333' },
    json: { document: {...}, styles: {...} }
  }
]
*/
`})}),`
`,c.jsx(n.h4,{id:`getmainitemsstyles`,children:c.jsx(n.code,{children:`getMainItemsStyles`})}),`
`,c.jsx(n.p,{children:`Trích xuất dữ liệu style đầy đủ chỉ cho các mục chính, bao gồm cả style của các phần tử con của chúng.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<UiFigmaFrameStylesList>`}),` — Một promise chứa danh sách dữ liệu style mở rộng cho các mục chính.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const mainStylesList: UiFigmaFrameStylesList = await frame.getMainItemsStyles()
/*
[
  { 
    id: '1:10', 
    name: 'Login Form', 
    childrenStyles: {
       '1:11': { 'color': '#000' },
       '1:12': { 'margin-top': '20px' }
    }
  }
]
*/
`})}),`
`,c.jsx(n.h3,{id:`hành-động-và-xuất-dữ-liệu`,children:`Hành động và Xuất dữ liệu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`screenshot(): Promise<Uint8Array[]>`}),` — Tạo ảnh chụp màn hình dưới định dạng JPG cho tất cả các mục chính.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h4,{id:`uifigmanode`,children:c.jsx(n.code,{children:`UiFigmaNode`})}),`
`,c.jsxs(n.p,{children:[`Kiểu cơ sở cho các node Figma. Nó đại diện cho một sự kết hợp của các node (`,c.jsx(n.code,{children:`SceneNode | DocumentNode | PageNode | FrameNode`}),`, v.v.) hỗ trợ lồng nhau và các thuộc tính tiêu chuẩn của Figma API.`]}),`
`,c.jsx(n.h4,{id:`uifigmaitemtext`,children:c.jsx(n.code,{children:`UiFigmaItemText`})}),`
`,c.jsx(n.p,{children:`Kết quả của việc nhóm các lớp văn bản theo nội dung của chúng.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: string[]`}),` — Một mảng các định danh node duy nhất có cùng văn bản.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text: string`}),` — Chuỗi văn bản thực tế.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`uifigmamessagetexts`,children:c.jsx(n.code,{children:`UiFigmaMessageTexts`})}),`
`,c.jsx(n.p,{children:`Cấu trúc dữ liệu để truyền kết quả phân tích văn bản.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`frame: FigmaFrame`}),` — Một thực thể của lớp trình phân tích.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`texts: UiFigmaItemText[]`}),` — Danh sách các mục văn bản được tìm thấy và nhóm lại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`screenshot: Uint8Array[]`}),` — Một mảng các ảnh chụp màn hình cho các phần tử chính.`]}),`
`]}),`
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
`,c.jsx(n.h4,{id:`uifigmaframestyleslist`,children:c.jsx(n.code,{children:`UiFigmaFrameStylesList`})}),`
`,c.jsxs(n.p,{children:[`Một mảng các đối tượng `,c.jsx(n.code,{children:`UiFigmaFrameStylesItem`}),`.`]}),`
`,c.jsx(n.h4,{id:`uifigmaframestylescsslist`,children:c.jsx(n.code,{children:`UiFigmaFrameStylesCssList`})}),`
`,c.jsxs(n.p,{children:[`Một đối tượng (`,c.jsx(n.code,{children:`Record<string, Record<string, string>>`}),`) trong đó khóa là ID node và giá trị là tập hợp các style CSS của nó.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};