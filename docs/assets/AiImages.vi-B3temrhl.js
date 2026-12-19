import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiImages - Trình quản lý hình ảnh và nén ảnh`}),`
`,c.jsx(n.h1,{id:`lớp-aiimages`,children:`Lớp AiImages`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiImages`}),` kế thừa `,c.jsx(n.code,{children:`AiFiles<AiImageItem>`}),` để quản lý danh sách hình ảnh đính kèm tích lũy (`,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`reset`}),`, `,c.jsx(n.code,{children:`toParts`}),`) và bổ sung tính năng tự động nén ảnh qua `,c.jsx(n.code,{children:`resizeImage`}),` từ `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),` dựa trên thiết lập của `,c.jsx(n.code,{children:`AiConfig`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Kế thừa `,c.jsx(n.code,{children:`AiFiles<AiImageItem>`})]}),` — thừa hưởng sao chép phần tử phòng vệ, `,c.jsx(n.code,{children:`add()`}),`, `,c.jsx(n.code,{children:`get()`}),`, `,c.jsx(n.code,{children:`reset()`}),` và chuyển đổi `,c.jsx(n.code,{children:`toParts()`}),` sang `,c.jsx(n.code,{children:`FilePart[]`}),` của Vercel AI SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nén hàng loạt song song`}),` — `,c.jsx(n.code,{children:`compress()`}),` nén đồng thời toàn bộ hình ảnh đã tích lũy bằng `,c.jsx(n.code,{children:`maxSize`}),` và `,c.jsx(n.code,{children:`mime`}),` từ `,c.jsx(n.code,{children:`AiConfig`}),`, an toàn loại bỏ kết quả cũ nếu `,c.jsx(n.code,{children:`reset()`}),` được gọi trong khi đang nén và giữ lại các ảnh được thêm song song.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dự phòng bền bỉ & định tuyến lỗi`}),` — tự động dùng `,c.jsx(n.code,{children:`AI_IMAGE_COMPRESS_MAX_SIZE`}),` (`,c.jsx(n.code,{children:`1280`}),`) khi `,c.jsx(n.code,{children:`maxSize`}),` không hợp lệ, bỏ qua nguồn rỗng hoặc chỉ chứa khoảng trắng, dự phòng về `,c.jsx(n.code,{children:`image.mime`}),` khi `,c.jsx(n.code,{children:`options.mime`}),` rỗng và ghi nhận lỗi `,c.jsx(n.code,{children:`resizeImage`}),` qua `,c.jsx(n.code,{children:`ErrorCenter`}),` đồng thời giữ nguyên ảnh gốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ RFC 2397 Data URL & URL`}),` — xử lý chuỗi base64 thô, `,c.jsx(n.code,{children:`data:`}),` URL không phân biệt hoa thường (phân tích qua `,c.jsx(n.code,{children:`parseAiDataUrl`}),`, hỗ trợ MIME có tham số và dự phòng khi thiếu MIME) cùng URL HTTP(S) từ xa.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiImages(config: AiConfig)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiConfig`}),` — trình quản lý cấu hình AI client cung cấp các tùy chọn nén (`,c.jsx(n.code,{children:`maxSize`}),`, `,c.jsx(n.code,{children:`mime`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`nén-hình-ảnh`,children:`Nén hình ảnh`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compress(): Promise<this>`}),` — Nén đồng thời tất cả hình ảnh đã tích lũy theo `,c.jsx(n.code,{children:`AiConfig.getCompress()`}),`, xử lý an toàn các lệnh gọi `,c.jsx(n.code,{children:`reset()`}),` và `,c.jsx(n.code,{children:`add()`}),` đồng thời, rồi trả về thực thể hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compressItem(image: AiImageItem, options?: AiImageCompressOptions): Promise<AiImageItem>`}),` — Nén một `,c.jsx(n.code,{children:`AiImageItem`}),` đơn lẻ (mặc định `,c.jsx(n.code,{children:`options`}),` lấy từ `,c.jsx(n.code,{children:`config.getCompress()`}),`), phân tích kết quả `,c.jsx(n.code,{children:`data:`}),` URL qua `,c.jsx(n.code,{children:`parseAiDataUrl`}),` và trả về ảnh đã nén, hoặc giữ nguyên ảnh gốc nếu kết quả rỗng/khoảng trắng hay xảy ra lỗi.`]}),`
`]}),`
`,c.jsxs(n.h3,{id:`kế-thừa-từ-aifilesaiimageitem`,children:[`Kế thừa từ `,c.jsx(n.code,{children:`AiFiles<AiImageItem>`})]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): AiImageItem[]`}),` — Trả về bản sao nông của danh sách hình ảnh kèm bản sao từng phần tử.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(file: AiImageItem): this`}),` — Thêm bản sao phần tử hình ảnh và trả về thực thể hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Xóa toàn bộ hình ảnh đã tích lũy và trả về thực thể hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toParts(): FilePart[]`}),` — Chuyển đổi hình ảnh đã tích lũy thành các khối `,c.jsx(n.code,{children:`FilePart[]`}),` của Vercel AI SDK.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiConfig, AiImages } from '@dxtmisha/ai'

const config = new AiConfig({
  compress: { maxSize: 1024, mime: 'image/webp' }
})
const images = new AiImages(config)

images
  .add({ mime: 'image/png', base64: 'iVBORw0KGgo...' })
  .add({ mime: 'image/jpeg', url: 'https://example.com/photo.jpg' })

await images.compress()
const parts = images.toParts()
`})}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aiimageitem`,children:`AiImageItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime: string`}),` — Kiểu MIME của hình ảnh (ví dụ: `,c.jsx(n.code,{children:`'image/png'`}),`, `,c.jsx(n.code,{children:`'image/jpeg'`}),`, `,c.jsx(n.code,{children:`'image/webp'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filename?: string`}),` — Tên tệp hình ảnh tùy chọn (được giữ nguyên qua `,c.jsx(n.code,{children:`compress()`}),` và `,c.jsx(n.code,{children:`compressItem()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base64?: string`}),` — Chuỗi ảnh mã hóa base64 hoặc `,c.jsx(n.code,{children:`data:`}),` URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url?: string`}),` — Chuỗi URL hình ảnh.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiimagecompressoptions`,children:`AiImageCompressOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxSize?: number`}),` — Chiều rộng hoặc chiều cao tối đa tính bằng pixel (mặc định `,c.jsx(n.code,{children:`AI_IMAGE_COMPRESS_MAX_SIZE = 1280`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime?: string`}),` — Kiểu MIME đầu ra mong muốn (ví dụ: `,c.jsx(n.code,{children:`'image/jpeg'`}),`, `,c.jsx(n.code,{children:`'image/webp'`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};