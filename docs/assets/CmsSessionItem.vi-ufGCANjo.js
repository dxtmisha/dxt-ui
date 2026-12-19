import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsSessionItem - Thực thể phiên đăng nhập`}),`
`,c.jsx(n.h1,{id:`lớp-cmssessionitem`,children:`Lớp CmsSessionItem`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsSessionItem`}),` đại diện cho một thực thể `,c.jsx(n.strong,{children:`phiên xác thực CMS`}),` gắn với bảng Drizzle `,c.jsx(n.code,{children:`sessions`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Lớp kế thừa `,c.jsx(n.code,{children:`CmsDbSystemStatusAbstract<typeof sessions, CmsSessionPublic, ...>`}),`, định tuyến lỗi qua nhóm `,c.jsx(n.code,{children:`ErrorCenter`}),` `,c.jsx(n.code,{children:`'cms-auth'`}),` (`,c.jsx(n.code,{children:`CMS_AUTH_ERROR_GROUP`}),`), cung cấp các getter định kiểu rõ ràng và ẩn trường `,c.jsx(n.code,{children:`tokenHash`}),` khỏi mọi bản chụp công khai (`,c.jsx(n.code,{children:`getData()`}),`, `,c.jsx(n.code,{children:`toJSON()`}),`).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Bảo vệ `,c.jsx(n.code,{children:`tokenHash`})]}),` — loại bỏ `,c.jsx(n.code,{children:`tokenHash`}),` trong `,c.jsx(n.code,{children:`getData()`}),`, giữ lại `,c.jsx(n.code,{children:`tokenHash`}),` nháp khi tạo mới (`,c.jsx(n.code,{children:`buildCreateValues()`}),`) và chặn chỉnh sửa `,c.jsx(n.code,{children:`userId`}),` cùng `,c.jsx(n.code,{children:`tokenHash`}),` khi cập nhật (`,c.jsx(n.code,{children:`getForbiddenUpdateColumns()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tra cứu theo mã phiên`}),` — băm token gốc qua `,c.jsx(n.code,{children:`CmsAuthToken.hash()`}),` trong `,c.jsx(n.code,{children:`loadByToken()`}),` hoặc truy vấn trực tiếp theo chuỗi băm SHA-256 qua `,c.jsx(n.code,{children:`loadByTokenHash()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra vòng đời & gia hạn trượt`}),` — cung cấp `,c.jsx(n.code,{children:`isActive()`}),`, `,c.jsx(n.code,{children:`isExpired()`}),`, `,c.jsx(n.code,{children:`isRevoked()`}),`, `,c.jsx(n.code,{children:`shouldExtend()`}),`, `,c.jsx(n.code,{children:`touch()`}),` và `,c.jsx(n.code,{children:`revoke()`}),` với cơ chế an toàn khi `,c.jsx(n.code,{children:`Date`}),` không hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xác thực dữ liệu & làm sạch metadata`}),` — kiểm tra `,c.jsx(n.code,{children:`userId`}),`, `,c.jsx(n.code,{children:`tokenHash`}),`, `,c.jsx(n.code,{children:`expiresAt`}),`, `,c.jsx(n.code,{children:`lastUsedAt`}),`, `,c.jsx(n.code,{children:`revokedAt`}),`, `,c.jsx(n.code,{children:`ipAddress`}),`, `,c.jsx(n.code,{children:`userAgent`}),` và `,c.jsx(n.code,{children:`metadata`}),` qua `,c.jsx(n.code,{children:`CmsVerification`}),` khi tạo và cập nhật.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.h3,{id:`new-cmssessionitem`,children:c.jsx(n.code,{children:`new CmsSessionItem`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo lớp bọc thực thể phiên cho bảng `,c.jsx(n.code,{children:`sessions`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<CmsSession>`}),` — bản chụp dữ liệu phiên một phần hoặc đầy đủ tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — trình quản lý kết nối cơ sở dữ liệu CMS tùy chọn (mặc định `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`CmsSessionItem`}),` — thực thể phiên đăng nhập.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsSessionItem } from '@dxtmisha/cms-api'

const session = new CmsSessionItem()
await session.loadByToken(rawTokenFromCookie)

if (session.hasId() && session.isActive()) {
  if (session.shouldExtend(24 * 60 * 60 * 1000)) {
    await session.touch(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
  }
}
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`kiểm-tra-trạng-thái--vòng-đời`,children:`Kiểm tra trạng thái & vòng đời`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isActive(now?: Date): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` khi đã lưu (`,c.jsx(n.code,{children:`hasId()`}),`), `,c.jsx(n.code,{children:`systemStatus === CmsSystemStatus.active`}),`, chưa bị thu hồi và chưa hết hạn tại `,c.jsx(n.code,{children:`now`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isExpired(now?: Date): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` khi `,c.jsx(n.code,{children:`expiresAt`}),` bị thiếu, không hợp lệ hoặc `,c.jsx(n.code,{children:`<= now`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isRevoked(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` khi đã có `,c.jsx(n.code,{children:`revokedAt`}),` hoặc `,c.jsx(n.code,{children:`systemStatus !== CmsSystemStatus.active`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`shouldExtend(thresholdMs: number, now?: Date): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` khi phiên đang hoạt động và khoảng thời gian từ `,c.jsx(n.code,{children:`lastUsedAt`}),` (hoặc `,c.jsx(n.code,{children:`createdAt`}),`) đạt `,c.jsx(n.code,{children:`>= thresholdMs`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`getter-trường-phiên`,children:`Getter trường phiên`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getExpiresAt(): Date | undefined`}),` — trả về mốc thời gian hết hạn của phiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getIpAddress(): string | null | undefined`}),` — trả về địa chỉ IP máy khách lúc tạo phiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastUsedAt(): Date | null | undefined`}),` — trả về mốc hoạt động gần nhất phục vụ gia hạn trượt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMetadata(): CmsSessionMetadata | undefined`}),` — trả về bản sao nông đối tượng metadata của phiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRevokedAt(): Date | null | undefined`}),` — trả về mốc thời gian thu hồi phiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUserAgent(): string | null | undefined`}),` — trả về chuỗi User-Agent của máy khách.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUserId(): number | undefined`}),` — trả về ID người dùng sở hữu phiên.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`bản-chụp-tra-cứu--cập-nhật`,children:`Bản chụp, tra cứu & cập nhật`}),`
`,c.jsx(n.h4,{id:`getdata`,children:c.jsx(n.code,{children:`getData`})}),`
`,c.jsxs(n.p,{children:[`Trả về bản chụp công khai sao chép nông (`,c.jsx(n.code,{children:`CmsSessionPublic`}),`) đã loại bỏ `,c.jsx(n.code,{children:`tokenHash`}),` và sao chép `,c.jsx(n.code,{children:`metadata`}),`, hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu bản chụp trống.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`CmsSessionPublic | undefined`}),` — bản chụp phiên công khai không chứa `,c.jsx(n.code,{children:`tokenHash`}),`, hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const publicSession = session.getData()
`})}),`
`,c.jsx(n.h4,{id:`setdata`,children:c.jsx(n.code,{children:`setData`})}),`
`,c.jsxs(n.p,{children:[`Hợp nhất các trường `,c.jsx(n.code,{children:`CmsSession`}),` hợp lệ (bao gồm `,c.jsx(n.code,{children:`tokenHash`}),` nháp trước khi lưu) vào bản chụp cục bộ và theo dõi thay đổi chưa lưu.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<CmsSession>`}),` — dữ liệu phiên cần hợp nhất.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — thực thể `,c.jsx(n.code,{children:`CmsSessionItem`}),` hiện tại.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`session.setData({ userId: 10, tokenHash, expiresAt })
`})}),`
`,c.jsx(n.h4,{id:`loadbytoken`,children:c.jsx(n.code,{children:`loadByToken`})}),`
`,c.jsxs(n.p,{children:[`Băm mã phiên không minh bạch gốc qua `,c.jsx(n.code,{children:`CmsAuthToken.hash()`}),` và tải bản ghi phiên khớp từ PostgreSQL. Đặt lại bản chụp mà không truy vấn DB nếu giá trị rỗng, chỉ chứa khoảng trắng hoặc không phải chuỗi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rawToken?: unknown`}),` — chuỗi mã phiên không minh bạch gốc.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — thực thể `,c.jsx(n.code,{children:`CmsSessionItem`}),` hiện tại.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await session.loadByToken(rawTokenFromCookie)
`})}),`
`,c.jsx(n.h4,{id:`loadbytokenhash`,children:c.jsx(n.code,{children:`loadByTokenHash`})}),`
`,c.jsxs(n.p,{children:[`Tải bản ghi phiên theo chuỗi băm thập lục phân SHA-256 `,c.jsx(n.code,{children:`tokenHash`}),` từ PostgreSQL. Đặt lại bản chụp nếu rỗng hoặc không phải chuỗi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tokenHash?: unknown`}),` — chuỗi băm thập lục phân SHA-256 của token.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — thực thể `,c.jsx(n.code,{children:`CmsSessionItem`}),` hiện tại.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await session.loadByTokenHash(sha256Digest)
`})}),`
`,c.jsx(n.h4,{id:`touch`,children:c.jsx(n.code,{children:`touch`})}),`
`,c.jsxs(n.p,{children:[`Cập nhật `,c.jsx(n.code,{children:`lastUsedAt`}),` (và tùy chọn `,c.jsx(n.code,{children:`expiresAt`}),`) trong cơ sở dữ liệu cho các phiên đã lưu.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nextExpiresAt?: Date`}),` — mốc hết hạn gia hạn tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: Date = new Date()`}),` — mốc thời gian hoạt động.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — thực thể `,c.jsx(n.code,{children:`CmsSessionItem`}),` hiện tại.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await session.touch(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
`})}),`
`,c.jsx(n.h4,{id:`revoke`,children:c.jsx(n.code,{children:`revoke`})}),`
`,c.jsxs(n.p,{children:[`Đánh dấu phiên đã lưu là bị thu hồi (`,c.jsx(n.code,{children:`revokedAt = now`}),`, `,c.jsx(n.code,{children:`systemStatus = CmsSystemStatus.deleted`}),`) và lưu thay đổi vào PostgreSQL.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: Date = new Date()`}),` — mốc thời gian thu hồi.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — thực thể `,c.jsx(n.code,{children:`CmsSessionItem`}),` hiện tại.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await session.revoke()
`})}),`
`,c.jsx(n.h2,{id:`api-kế-thừa`,children:`API kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định danh & trạng thái`}),`: `,c.jsx(n.code,{children:`hasId()`}),`, `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedAt()`}),`, `,c.jsx(n.code,{children:`getUpdatedAt()`}),`, `,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),`, `,c.jsx(n.code,{children:`softDelete()`}),`, `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vòng đời cơ sở dữ liệu`}),`: `,c.jsx(n.code,{children:`load(id)`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`existsInDatabase()`}),`, `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo dữ liệu truy vấn`}),`: `,c.jsx(n.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(n.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};