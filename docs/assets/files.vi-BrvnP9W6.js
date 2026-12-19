import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/media/1. Biểu tượng tệp`}),`
`,c.jsx(n.h1,{id:`biểu-tượng-tệp-kết-nối-và-tích-hợp`,children:`Biểu tượng tệp: Kết nối và tích hợp`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/media`}),` cung cấp một hệ thống con biểu tượng và siêu dữ liệu tệp độc lập, không phụ thuộc bên ngoài, được tối ưu hóa cho các ứng dụng web hiện đại và hệ thống thiết kế. Gói bao gồm hơn 85 biểu tượng vector SVG, phân loại định dạng tệp tự động và cung cấp nhiều mô hình kết nối linh hoạt từ từ điển biểu tượng đến nhận diện động và ghi đè biểu tượng tùy chỉnh.`]}),`
`,c.jsx(n.h2,{id:`các-cách-tiếp-cận-kết-nối`,children:`Các cách tiếp cận kết nối`}),`
`,c.jsx(n.p,{children:`Tùy theo cấu trúc dự án của bạn, có ba cách chính để kết nối và sử dụng biểu tượng tệp:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Từ điển biểu tượng tệp & Đăng ký (`,c.jsx(n.code,{children:`@dxtmisha/media/files`}),`)`]}),` — truy xuất biểu tượng theo mã từ từ điển `,c.jsx(n.code,{children:`fileIcons`}),` hoặc khởi tạo toàn bộ qua `,c.jsx(n.code,{children:`registerFileIcons()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Nhận diện động qua `,c.jsx(n.code,{children:`MediaFile`})]}),` — lý tưởng cho chức năng tải tệp lên, danh sách tệp đính kèm và bảng dữ liệu khi đường dẫn hoặc đối tượng `,c.jsx(n.code,{children:`File`}),` chỉ có trong runtime.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Sổ đăng ký biểu tượng tùy chỉnh qua `,c.jsx(n.code,{children:`MediaFileIcon`})]}),` — cho phép ứng dụng hoặc giao diện ghi đè các biểu tượng tích hợp sẵn hoặc đăng ký các định dạng độc quyền trên phạm vi toàn cục.`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`module-filests-dxtmishamediafiles`,children:[`Module `,c.jsx(n.code,{children:`files.ts`}),` (`,c.jsx(n.code,{children:`@dxtmisha/media/files`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Module `,c.jsx(n.code,{children:`files.ts`}),` đóng vai trò là nguồn tài nguyên chính của các biểu tượng vector SVG của tệp. Module này cung cấp:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Từ điển `,c.jsx(n.code,{children:`fileIcons`}),` tập hợp tất cả các biểu tượng được lập chỉ mục theo mã định dạng và danh mục.`]}),`
`,c.jsxs(n.li,{children:[`Hàm khởi tạo hàng loạt `,c.jsx(n.code,{children:`registerFileIcons()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lưu ý: Các biểu tượng riêng lẻ không được xuất dưới dạng biến riêng biệt; toàn bộ biểu tượng được truy cập thông qua từ điển `,c.jsx(n.code,{children:`fileIcons`}),` hoặc giải quyết động qua các lớp `,c.jsx(n.code,{children:`MediaFile`}),` / `,c.jsx(n.code,{children:`MediaFiles`}),`.`]}),`
`,c.jsxs(n.h3,{id:`1-hàm-registerfileicons`,children:[`1. Hàm `,c.jsx(n.code,{children:`registerFileIcons()`})]}),`
`,c.jsxs(n.p,{children:[`Hàm `,c.jsx(n.code,{children:`registerFileIcons()`}),` tự động đăng ký tất cả các biểu tượng vector mặc định từ từ điển `,c.jsx(n.code,{children:`fileIcons`}),` vào sổ đăng ký tĩnh `,c.jsx(n.code,{children:`MediaFileIcon`}),` chỉ với một lệnh gọi:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { registerFileIcons } from '@dxtmisha/media/files'

// Đăng ký toàn bộ biểu tượng tệp mặc định vào MediaFileIcon
registerFileIcons()
`})}),`
`,c.jsxs(n.p,{children:[`Sau khi gọi, `,c.jsx(n.code,{children:`MediaFileIcon.get(code)`}),` và `,c.jsx(n.code,{children:`MediaFiles.get(code)`}),` lập tức truy cập được tất cả các biểu tượng vector mặc định trên toàn ứng dụng.`]}),`
`,c.jsxs(n.h3,{id:`2-từ-điển-fileicons`,children:[`2. Từ điển `,c.jsx(n.code,{children:`fileIcons`})]}),`
`,c.jsxs(n.p,{children:[`Đối tượng `,c.jsx(n.code,{children:`fileIcons`}),` là một từ điển có kiểu dữ liệu (`,c.jsx(n.code,{children:`MediaFileIcons`}),`) ánh xạ mã định dạng, danh mục và mã trung tính sang chuỗi mã SVG:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Biểu tượng tệp trung tính mặc định`}),`: `,c.jsx(n.code,{children:`fileIcons['file']`}),` — biểu tượng tệp mặc định chung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Biểu tượng trung tính cấp danh mục`}),`: `,c.jsx(n.code,{children:`fileIcons['archive']`}),`, `,c.jsx(n.code,{children:`fileIcons['audio']`}),`, `,c.jsx(n.code,{children:`fileIcons['code']`}),`, `,c.jsx(n.code,{children:`fileIcons['config']`}),`, `,c.jsx(n.code,{children:`fileIcons['database']`}),`, `,c.jsx(n.code,{children:`fileIcons['document']`}),`, `,c.jsx(n.code,{children:`fileIcons['executable']`}),`, `,c.jsx(n.code,{children:`fileIcons['folder']`}),`, `,c.jsx(n.code,{children:`fileIcons['font']`}),`, `,c.jsx(n.code,{children:`fileIcons['image']`}),`, `,c.jsx(n.code,{children:`fileIcons['presentation']`}),`, `,c.jsx(n.code,{children:`fileIcons['table']`}),`, `,c.jsx(n.code,{children:`fileIcons['text']`}),`, `,c.jsx(n.code,{children:`fileIcons['vector']`}),`, `,c.jsx(n.code,{children:`fileIcons['video']`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định dạng cụ thể`}),`: `,c.jsx(n.code,{children:`fileIcons['7z']`}),`, `,c.jsx(n.code,{children:`fileIcons['pdf']`}),`, `,c.jsx(n.code,{children:`fileIcons['docx']`}),`, `,c.jsx(n.code,{children:`fileIcons['png']`}),`, `,c.jsx(n.code,{children:`fileIcons['zip']`}),`, `,c.jsx(n.code,{children:`fileIcons['xlsx']`}),` và hơn 70 định dạng khác.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { fileIcons } from '@dxtmisha/media/files'

// Truy cập trực tiếp qua mã định dạng hoặc danh mục
const pdfSvg = fileIcons['pdf']
const documentCategorySvg = fileIcons['document']
const defaultFileSvg = fileIcons['file']
`})}),`
`,c.jsx(n.p,{children:`Trong template Vue 3:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<template>
  <div class="file-item">
    <span class="file-icon" v-html="fileIcons['pdf']" />
    <span class="file-name">Bao_Cao_Tai_Chinh.pdf</span>
  </div>
</template>

<script setup lang="ts">
import { fileIcons } from '@dxtmisha/media/files'
<\/script>
`})}),`
`,c.jsxs(n.h2,{id:`nhận-diện-động-qua-mediafile`,children:[`Nhận diện động qua `,c.jsx(n.code,{children:`MediaFile`})]}),`
`,c.jsxs(n.p,{children:[`Khi xử lý tệp do người dùng tải lên, liên kết từ xa hoặc bản ghi từ máy chủ, hãy sử dụng lớp `,c.jsx(n.code,{children:`MediaFile`}),`. Lớp này phân tích tên tệp, đường dẫn và đối tượng `,c.jsx(n.code,{children:`File`}),` để tự động xác định phần mở rộng, danh mục và biểu tượng SVG tương ứng:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFile, MediaFileCategory } from '@dxtmisha/media'

// Từ URL từ xa có tham số truy vấn và đoạn mã hash
const remoteFile = new MediaFile('https://cdn.example.com/docs/spec.2026.docx?v=3#summary')

console.log(remoteFile.name)        // 'spec.2026.docx'
console.log(remoteFile.baseName)    // 'spec.2026'
console.log(remoteFile.extension)   // 'docx'
console.log(remoteFile.category)    // MediaFileCategory.document
console.log(remoteFile.isDocument()) // true

// Chuỗi mã SVG biểu tượng đã được giải quyết (dùng biểu tượng tùy chỉnh nếu có, hoặc SVG mặc định)
const svgMarkup = remoteFile.icon
`})}),`
`,c.jsxs(n.h3,{id:`hỗ-trợ-đối-tượng-file-của-trình-duyệt`,children:[`Hỗ trợ đối tượng `,c.jsx(n.code,{children:`File`}),` của trình duyệt`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`MediaFile`}),` nhận diện tự nhiên các đối tượng `,c.jsx(n.code,{children:`File`}),` chuẩn của trình duyệt (ví dụ từ `,c.jsx(n.code,{children:`<input type="file">`}),` hoặc vùng kéo thả Dropzone):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`function handleFileUpload(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]

  if (file) {
    const media = new MediaFile(file)

    console.log(media.name)        // Tên tệp từ trình duyệt
    console.log(media.mime)        // MIME type chuẩn (ví dụ: 'image/png')
    console.log(media.isImage())   // true
    console.log(media.icon)        // Mã SVG biểu tượng vector
  }
}
`})}),`
`,c.jsxs(n.h2,{id:`đăng-ký-biểu-tượng-tùy-chỉnh-với-mediafileicon`,children:[`Đăng ký biểu tượng tùy chỉnh với `,c.jsx(n.code,{children:`MediaFileIcon`})]}),`
`,c.jsxs(n.p,{children:[`Nếu dự án yêu cầu bộ biểu tượng riêng theo nhận diện thương hiệu hoặc cần hỗ trợ định dạng tệp chuyên biệt, bạn có thể đăng ký toàn cục bằng `,c.jsx(n.code,{children:`MediaFileIcon`}),`.`]}),`
`,c.jsx(n.h3,{id:`đăng-ký-một-biểu-tượng-đơn-lẻ`,children:`Đăng ký một biểu tượng đơn lẻ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFileIcon } from '@dxtmisha/media'

// Đăng ký biểu tượng SVG cho một phần mở rộng hoặc mã định dạng
MediaFileIcon.add('fig', '<svg viewBox="0 0 24 24"><path d="..."/></svg>')

// Kiểm tra và lấy biểu tượng tùy chỉnh
if (MediaFileIcon.has('fig')) {
  console.log(MediaFileIcon.get('fig'))
}
`})}),`
`,c.jsx(n.h3,{id:`đăng-ký-hàng-loạt-biểu-tượng`,children:`Đăng ký hàng loạt biểu tượng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFileIcon } from '@dxtmisha/media'

MediaFileIcon.addList({
  sketch: '<svg class="custom-sketch">...</svg>',
  blender: '<svg class="custom-blend">...</svg>',
  cad: '<svg class="custom-cad">...</svg>'
})
`})}),`
`,c.jsxs(n.p,{children:[`Sau khi đăng ký, bất kỳ lệnh gọi `,c.jsx(n.code,{children:`new MediaFile('design.sketch').icon`}),` hoặc `,c.jsx(n.code,{children:`MediaFiles.get('sketch')`}),` nào cũng sẽ tự động trả về biểu tượng SVG tùy chỉnh của bạn.`]}),`
`,c.jsxs(n.h2,{id:`tra-cứu-danh-mục-qua-mediafiles`,children:[`Tra cứu danh mục qua `,c.jsx(n.code,{children:`MediaFiles`})]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`MediaFiles`}),` cung cấp các phương thức tĩnh để kiểm tra danh mục định dạng tệp tích hợp sẵn mà không cần tạo thực thể:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFiles, MediaFileCategory } from '@dxtmisha/media'

// Kiểm tra xem chuỗi có phải là đường dẫn hoặc liên kết hay không
MediaFiles.isLink('https://example.com/asset.zip') // true
MediaFiles.isLink('archive.zip')                   // false

// Lấy thông tin cấu hình theo phần mở rộng
const item = MediaFiles.get('xlsx')
console.log(item.name)       // 'Excel'
console.log(item.category)   // 'table'
console.log(item.extensions) // ['xls', 'xlsx']

// Lấy biểu tượng trung tính của danh mục (ví dụ cho ảnh hoặc bảng chưa rõ định dạng)
const categoryNeutral = MediaFiles.getByCategory(MediaFileCategory.image)

// Biểu tượng trung tính mặc định chung
const defaultNeutral = MediaFiles.getNeutral()
`})}),`
`,c.jsxs(n.h2,{id:`tích-hợp-với-dxtmishafunctional-basic-icons`,children:[`Tích hợp với `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),` (`,c.jsx(n.code,{children:`Icons`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Bạn có thể đăng ký biểu tượng tệp vào sổ đăng ký `,c.jsx(n.code,{children:`Icons`}),` toàn cục để sử dụng thống nhất trên tất cả các thành phần giao diện:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Icons } from '@dxtmisha/functional-basic'
import { fileIcons } from '@dxtmisha/media/files'

// Đăng ký vào kho biểu tượng toàn cục từ từ điển fileIcons
Icons.add('file-pdf', fileIcons['pdf'])
Icons.add('file-zip', fileIcons['zip'])

// Truy xuất ở bất kỳ đâu trong ứng dụng
const iconSvg = await Icons.get('file-pdf')
`})}),`
`,c.jsx(n.h2,{id:`danh-mục-tệp-được-hỗ-trợ`,children:`Danh mục tệp được hỗ trợ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Archive (`,c.jsx(n.code,{children:`archive`}),`)`]}),` — `,c.jsx(n.code,{children:`zip`}),`, `,c.jsx(n.code,{children:`rar`}),`, `,c.jsx(n.code,{children:`7z`}),`, `,c.jsx(n.code,{children:`tar`}),`, `,c.jsx(n.code,{children:`gz`}),`, `,c.jsx(n.code,{children:`iso`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Audio (`,c.jsx(n.code,{children:`audio`}),`)`]}),` — `,c.jsx(n.code,{children:`mp3`}),`, `,c.jsx(n.code,{children:`wav`}),`, `,c.jsx(n.code,{children:`flac`}),`, `,c.jsx(n.code,{children:`aac`}),`, `,c.jsx(n.code,{children:`ogg`}),`, `,c.jsx(n.code,{children:`m4a`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Code (`,c.jsx(n.code,{children:`code`}),`)`]}),` — `,c.jsx(n.code,{children:`ts`}),`, `,c.jsx(n.code,{children:`js`}),`, `,c.jsx(n.code,{children:`json`}),`, `,c.jsx(n.code,{children:`html`}),`, `,c.jsx(n.code,{children:`css`}),`, `,c.jsx(n.code,{children:`py`}),`, `,c.jsx(n.code,{children:`cpp`}),`, `,c.jsx(n.code,{children:`php`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Document (`,c.jsx(n.code,{children:`document`}),`)`]}),` — `,c.jsx(n.code,{children:`pdf`}),`, `,c.jsx(n.code,{children:`doc`}),`, `,c.jsx(n.code,{children:`docx`}),`, `,c.jsx(n.code,{children:`odt`}),`, `,c.jsx(n.code,{children:`rtf`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Image (`,c.jsx(n.code,{children:`image`}),`)`]}),` — `,c.jsx(n.code,{children:`png`}),`, `,c.jsx(n.code,{children:`jpg`}),`, `,c.jsx(n.code,{children:`jpeg`}),`, `,c.jsx(n.code,{children:`gif`}),`, `,c.jsx(n.code,{children:`svg`}),`, `,c.jsx(n.code,{children:`webp`}),`, `,c.jsx(n.code,{children:`bmp`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Presentation (`,c.jsx(n.code,{children:`presentation`}),`)`]}),` — `,c.jsx(n.code,{children:`ppt`}),`, `,c.jsx(n.code,{children:`pptx`}),`, `,c.jsx(n.code,{children:`odp`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Table (`,c.jsx(n.code,{children:`table`}),`)`]}),` — `,c.jsx(n.code,{children:`xls`}),`, `,c.jsx(n.code,{children:`xlsx`}),`, `,c.jsx(n.code,{children:`csv`}),`, `,c.jsx(n.code,{children:`ods`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Video (`,c.jsx(n.code,{children:`video`}),`)`]}),` — `,c.jsx(n.code,{children:`mp4`}),`, `,c.jsx(n.code,{children:`webm`}),`, `,c.jsx(n.code,{children:`mkv`}),`, `,c.jsx(n.code,{children:`avi`}),`, `,c.jsx(n.code,{children:`mov`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`System (`,c.jsx(n.code,{children:`system`}),`)`]}),` — `,c.jsx(n.code,{children:`exe`}),`, `,c.jsx(n.code,{children:`apk`}),`, `,c.jsx(n.code,{children:`dmg`}),`, `,c.jsx(n.code,{children:`app`})]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};