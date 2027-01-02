import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiImages - Trình quản lý hình ảnh và nén ảnh`}),`
`,c.jsx(t.h1,{id:`lớp-aiimages`,children:`Lớp AiImages`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiImages`}),` kế thừa `,c.jsx(t.code,{children:`AiFiles<AiImageItem>`}),` để quản lý danh sách hình ảnh đính kèm tích lũy (`,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`reset`}),`, `,c.jsx(t.code,{children:`toParts`}),`) và bổ sung tính năng tự động nén ảnh qua `,c.jsx(t.code,{children:`resizeImage`}),` từ `,c.jsx(t.code,{children:`@dxtmisha/functional-basic`}),` dựa trên thiết lập của `,c.jsx(t.code,{children:`AiConfig`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Kế thừa `,c.jsx(t.code,{children:`AiFiles<AiImageItem>`})]}),` — thừa hưởng sao chép phần tử phòng vệ, `,c.jsx(t.code,{children:`add()`}),`, `,c.jsx(t.code,{children:`get()`}),`, `,c.jsx(t.code,{children:`reset()`}),` và chuyển đổi `,c.jsx(t.code,{children:`toParts()`}),` sang `,c.jsx(t.code,{children:`FilePart[]`}),` của Vercel AI SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nén hàng loạt song song`}),` — `,c.jsx(t.code,{children:`compress()`}),` nén đồng thời toàn bộ hình ảnh đã tích lũy bằng `,c.jsx(t.code,{children:`maxSize`}),` và `,c.jsx(t.code,{children:`mime`}),` từ `,c.jsx(t.code,{children:`AiConfig`}),`, an toàn loại bỏ kết quả cũ nếu `,c.jsx(t.code,{children:`reset()`}),` được gọi trong khi đang nén và giữ lại các ảnh được thêm song song.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dự phòng bền bỉ & định tuyến lỗi`}),` — tự động dùng `,c.jsx(t.code,{children:`AI_IMAGE_COMPRESS_MAX_SIZE`}),` (`,c.jsx(t.code,{children:`1280`}),`) khi `,c.jsx(t.code,{children:`maxSize`}),` không hợp lệ, bỏ qua nguồn rỗng hoặc chỉ chứa khoảng trắng, dự phòng về `,c.jsx(t.code,{children:`image.mime`}),` khi `,c.jsx(t.code,{children:`options.mime`}),` rỗng và ghi nhận lỗi `,c.jsx(t.code,{children:`resizeImage`}),` qua `,c.jsx(t.code,{children:`ErrorCenter`}),` đồng thời giữ nguyên ảnh gốc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ RFC 2397 Data URL & URL`}),` — xử lý chuỗi base64 thô, `,c.jsx(t.code,{children:`data:`}),` URL không phân biệt hoa thường (phân tích qua `,c.jsx(t.code,{children:`parseAiDataUrl`}),`, hỗ trợ MIME có tham số và dự phòng khi thiếu MIME) cùng URL HTTP(S) từ xa.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiImages(config: AiConfig)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiConfig`}),` — trình quản lý cấu hình AI client cung cấp các tùy chọn nén (`,c.jsx(t.code,{children:`maxSize`}),`, `,c.jsx(t.code,{children:`mime`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`nén-hình-ảnh`,children:`Nén hình ảnh`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`compress(): Promise<this>`}),` — Nén đồng thời tất cả hình ảnh đã tích lũy theo `,c.jsx(t.code,{children:`AiConfig.getCompress()`}),`, xử lý an toàn các lệnh gọi `,c.jsx(t.code,{children:`reset()`}),` và `,c.jsx(t.code,{children:`add()`}),` đồng thời, rồi trả về thực thể hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`compressItem(image: AiImageItem, options?: AiImageCompressOptions): Promise<AiImageItem>`}),` — Nén một `,c.jsx(t.code,{children:`AiImageItem`}),` đơn lẻ (mặc định `,c.jsx(t.code,{children:`options`}),` lấy từ `,c.jsx(t.code,{children:`config.getCompress()`}),`), phân tích kết quả `,c.jsx(t.code,{children:`data:`}),` URL qua `,c.jsx(t.code,{children:`parseAiDataUrl`}),` và trả về ảnh đã nén, hoặc giữ nguyên ảnh gốc nếu kết quả rỗng/khoảng trắng hay xảy ra lỗi.`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`kế-thừa-từ-aifilesaiimageitem`,children:[`Kế thừa từ `,c.jsx(t.code,{children:`AiFiles<AiImageItem>`})]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): AiImageItem[]`}),` — Trả về bản sao nông của danh sách hình ảnh kèm bản sao từng phần tử.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(file: AiImageItem): this`}),` — Thêm bản sao phần tử hình ảnh và trả về thực thể hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Xóa toàn bộ hình ảnh đã tích lũy và trả về thực thể hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toParts(): FilePart[]`}),` — Chuyển đổi hình ảnh đã tích lũy thành các khối `,c.jsx(t.code,{children:`FilePart[]`}),` của Vercel AI SDK.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiConfig, AiImages } from '@dxtmisha/ai'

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
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aiimageitem`,children:`AiImageItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime: string`}),` — Kiểu MIME của hình ảnh (ví dụ: `,c.jsx(t.code,{children:`'image/png'`}),`, `,c.jsx(t.code,{children:`'image/jpeg'`}),`, `,c.jsx(t.code,{children:`'image/webp'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filename?: string`}),` — Tên tệp hình ảnh tùy chọn (được giữ nguyên qua `,c.jsx(t.code,{children:`compress()`}),` và `,c.jsx(t.code,{children:`compressItem()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base64?: string`}),` — Chuỗi ảnh mã hóa base64 hoặc `,c.jsx(t.code,{children:`data:`}),` URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url?: string`}),` — Chuỗi URL hình ảnh.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiimagecompressoptions`,children:`AiImageCompressOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxSize?: number`}),` — Chiều rộng hoặc chiều cao tối đa tính bằng pixel (mặc định `,c.jsx(t.code,{children:`AI_IMAGE_COMPRESS_MAX_SIZE = 1280`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime?: string`}),` — Kiểu MIME đầu ra mong muốn (ví dụ: `,c.jsx(t.code,{children:`'image/jpeg'`}),`, `,c.jsx(t.code,{children:`'image/webp'`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};