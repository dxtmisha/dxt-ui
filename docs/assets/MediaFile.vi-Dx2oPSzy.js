import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/media/Classes/MediaFile - Quản lý siêu dữ liệu và biểu tượng tệp`}),`
`,c.jsx(n.h1,{id:`lớp-mediafile`,children:`Lớp MediaFile`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`MediaFile`}),` là một tiện ích gọn nhẹ được thiết kế để phân tích đường dẫn tệp, URL, tên tệp, mã loại tệp và đối tượng `,c.jsx(n.code,{children:`File`}),`. Lớp này hỗ trợ phân giải biểu tượng SVG của tệp, trích xuất phần mở rộng và tên cơ sở, đồng thời phân loại tệp thành các danh mục (hình ảnh, video, tài liệu, lưu trữ, v.v.) dựa trên `,c.jsx(n.code,{children:`MediaFiles`}),` và `,c.jsx(n.code,{children:`MediaFileIcon`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân tích cú pháp tệp toàn diện`}),` — xử lý liền mạch đối tượng `,c.jsx(n.code,{children:`File`}),`, URL đầy đủ có tham số truy vấn và đoạn mã hash, đường dẫn tuyệt đối/tương đối, tên tệp, phần mở rộng có dấu chấm (`,c.jsx(n.code,{children:`.png`}),`) và mã loại thuần túy (`,c.jsx(n.code,{children:`png`}),`, `,c.jsx(n.code,{children:`pdf`}),`, `,c.jsx(n.code,{children:`7z`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân giải biểu tượng SVG`}),` — ánh xạ trực tiếp từ thư viện tích hợp hơn 85 biểu tượng tệp vector, tự động dự phòng về biểu tượng danh mục hoặc biểu tượng trung tính mặc định chung khi không nhận diện được định dạng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ biểu tượng tùy chỉnh`}),` — tự động áp dụng các biểu tượng SVG tùy chỉnh đã được đăng ký trong `,c.jsx(n.code,{children:`MediaFileIcon`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân loại danh mục và kiểm tra định dạng`}),` — xác định ngay lập tức danh mục tệp và cung cấp các hàm logic hỗ trợ (`,c.jsx(n.code,{children:`isImage`}),`, `,c.jsx(n.code,{children:`isVideo`}),`, `,c.jsx(n.code,{children:`isDocument`}),`, `,c.jsx(n.code,{children:`isStandard`}),`, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Không có phụ thuộc runtime`}),` — hoàn toàn dựa trên xử lý chuỗi và tra cứu danh mục, an toàn cho môi trường SSR và isomorphic.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Tạo một thực thể bằng cách cung cấp đối tượng `,c.jsx(n.code,{children:`File`}),`, liên kết tệp, URL, tên tệp hoặc mã loại tệp, kèm theo tham số MIME type tùy chọn:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFile } from '@dxtmisha/media'

// Từ URL đầy đủ
const fileFromUrl = new MediaFile('https://example.com/assets/report.pdf?v=2#page=1')

// Từ tên tệp
const fileFromName = new MediaFile('archive.tar.gz')

// Từ phần mở rộng hoặc mã loại
const fileFromCode = new MediaFile('png')

// Từ đối tượng File trong trình duyệt
const fileFromInput = new MediaFile(uploadedFile)
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`thuộc-tính-và-đặc-tính-tệp`,children:`Thuộc tính và đặc tính tệp`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseName: string`}),` — trả về tên tệp không bao gồm phần mở rộng (ví dụ: `,c.jsx(n.code,{children:`'archive.tar'`}),` cho `,c.jsx(n.code,{children:`'archive.tar.gz'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`blob: Blob | undefined`}),` — trả về đối tượng `,c.jsx(n.code,{children:`Blob`}),` hoặc `,c.jsx(n.code,{children:`File`}),` gốc nếu thực thể được khởi tạo bằng một trong hai đối tượng này.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`category: MediaFileCategory | undefined`}),` — trả về giá trị enum danh mục tệp (ví dụ: `,c.jsx(n.code,{children:`'image'`}),`, `,c.jsx(n.code,{children:`'video'`}),`, `,c.jsx(n.code,{children:`'document'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string`}),` — trả về phần mở rộng tệp viết thường đã được chuẩn hóa không có dấu chấm (ví dụ: `,c.jsx(n.code,{children:`'png'`}),`, `,c.jsx(n.code,{children:`'pdf'`}),`). `,c.jsx(n.strong,{children:`Lưu ý:`}),` nếu được khởi tạo bằng mã loại hoặc danh mục đơn giản không có dấu chấm (ví dụ: `,c.jsx(n.code,{children:`'archive'`}),` hoặc `,c.jsx(n.code,{children:`'file'`}),`), mã này được giữ lại trong `,c.jsx(n.code,{children:`extension`}),` để tương thích ngược (đối với đường dẫn không có phần mở rộng, liên kết như `,c.jsx(n.code,{children:`https://example.com/download`}),` hoặc kiểu MIME danh mục như `,c.jsx(n.code,{children:`audio/*`}),`, trả về chuỗi rỗng `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extensions: string[] | undefined`}),` — trả về danh sách các phần mở rộng được hỗ trợ liên kết với định dạng tệp (đối với các định dạng tiêu chuẩn, tất cả phần mở rộng trong danh mục như `,c.jsx(n.code,{children:`['docx', 'dotx']`}),`; đối với mã đơn giản không có dấu chấm, `,c.jsx(n.code,{children:`[extension]`}),`; đối với liên kết và đường dẫn không có phần mở rộng, trả về `,c.jsx(n.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file: File | undefined`}),` — trả về đối tượng `,c.jsx(n.code,{children:`File`}),` của trình duyệt nếu thực thể được khởi tạo bằng đối tượng File.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group: MediaFileGroup | undefined`}),` — trả về nhóm phân loại của phần tử tệp (`,c.jsx(n.code,{children:`neutral`}),`, `,c.jsx(n.code,{children:`category`}),`, `,c.jsx(n.code,{children:`standard`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon: string`}),` — trả về chuỗi mã SVG của biểu tượng đã được phân giải.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: MediaFileItem`}),` — trả về mục siêu dữ liệu hoàn chỉnh từ danh mục tệp (mặc định trả về mục tệp trung tính nếu không tìm thấy).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime: string | undefined`}),` — trả về kiểu MIME được phát hiện hoặc được chỉ định rõ ràng ở dạng chữ thường chuẩn hóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — trả về tên tệp đầy đủ được trích xuất từ đường dẫn hoặc URL (đã loại bỏ query parameter, hash fragment và giải mã ký tự phần trăm URL một cách an toàn).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`kiểm-tra-danh-mục-và-phân-loại`,children:`Kiểm tra danh mục và phân loại`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isArchive(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu tệp thuộc danh mục lưu trữ (`,c.jsx(n.code,{children:`zip`}),`, `,c.jsx(n.code,{children:`rar`}),`, `,c.jsx(n.code,{children:`7z`}),`, `,c.jsx(n.code,{children:`tar`}),`, `,c.jsx(n.code,{children:`gz`}),`, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isAudio(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu tệp thuộc danh mục âm thanh (`,c.jsx(n.code,{children:`mp3`}),`, `,c.jsx(n.code,{children:`wav`}),`, `,c.jsx(n.code,{children:`flac`}),`, `,c.jsx(n.code,{children:`aac`}),`, `,c.jsx(n.code,{children:`ogg`}),`, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isBlobUrl(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu đầu vào là một Blob URL (`,c.jsx(n.code,{children:`blob:...`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isCategoryGroup(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu tệp đại diện cho biểu tượng trung tính cấp danh mục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isCode(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu tệp là mã nguồn hoặc tệp dữ liệu (`,c.jsx(n.code,{children:`ts`}),`, `,c.jsx(n.code,{children:`js`}),`, `,c.jsx(n.code,{children:`json`}),`, `,c.jsx(n.code,{children:`html`}),`, `,c.jsx(n.code,{children:`css`}),`, `,c.jsx(n.code,{children:`py`}),`, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isConfig(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu tệp là tệp cấu hình (`,c.jsx(n.code,{children:`ini`}),`, `,c.jsx(n.code,{children:`env`}),`, `,c.jsx(n.code,{children:`conf`}),`, `,c.jsx(n.code,{children:`xml`}),`, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDatabase(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu tệp là tệp cơ sở dữ liệu (`,c.jsx(n.code,{children:`sql`}),`, `,c.jsx(n.code,{children:`db`}),`, `,c.jsx(n.code,{children:`sqlite`}),`, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDataUrl(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu đầu vào là một Data URL nội tuyến (`,c.jsx(n.code,{children:`data:...`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDocument(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu tệp là tài liệu văn bản (`,c.jsx(n.code,{children:`pdf`}),`, `,c.jsx(n.code,{children:`doc`}),`, `,c.jsx(n.code,{children:`docx`}),`, `,c.jsx(n.code,{children:`odt`}),`, `,c.jsx(n.code,{children:`rtf`}),`, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isExecutable(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu tệp là tệp thực thi hoặc bộ cài đặt (`,c.jsx(n.code,{children:`exe`}),`, `,c.jsx(n.code,{children:`dmg`}),`, `,c.jsx(n.code,{children:`apk`}),`, `,c.jsx(n.code,{children:`app`}),`, `,c.jsx(n.code,{children:`iso`}),`, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFolder(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu mục tệp đại diện cho thư mục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFont(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu tệp là tệp phông chữ (`,c.jsx(n.code,{children:`ttf`}),`, `,c.jsx(n.code,{children:`otf`}),`, `,c.jsx(n.code,{children:`woff`}),`, `,c.jsx(n.code,{children:`woff2`}),`, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isImage(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu tệp là hình ảnh raster/bitmap (`,c.jsx(n.code,{children:`png`}),`, `,c.jsx(n.code,{children:`jpg`}),`, `,c.jsx(n.code,{children:`jpeg`}),`, `,c.jsx(n.code,{children:`gif`}),`, `,c.jsx(n.code,{children:`webp`}),`, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isNeutral(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu tệp đại diện cho biểu tượng tệp trung tính mặc định chung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isPresentation(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu tệp là bài thuyết trình (`,c.jsx(n.code,{children:`ppt`}),`, `,c.jsx(n.code,{children:`pptx`}),`, `,c.jsx(n.code,{children:`odp`}),`, `,c.jsx(n.code,{children:`presentation`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isStandard(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu tệp đại diện cho định dạng hoặc phần mở rộng tệp tiêu chuẩn cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSystem(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu tệp là tệp hệ thống.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTable(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu tệp là bảng tính hoặc dữ liệu dạng bảng (`,c.jsx(n.code,{children:`xls`}),`, `,c.jsx(n.code,{children:`xlsx`}),`, `,c.jsx(n.code,{children:`csv`}),`, `,c.jsx(n.code,{children:`ods`}),`, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isText(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu tệp là tệp văn bản thuần túy hoặc markdown (`,c.jsx(n.code,{children:`txt`}),`, `,c.jsx(n.code,{children:`md`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isUrl(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu đầu vào là một URL từ xa với giao thức HTTP hoặc HTTPS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isVector(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu tệp là đồ họa vector (`,c.jsx(n.code,{children:`svg`}),`, `,c.jsx(n.code,{children:`ai`}),`, `,c.jsx(n.code,{children:`eps`}),`, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isVideo(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu tệp là video (`,c.jsx(n.code,{children:`mp4`}),`, `,c.jsx(n.code,{children:`webm`}),`, `,c.jsx(n.code,{children:`mkv`}),`, `,c.jsx(n.code,{children:`avi`}),`, `,c.jsx(n.code,{children:`mov`}),`, v.v.).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`quản-lý-trạng-thái`,children:`Quản lý trạng thái`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — xóa toàn bộ bộ đệm đã tính toán (tên, phần mở rộng, MIME, mục siêu dữ liệu) và trả về đối tượng hiện tại để gọi chuỗi.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`mediafilecategory`,children:`MediaFileCategory`}),`
`,c.jsxs(n.p,{children:[`Enum đại diện cho các danh mục tệp: `,c.jsx(n.code,{children:`archive`}),`, `,c.jsx(n.code,{children:`audio`}),`, `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`config`}),`, `,c.jsx(n.code,{children:`database`}),`, `,c.jsx(n.code,{children:`document`}),`, `,c.jsx(n.code,{children:`executable`}),`, `,c.jsx(n.code,{children:`folder`}),`, `,c.jsx(n.code,{children:`font`}),`, `,c.jsx(n.code,{children:`image`}),`, `,c.jsx(n.code,{children:`presentation`}),`, `,c.jsx(n.code,{children:`system`}),`, `,c.jsx(n.code,{children:`table`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`vector`}),`, `,c.jsx(n.code,{children:`video`}),`.`]}),`
`,c.jsx(n.h3,{id:`mediafilegroup`,children:`MediaFileGroup`}),`
`,c.jsxs(n.p,{children:[`Enum đại diện cho các nhóm phân loại phần tử tệp: `,c.jsx(n.code,{children:`neutral`}),`, `,c.jsx(n.code,{children:`category`}),`, `,c.jsx(n.code,{children:`standard`}),`.`]}),`
`,c.jsx(n.h3,{id:`mediafileitem`,children:`MediaFileItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — mã tệp duy nhất hoặc phần mở rộng chính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — tên hiển thị trực quan của định dạng tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extensions?: string[]`}),` — danh sách các phần mở rộng tệp được hỗ trợ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime?: string`}),` — kiểu MIME tương ứng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon?: string`}),` — chuỗi mã SVG biểu tượng đã được giải quyết hoặc liên kết URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`category?: MediaFileCategoryValue`}),` — giá trị enum danh mục tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: MediaFileGroupValue`}),` — giá trị enum nhóm phân loại phần tử.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFile, MediaFileCategory } from '@dxtmisha/media'

const file = new MediaFile('https://domain.com/downloads/invoice.2026.pdf?download=true#top')

console.log(file.name) // 'invoice.2026.pdf'
console.log(file.baseName) // 'invoice.2026'
console.log(file.extension) // 'pdf'
console.log(file.category) // MediaFileCategory.document
console.log(file.isDocument()) // true
console.log(file.isImage()) // false

// Chuỗi SVG biểu tượng sẵn sàng để hiển thị
const svgString = file.icon
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};