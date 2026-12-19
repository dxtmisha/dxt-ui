import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsFile - Thao tác lưu trữ tệp (Static)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsfile`,children:`Lớp CmsFile`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsFile`}),` là `,c.jsx(n.strong,{children:`Lớp tiện ích tĩnh`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` dùng để quản lý các thao tác với tệp (`,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`remove`}),`) cùng khả năng gắn các trình cung cấp lưu trữ bên ngoài (như S3, Cloudflare R2 hoặc ổ đĩa cục bộ). Khác với `,c.jsx(n.code,{children:`CmsPassword`}),`, lớp không có backend lưu trữ tích hợp sẵn: khi chưa cấu hình listener qua `,c.jsx(n.code,{children:`CmsFile.init()`}),`, mọi phương thức đều không tạo tác dụng phụ và trả về giá trị rỗng an toàn (`,c.jsx(n.code,{children:`undefined`}),` hoặc `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mặc định không tác vụ an toàn (no-op)`}),` — trả về `,c.jsx(n.code,{children:`undefined`}),` (`,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`get`}),`) hoặc `,c.jsx(n.code,{children:`false`}),` (`,c.jsx(n.code,{children:`remove`}),`) không phát sinh lỗi khi chưa đăng ký listener bên ngoài.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hỗ trợ gắn provider bên ngoài (`,c.jsx(n.code,{children:`init`}),` / `,c.jsx(n.code,{children:`reset`}),`)`]}),` — cho phép cấu hình độc lập các hàm tải lên, xóa và phân giải URL thông qua `,c.jsx(n.code,{children:`CmsFile.init(addListener, removeListener, getListener)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân nhóm logic tùy chọn`}),` — chuẩn hóa tên nhóm `,c.jsx(n.code,{children:`group`}),` tùy chọn (ví dụ: `,c.jsx(n.code,{children:`'user:avatar'`}),`) bằng cách cắt khoảng trắng hai đầu và chuyển giá trị rỗng/`,c.jsx(n.code,{children:`null`}),` thành `,c.jsx(n.code,{children:`undefined`}),` trước khi truyền cho listener.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ biên đầu vào/đầu ra rỗng`}),` — bỏ qua lời gọi listener khi tham số `,c.jsx(n.code,{children:`file`}),` là `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` hoặc `,c.jsx(n.code,{children:`''`}),` trong khi vẫn giữ nguyên `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`Blob`}),`, `,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`ArrayBuffer`}),`, `,c.jsx(n.code,{children:`ArrayBufferView`}),` và object mô tả, đồng thời chuẩn hóa chuỗi kết quả rỗng/`,c.jsx(n.code,{children:`null`}),` thành `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsx(n.h4,{id:`cmsfileinit`,children:c.jsx(n.code,{children:`CmsFile.init`})}),`
`,c.jsxs(n.p,{children:[`Đăng ký các hàm xử lý bên ngoài tùy chọn cho việc thêm, xóa và lấy tệp. Truyền `,c.jsx(n.code,{children:`undefined`}),` cho bất kỳ listener nào sẽ giữ thao tác đó ở trạng thái không hoạt động (no-op).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addListener?: CmsFileAddListener`}),` — Hàm xử lý đồng bộ hoặc bất đồng bộ tùy chỉnh để thêm hoặc tải tệp lên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeListener?: CmsFileRemoveListener`}),` — Hàm xử lý đồng bộ hoặc bất đồng bộ tùy chỉnh để xóa tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListener?: CmsFileGetListener`}),` — Hàm xử lý đồng bộ hoặc bất đồng bộ tùy chỉnh để lấy đường dẫn hoặc dữ liệu tệp.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`typeof CmsFile`}),` — Tham chiếu lớp `,c.jsx(n.code,{children:`CmsFile`}),` để hỗ trợ gọi chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

CmsFile.init(
  async (file, group) => storage.upload(file, { group }),
  async (file, group) => storage.delete(file, { group }),
  async (file, group) => storage.getPublicUrl(file, { group })
)
`})}),`
`,c.jsx(n.h4,{id:`cmsfilereset`,children:c.jsx(n.code,{children:`CmsFile.reset`})}),`
`,c.jsx(n.p,{children:`Đặt lại toàn bộ các listener tệp tùy chỉnh về trạng thái không hoạt động ban đầu.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

CmsFile.reset()
`})}),`
`,c.jsx(n.h3,{id:`thao-tác-tệp`,children:`Thao tác tệp`}),`
`,c.jsx(n.h4,{id:`cmsfileget`,children:c.jsx(n.code,{children:`CmsFile.get`})}),`
`,c.jsxs(n.p,{children:[`Phân giải URL hoặc mã định danh tệp thông qua `,c.jsx(n.code,{children:`getListener`}),` đã cấu hình. Trả về `,c.jsx(n.code,{children:`undefined`}),` nếu chưa cấu hình listener hoặc tham số `,c.jsx(n.code,{children:`file`}),` rỗng (`,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` hoặc `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file?: unknown`}),` — Mã định danh, đường dẫn hoặc đối tượng mô tả tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Nhóm logic tùy chọn của tệp (ví dụ: `,c.jsx(n.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<string | undefined>`}),` — URL hoặc mã định danh tệp khác rỗng đã phân giải, hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

const avatarUrl = await CmsFile.get('avatars/user-1.png', 'user:avatar')
`})}),`
`,c.jsx(n.h4,{id:`cmsfileadd`,children:c.jsx(n.code,{children:`CmsFile.add`})}),`
`,c.jsxs(n.p,{children:[`Tải lên hoặc lưu tệp thông qua `,c.jsx(n.code,{children:`addListener`}),` đã cấu hình kèm mã nhóm tùy chọn (ví dụ: `,c.jsx(n.code,{children:`'user:avatar'`}),`). Không thực hiện gì và trả về `,c.jsx(n.code,{children:`undefined`}),` nếu chưa cấu hình listener hoặc đầu vào `,c.jsx(n.code,{children:`file`}),` rỗng (`,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` hoặc `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file?: CmsFileValue | null`}),` — Dữ liệu tệp (`,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`Blob`}),`, bộ đệm nhị phân, chuỗi đường dẫn hoặc đối tượng mô tả).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Nhóm logic tùy chọn của tệp (ví dụ: `,c.jsx(n.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<string | undefined>`}),` — URL hoặc mã định danh tệp khác rỗng đã lưu, hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

const storedPath = await CmsFile.add(avatarBlob, 'user:avatar')
`})}),`
`,c.jsx(n.h4,{id:`cmsfileremove`,children:c.jsx(n.code,{children:`CmsFile.remove`})}),`
`,c.jsxs(n.p,{children:[`Xóa tệp đã lưu thông qua `,c.jsx(n.code,{children:`removeListener`}),` đã cấu hình. Không thực hiện gì và trả về `,c.jsx(n.code,{children:`false`}),` nếu chưa cấu hình listener hoặc tham chiếu `,c.jsx(n.code,{children:`file`}),` rỗng (`,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` hoặc `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file?: unknown`}),` — Mã định danh, đường dẫn hoặc đối tượng mô tả tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Nhóm logic tùy chọn của tệp (ví dụ: `,c.jsx(n.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` nếu xóa thành công (hoặc khi `,c.jsx(n.code,{children:`removeListener`}),` trả về `,c.jsx(n.code,{children:`undefined`}),` / `,c.jsx(n.code,{children:`void`}),`), ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

const isRemoved = await CmsFile.remove('avatars/user-1.png', 'user:avatar')
`})}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsfilevalue`,children:c.jsx(n.code,{children:`CmsFileValue`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Blob | File | ArrayBuffer | ArrayBufferView | string | Record<string, unknown>`}),` — Kiểu dữ liệu đầu vào tệp được hỗ trợ cho `,c.jsx(n.code,{children:`CmsFile.add`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsfileaddlistener`,children:c.jsx(n.code,{children:`CmsFileAddListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(file: CmsFileValue, group?: string) => Promise<string | null | undefined> | string | null | undefined`}),` — Chữ ký callback tùy chỉnh để tải lên hoặc lưu tệp.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsfilegetlistener`,children:c.jsx(n.code,{children:`CmsFileGetListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(file: unknown, group?: string) => Promise<string | null | undefined> | string | null | undefined`}),` — Chữ ký callback tùy chỉnh để lấy URL hoặc đường dẫn tệp.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsfileremovelistener`,children:c.jsx(n.code,{children:`CmsFileRemoveListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(file: unknown, group?: string) => Promise<boolean | null | void> | boolean | null | void`}),` — Chữ ký callback tùy chỉnh để xóa tệp đã lưu.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};