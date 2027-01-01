import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/media/Classes/MediaFile - Quản lý siêu dữ liệu và biểu tượng tệp`}),`
`,c.jsx(t.h1,{id:`lớp-mediafile`,children:`Lớp MediaFile`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`MediaFile`}),` là một tiện ích gọn nhẹ được thiết kế để phân tích đường dẫn tệp, URL, tên tệp, mã loại tệp và đối tượng `,c.jsx(t.code,{children:`File`}),`. Lớp này hỗ trợ phân giải biểu tượng SVG của tệp, trích xuất phần mở rộng và tên cơ sở, đồng thời phân loại tệp thành các danh mục (hình ảnh, video, tài liệu, lưu trữ, v.v.) dựa trên `,c.jsx(t.code,{children:`MediaFiles`}),` và `,c.jsx(t.code,{children:`MediaFileIcon`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân tích cú pháp tệp toàn diện`}),` — xử lý liền mạch đối tượng `,c.jsx(t.code,{children:`File`}),`, URL đầy đủ có tham số truy vấn và đoạn mã hash, đường dẫn tuyệt đối/tương đối, tên tệp, phần mở rộng có dấu chấm (`,c.jsx(t.code,{children:`.png`}),`) và mã loại thuần túy (`,c.jsx(t.code,{children:`png`}),`, `,c.jsx(t.code,{children:`pdf`}),`, `,c.jsx(t.code,{children:`7z`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân giải biểu tượng SVG`}),` — ánh xạ trực tiếp từ thư viện tích hợp hơn 85 biểu tượng tệp vector, tự động dự phòng về biểu tượng danh mục hoặc biểu tượng trung tính mặc định chung khi không nhận diện được định dạng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ biểu tượng tùy chỉnh`}),` — tự động áp dụng các biểu tượng SVG tùy chỉnh đã được đăng ký trong `,c.jsx(t.code,{children:`MediaFileIcon`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân loại danh mục và kiểm tra định dạng`}),` — xác định ngay lập tức danh mục tệp và cung cấp các hàm logic hỗ trợ (`,c.jsx(t.code,{children:`isImage`}),`, `,c.jsx(t.code,{children:`isVideo`}),`, `,c.jsx(t.code,{children:`isDocument`}),`, `,c.jsx(t.code,{children:`isStandard`}),`, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Không có phụ thuộc runtime`}),` — hoàn toàn dựa trên xử lý chuỗi và tra cứu danh mục, an toàn cho môi trường SSR và isomorphic.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Tạo một thực thể bằng cách cung cấp đối tượng `,c.jsx(t.code,{children:`File`}),`, liên kết tệp, URL, tên tệp hoặc mã loại tệp, kèm theo tham số MIME type tùy chọn:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaFile } from '@dxtmisha/media'

// Từ URL đầy đủ
const fileFromUrl = new MediaFile('https://example.com/assets/report.pdf?v=2#page=1')

// Từ tên tệp
const fileFromName = new MediaFile('archive.tar.gz')

// Từ phần mở rộng hoặc mã loại
const fileFromCode = new MediaFile('png')

// Từ đối tượng File trong trình duyệt
const fileFromInput = new MediaFile(uploadedFile)
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`thuộc-tính-và-đặc-tính-tệp`,children:`Thuộc tính và đặc tính tệp`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseName: string`}),` — trả về tên tệp không bao gồm phần mở rộng (ví dụ: `,c.jsx(t.code,{children:`'archive.tar'`}),` cho `,c.jsx(t.code,{children:`'archive.tar.gz'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`blob: Blob | undefined`}),` — trả về đối tượng `,c.jsx(t.code,{children:`Blob`}),` hoặc `,c.jsx(t.code,{children:`File`}),` gốc nếu thực thể được khởi tạo bằng một trong hai đối tượng này.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`category: MediaFileCategory | undefined`}),` — trả về giá trị enum danh mục tệp (ví dụ: `,c.jsx(t.code,{children:`'image'`}),`, `,c.jsx(t.code,{children:`'video'`}),`, `,c.jsx(t.code,{children:`'document'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extension: string`}),` — trả về phần mở rộng tệp viết thường đã được chuẩn hóa không có dấu chấm (ví dụ: `,c.jsx(t.code,{children:`'png'`}),`, `,c.jsx(t.code,{children:`'pdf'`}),`). `,c.jsx(t.strong,{children:`Lưu ý:`}),` nếu được khởi tạo bằng mã loại hoặc danh mục đơn giản không có dấu chấm (ví dụ: `,c.jsx(t.code,{children:`'archive'`}),` hoặc `,c.jsx(t.code,{children:`'file'`}),`), mã này được giữ lại trong `,c.jsx(t.code,{children:`extension`}),` để tương thích ngược (đối với đường dẫn không có phần mở rộng, liên kết như `,c.jsx(t.code,{children:`https://example.com/download`}),` hoặc kiểu MIME danh mục như `,c.jsx(t.code,{children:`audio/*`}),`, trả về chuỗi rỗng `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extensions: string[] | undefined`}),` — trả về danh sách các phần mở rộng được hỗ trợ liên kết với định dạng tệp (đối với các định dạng tiêu chuẩn, tất cả phần mở rộng trong danh mục như `,c.jsx(t.code,{children:`['docx', 'dotx']`}),`; đối với mã đơn giản không có dấu chấm, `,c.jsx(t.code,{children:`[extension]`}),`; đối với liên kết và đường dẫn không có phần mở rộng, trả về `,c.jsx(t.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file: File | undefined`}),` — trả về đối tượng `,c.jsx(t.code,{children:`File`}),` của trình duyệt nếu thực thể được khởi tạo bằng đối tượng File.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group: MediaFileGroup | undefined`}),` — trả về nhóm phân loại của phần tử tệp (`,c.jsx(t.code,{children:`neutral`}),`, `,c.jsx(t.code,{children:`category`}),`, `,c.jsx(t.code,{children:`standard`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon: string`}),` — trả về chuỗi mã SVG của biểu tượng đã được phân giải.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: MediaFileItem`}),` — trả về mục siêu dữ liệu hoàn chỉnh từ danh mục tệp (mặc định trả về mục tệp trung tính nếu không tìm thấy).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime: string | undefined`}),` — trả về kiểu MIME được phát hiện hoặc được chỉ định rõ ràng ở dạng chữ thường chuẩn hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — trả về tên tệp đầy đủ được trích xuất từ đường dẫn hoặc URL (đã loại bỏ query parameter, hash fragment và giải mã ký tự phần trăm URL một cách an toàn).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`kiểm-tra-danh-mục-và-phân-loại`,children:`Kiểm tra danh mục và phân loại`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isArchive(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu tệp thuộc danh mục lưu trữ (`,c.jsx(t.code,{children:`zip`}),`, `,c.jsx(t.code,{children:`rar`}),`, `,c.jsx(t.code,{children:`7z`}),`, `,c.jsx(t.code,{children:`tar`}),`, `,c.jsx(t.code,{children:`gz`}),`, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isAudio(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu tệp thuộc danh mục âm thanh (`,c.jsx(t.code,{children:`mp3`}),`, `,c.jsx(t.code,{children:`wav`}),`, `,c.jsx(t.code,{children:`flac`}),`, `,c.jsx(t.code,{children:`aac`}),`, `,c.jsx(t.code,{children:`ogg`}),`, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isBlobUrl(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu đầu vào là một Blob URL (`,c.jsx(t.code,{children:`blob:...`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isCategoryGroup(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu tệp đại diện cho biểu tượng trung tính cấp danh mục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isCode(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu tệp là mã nguồn hoặc tệp dữ liệu (`,c.jsx(t.code,{children:`ts`}),`, `,c.jsx(t.code,{children:`js`}),`, `,c.jsx(t.code,{children:`json`}),`, `,c.jsx(t.code,{children:`html`}),`, `,c.jsx(t.code,{children:`css`}),`, `,c.jsx(t.code,{children:`py`}),`, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isConfig(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu tệp là tệp cấu hình (`,c.jsx(t.code,{children:`ini`}),`, `,c.jsx(t.code,{children:`env`}),`, `,c.jsx(t.code,{children:`conf`}),`, `,c.jsx(t.code,{children:`xml`}),`, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDatabase(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu tệp là tệp cơ sở dữ liệu (`,c.jsx(t.code,{children:`sql`}),`, `,c.jsx(t.code,{children:`db`}),`, `,c.jsx(t.code,{children:`sqlite`}),`, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDataUrl(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu đầu vào là một Data URL nội tuyến (`,c.jsx(t.code,{children:`data:...`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDocument(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu tệp là tài liệu văn bản (`,c.jsx(t.code,{children:`pdf`}),`, `,c.jsx(t.code,{children:`doc`}),`, `,c.jsx(t.code,{children:`docx`}),`, `,c.jsx(t.code,{children:`odt`}),`, `,c.jsx(t.code,{children:`rtf`}),`, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isExecutable(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu tệp là tệp thực thi hoặc bộ cài đặt (`,c.jsx(t.code,{children:`exe`}),`, `,c.jsx(t.code,{children:`dmg`}),`, `,c.jsx(t.code,{children:`apk`}),`, `,c.jsx(t.code,{children:`app`}),`, `,c.jsx(t.code,{children:`iso`}),`, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFolder(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu mục tệp đại diện cho thư mục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFont(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu tệp là tệp phông chữ (`,c.jsx(t.code,{children:`ttf`}),`, `,c.jsx(t.code,{children:`otf`}),`, `,c.jsx(t.code,{children:`woff`}),`, `,c.jsx(t.code,{children:`woff2`}),`, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isImage(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu tệp là hình ảnh raster/bitmap (`,c.jsx(t.code,{children:`png`}),`, `,c.jsx(t.code,{children:`jpg`}),`, `,c.jsx(t.code,{children:`jpeg`}),`, `,c.jsx(t.code,{children:`gif`}),`, `,c.jsx(t.code,{children:`webp`}),`, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isNeutral(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu tệp đại diện cho biểu tượng tệp trung tính mặc định chung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isPresentation(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu tệp là bài thuyết trình (`,c.jsx(t.code,{children:`ppt`}),`, `,c.jsx(t.code,{children:`pptx`}),`, `,c.jsx(t.code,{children:`odp`}),`, `,c.jsx(t.code,{children:`presentation`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isStandard(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu tệp đại diện cho định dạng hoặc phần mở rộng tệp tiêu chuẩn cụ thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSystem(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu tệp là tệp hệ thống.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isTable(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu tệp là bảng tính hoặc dữ liệu dạng bảng (`,c.jsx(t.code,{children:`xls`}),`, `,c.jsx(t.code,{children:`xlsx`}),`, `,c.jsx(t.code,{children:`csv`}),`, `,c.jsx(t.code,{children:`ods`}),`, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isText(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu tệp là tệp văn bản thuần túy hoặc markdown (`,c.jsx(t.code,{children:`txt`}),`, `,c.jsx(t.code,{children:`md`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isUrl(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu đầu vào là một URL từ xa với giao thức HTTP hoặc HTTPS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isVector(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu tệp là đồ họa vector (`,c.jsx(t.code,{children:`svg`}),`, `,c.jsx(t.code,{children:`ai`}),`, `,c.jsx(t.code,{children:`eps`}),`, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isVideo(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu tệp là video (`,c.jsx(t.code,{children:`mp4`}),`, `,c.jsx(t.code,{children:`webm`}),`, `,c.jsx(t.code,{children:`mkv`}),`, `,c.jsx(t.code,{children:`avi`}),`, `,c.jsx(t.code,{children:`mov`}),`, v.v.).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`quản-lý-trạng-thái`,children:`Quản lý trạng thái`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — xóa toàn bộ bộ đệm đã tính toán (tên, phần mở rộng, MIME, mục siêu dữ liệu) và trả về đối tượng hiện tại để gọi chuỗi.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`mediafilecategory`,children:`MediaFileCategory`}),`
`,c.jsxs(t.p,{children:[`Enum đại diện cho các danh mục tệp: `,c.jsx(t.code,{children:`archive`}),`, `,c.jsx(t.code,{children:`audio`}),`, `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`config`}),`, `,c.jsx(t.code,{children:`database`}),`, `,c.jsx(t.code,{children:`document`}),`, `,c.jsx(t.code,{children:`executable`}),`, `,c.jsx(t.code,{children:`folder`}),`, `,c.jsx(t.code,{children:`font`}),`, `,c.jsx(t.code,{children:`image`}),`, `,c.jsx(t.code,{children:`presentation`}),`, `,c.jsx(t.code,{children:`system`}),`, `,c.jsx(t.code,{children:`table`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`vector`}),`, `,c.jsx(t.code,{children:`video`}),`.`]}),`
`,c.jsx(t.h3,{id:`mediafilegroup`,children:`MediaFileGroup`}),`
`,c.jsxs(t.p,{children:[`Enum đại diện cho các nhóm phân loại phần tử tệp: `,c.jsx(t.code,{children:`neutral`}),`, `,c.jsx(t.code,{children:`category`}),`, `,c.jsx(t.code,{children:`standard`}),`.`]}),`
`,c.jsx(t.h3,{id:`mediafileitem`,children:`MediaFileItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — mã tệp duy nhất hoặc phần mở rộng chính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — tên hiển thị trực quan của định dạng tệp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extensions?: string[]`}),` — danh sách các phần mở rộng tệp được hỗ trợ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime?: string`}),` — kiểu MIME tương ứng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon?: string`}),` — chuỗi mã SVG biểu tượng đã được giải quyết hoặc liên kết URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`category?: MediaFileCategoryValue`}),` — giá trị enum danh mục tệp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: MediaFileGroupValue`}),` — giá trị enum nhóm phân loại phần tử.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaFile, MediaFileCategory } from '@dxtmisha/media'

const file = new MediaFile('https://domain.com/downloads/invoice.2026.pdf?download=true#top')

console.log(file.name) // 'invoice.2026.pdf'
console.log(file.baseName) // 'invoice.2026'
console.log(file.extension) // 'pdf'
console.log(file.category) // MediaFileCategory.document
console.log(file.isDocument()) // true
console.log(file.isImage()) // false

// Chuỗi SVG biểu tượng sẵn sàng để hiển thị
const svgString = file.icon
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};