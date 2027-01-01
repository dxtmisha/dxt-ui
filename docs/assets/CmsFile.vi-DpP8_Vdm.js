import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsFile - Thao tác lưu trữ tệp (Static)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsfile`,children:`Lớp CmsFile`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsFile`}),` là `,c.jsx(t.strong,{children:`Lớp tiện ích tĩnh`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` dùng để quản lý các thao tác với tệp (`,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`remove`}),`) cùng khả năng gắn các trình cung cấp lưu trữ bên ngoài (như S3, Cloudflare R2 hoặc ổ đĩa cục bộ). Khác với `,c.jsx(t.code,{children:`CmsPassword`}),`, lớp không có backend lưu trữ tích hợp sẵn: khi chưa cấu hình listener qua `,c.jsx(t.code,{children:`CmsFile.init()`}),`, mọi phương thức đều không tạo tác dụng phụ và trả về giá trị rỗng an toàn (`,c.jsx(t.code,{children:`undefined`}),` hoặc `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mặc định không tác vụ an toàn (no-op)`}),` — trả về `,c.jsx(t.code,{children:`undefined`}),` (`,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`get`}),`) hoặc `,c.jsx(t.code,{children:`false`}),` (`,c.jsx(t.code,{children:`remove`}),`) không phát sinh lỗi khi chưa đăng ký listener bên ngoài.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Hỗ trợ gắn provider bên ngoài (`,c.jsx(t.code,{children:`init`}),` / `,c.jsx(t.code,{children:`reset`}),`)`]}),` — cho phép cấu hình độc lập các hàm tải lên, xóa và phân giải URL thông qua `,c.jsx(t.code,{children:`CmsFile.init(addListener, removeListener, getListener)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân nhóm logic tùy chọn`}),` — chuẩn hóa tên nhóm `,c.jsx(t.code,{children:`group`}),` tùy chọn (ví dụ: `,c.jsx(t.code,{children:`'user:avatar'`}),`) bằng cách cắt khoảng trắng hai đầu và chuyển giá trị rỗng/`,c.jsx(t.code,{children:`null`}),` thành `,c.jsx(t.code,{children:`undefined`}),` trước khi truyền cho listener.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ biên đầu vào/đầu ra rỗng`}),` — bỏ qua lời gọi listener khi tham số `,c.jsx(t.code,{children:`file`}),` là `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` hoặc `,c.jsx(t.code,{children:`''`}),` trong khi vẫn giữ nguyên `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`Blob`}),`, `,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`ArrayBuffer`}),`, `,c.jsx(t.code,{children:`ArrayBufferView`}),` và object mô tả, đồng thời chuẩn hóa chuỗi kết quả rỗng/`,c.jsx(t.code,{children:`null`}),` thành `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsx(t.h4,{id:`cmsfileinit`,children:c.jsx(t.code,{children:`CmsFile.init`})}),`
`,c.jsxs(t.p,{children:[`Đăng ký các hàm xử lý bên ngoài tùy chọn cho việc thêm, xóa và lấy tệp. Truyền `,c.jsx(t.code,{children:`undefined`}),` cho bất kỳ listener nào sẽ giữ thao tác đó ở trạng thái không hoạt động (no-op).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addListener?: CmsFileAddListener`}),` — Hàm xử lý đồng bộ hoặc bất đồng bộ tùy chỉnh để thêm hoặc tải tệp lên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeListener?: CmsFileRemoveListener`}),` — Hàm xử lý đồng bộ hoặc bất đồng bộ tùy chỉnh để xóa tệp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListener?: CmsFileGetListener`}),` — Hàm xử lý đồng bộ hoặc bất đồng bộ tùy chỉnh để lấy đường dẫn hoặc dữ liệu tệp.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`typeof CmsFile`}),` — Tham chiếu lớp `,c.jsx(t.code,{children:`CmsFile`}),` để hỗ trợ gọi chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

CmsFile.init(
  async (file, group) => storage.upload(file, { group }),
  async (file, group) => storage.delete(file, { group }),
  async (file, group) => storage.getPublicUrl(file, { group })
)
`})}),`
`,c.jsx(t.h4,{id:`cmsfilereset`,children:c.jsx(t.code,{children:`CmsFile.reset`})}),`
`,c.jsx(t.p,{children:`Đặt lại toàn bộ các listener tệp tùy chỉnh về trạng thái không hoạt động ban đầu.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

CmsFile.reset()
`})}),`
`,c.jsx(t.h3,{id:`thao-tác-tệp`,children:`Thao tác tệp`}),`
`,c.jsx(t.h4,{id:`cmsfileget`,children:c.jsx(t.code,{children:`CmsFile.get`})}),`
`,c.jsxs(t.p,{children:[`Phân giải URL hoặc mã định danh tệp thông qua `,c.jsx(t.code,{children:`getListener`}),` đã cấu hình. Trả về `,c.jsx(t.code,{children:`undefined`}),` nếu chưa cấu hình listener hoặc tham số `,c.jsx(t.code,{children:`file`}),` rỗng (`,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` hoặc `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file?: unknown`}),` — Mã định danh, đường dẫn hoặc đối tượng mô tả tệp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Nhóm logic tùy chọn của tệp (ví dụ: `,c.jsx(t.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<string | undefined>`}),` — URL hoặc mã định danh tệp khác rỗng đã phân giải, hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

const avatarUrl = await CmsFile.get('avatars/user-1.png', 'user:avatar')
`})}),`
`,c.jsx(t.h4,{id:`cmsfileadd`,children:c.jsx(t.code,{children:`CmsFile.add`})}),`
`,c.jsxs(t.p,{children:[`Tải lên hoặc lưu tệp thông qua `,c.jsx(t.code,{children:`addListener`}),` đã cấu hình kèm mã nhóm tùy chọn (ví dụ: `,c.jsx(t.code,{children:`'user:avatar'`}),`). Không thực hiện gì và trả về `,c.jsx(t.code,{children:`undefined`}),` nếu chưa cấu hình listener hoặc đầu vào `,c.jsx(t.code,{children:`file`}),` rỗng (`,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` hoặc `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file?: CmsFileValue | null`}),` — Dữ liệu tệp (`,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`Blob`}),`, bộ đệm nhị phân, chuỗi đường dẫn hoặc đối tượng mô tả).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Nhóm logic tùy chọn của tệp (ví dụ: `,c.jsx(t.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<string | undefined>`}),` — URL hoặc mã định danh tệp khác rỗng đã lưu, hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

const storedPath = await CmsFile.add(avatarBlob, 'user:avatar')
`})}),`
`,c.jsx(t.h4,{id:`cmsfileremove`,children:c.jsx(t.code,{children:`CmsFile.remove`})}),`
`,c.jsxs(t.p,{children:[`Xóa tệp đã lưu thông qua `,c.jsx(t.code,{children:`removeListener`}),` đã cấu hình. Không thực hiện gì và trả về `,c.jsx(t.code,{children:`false`}),` nếu chưa cấu hình listener hoặc tham chiếu `,c.jsx(t.code,{children:`file`}),` rỗng (`,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` hoặc `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file?: unknown`}),` — Mã định danh, đường dẫn hoặc đối tượng mô tả tệp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Nhóm logic tùy chọn của tệp (ví dụ: `,c.jsx(t.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` nếu xóa thành công (hoặc khi `,c.jsx(t.code,{children:`removeListener`}),` trả về `,c.jsx(t.code,{children:`undefined`}),` / `,c.jsx(t.code,{children:`void`}),`), ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

const isRemoved = await CmsFile.remove('avatars/user-1.png', 'user:avatar')
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsfilevalue`,children:c.jsx(t.code,{children:`CmsFileValue`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Blob | File | ArrayBuffer | ArrayBufferView | string | Record<string, unknown>`}),` — Kiểu dữ liệu đầu vào tệp được hỗ trợ cho `,c.jsx(t.code,{children:`CmsFile.add`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsfileaddlistener`,children:c.jsx(t.code,{children:`CmsFileAddListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(file: CmsFileValue, group?: string) => Promise<string | null | undefined> | string | null | undefined`}),` — Chữ ký callback tùy chỉnh để tải lên hoặc lưu tệp.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsfilegetlistener`,children:c.jsx(t.code,{children:`CmsFileGetListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(file: unknown, group?: string) => Promise<string | null | undefined> | string | null | undefined`}),` — Chữ ký callback tùy chỉnh để lấy URL hoặc đường dẫn tệp.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsfileremovelistener`,children:c.jsx(t.code,{children:`CmsFileRemoveListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(file: unknown, group?: string) => Promise<boolean | null | void> | boolean | null | void`}),` — Chữ ký callback tùy chỉnh để xóa tệp đã lưu.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};