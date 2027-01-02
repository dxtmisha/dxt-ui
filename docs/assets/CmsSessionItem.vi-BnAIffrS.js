import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsSessionItem - Thực thể phiên đăng nhập`}),`
`,c.jsx(t.h1,{id:`lớp-cmssessionitem`,children:`Lớp CmsSessionItem`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsSessionItem`}),` đại diện cho một thực thể `,c.jsx(t.strong,{children:`phiên xác thực CMS`}),` gắn với bảng Drizzle `,c.jsx(t.code,{children:`sessions`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Lớp kế thừa `,c.jsx(t.code,{children:`CmsDbSystemStatusAbstract<typeof sessions, CmsSessionPublic, ...>`}),`, định tuyến lỗi qua nhóm `,c.jsx(t.code,{children:`ErrorCenter`}),` `,c.jsx(t.code,{children:`'cms-auth'`}),` (`,c.jsx(t.code,{children:`CMS_AUTH_ERROR_GROUP`}),`), cung cấp các getter định kiểu rõ ràng và ẩn trường `,c.jsx(t.code,{children:`tokenHash`}),` khỏi mọi bản chụp công khai (`,c.jsx(t.code,{children:`getData()`}),`, `,c.jsx(t.code,{children:`toJSON()`}),`).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Bảo vệ `,c.jsx(t.code,{children:`tokenHash`})]}),` — loại bỏ `,c.jsx(t.code,{children:`tokenHash`}),` trong `,c.jsx(t.code,{children:`getData()`}),`, giữ lại `,c.jsx(t.code,{children:`tokenHash`}),` nháp khi tạo mới (`,c.jsx(t.code,{children:`buildCreateValues()`}),`) và chặn chỉnh sửa `,c.jsx(t.code,{children:`userId`}),` cùng `,c.jsx(t.code,{children:`tokenHash`}),` khi cập nhật (`,c.jsx(t.code,{children:`getForbiddenUpdateColumns()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tra cứu theo mã phiên`}),` — băm token gốc qua `,c.jsx(t.code,{children:`CmsAuthToken.hash()`}),` trong `,c.jsx(t.code,{children:`loadByToken()`}),` hoặc truy vấn trực tiếp theo chuỗi băm SHA-256 qua `,c.jsx(t.code,{children:`loadByTokenHash()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra vòng đời & gia hạn trượt`}),` — cung cấp `,c.jsx(t.code,{children:`isActive()`}),`, `,c.jsx(t.code,{children:`isExpired()`}),`, `,c.jsx(t.code,{children:`isRevoked()`}),`, `,c.jsx(t.code,{children:`shouldExtend()`}),`, `,c.jsx(t.code,{children:`touch()`}),` và `,c.jsx(t.code,{children:`revoke()`}),` với cơ chế an toàn khi `,c.jsx(t.code,{children:`Date`}),` không hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xác thực dữ liệu & làm sạch metadata`}),` — kiểm tra `,c.jsx(t.code,{children:`userId`}),`, `,c.jsx(t.code,{children:`tokenHash`}),`, `,c.jsx(t.code,{children:`expiresAt`}),`, `,c.jsx(t.code,{children:`lastUsedAt`}),`, `,c.jsx(t.code,{children:`revokedAt`}),`, `,c.jsx(t.code,{children:`ipAddress`}),`, `,c.jsx(t.code,{children:`userAgent`}),` và `,c.jsx(t.code,{children:`metadata`}),` qua `,c.jsx(t.code,{children:`CmsVerification`}),` khi tạo và cập nhật.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.h3,{id:`new-cmssessionitem`,children:c.jsx(t.code,{children:`new CmsSessionItem`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo lớp bọc thực thể phiên cho bảng `,c.jsx(t.code,{children:`sessions`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<CmsSession>`}),` — bản chụp dữ liệu phiên một phần hoặc đầy đủ tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — trình quản lý kết nối cơ sở dữ liệu CMS tùy chọn (mặc định `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`CmsSessionItem`}),` — thực thể phiên đăng nhập.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsSessionItem } from '@dxtmisha/cms-api'

const session = new CmsSessionItem()
await session.loadByToken(rawTokenFromCookie)

if (session.hasId() && session.isActive()) {
  if (session.shouldExtend(24 * 60 * 60 * 1000)) {
    await session.touch(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
  }
}
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`kiểm-tra-trạng-thái--vòng-đời`,children:`Kiểm tra trạng thái & vòng đời`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isActive(now?: Date): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` khi đã lưu (`,c.jsx(t.code,{children:`hasId()`}),`), `,c.jsx(t.code,{children:`systemStatus === CmsSystemStatus.active`}),`, chưa bị thu hồi và chưa hết hạn tại `,c.jsx(t.code,{children:`now`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isExpired(now?: Date): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` khi `,c.jsx(t.code,{children:`expiresAt`}),` bị thiếu, không hợp lệ hoặc `,c.jsx(t.code,{children:`<= now`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isRevoked(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` khi đã có `,c.jsx(t.code,{children:`revokedAt`}),` hoặc `,c.jsx(t.code,{children:`systemStatus !== CmsSystemStatus.active`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`shouldExtend(thresholdMs: number, now?: Date): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` khi phiên đang hoạt động và khoảng thời gian từ `,c.jsx(t.code,{children:`lastUsedAt`}),` (hoặc `,c.jsx(t.code,{children:`createdAt`}),`) đạt `,c.jsx(t.code,{children:`>= thresholdMs`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`getter-trường-phiên`,children:`Getter trường phiên`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getExpiresAt(): Date | undefined`}),` — trả về mốc thời gian hết hạn của phiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getIpAddress(): string | null | undefined`}),` — trả về địa chỉ IP máy khách lúc tạo phiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastUsedAt(): Date | null | undefined`}),` — trả về mốc hoạt động gần nhất phục vụ gia hạn trượt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMetadata(): CmsSessionMetadata | undefined`}),` — trả về bản sao nông đối tượng metadata của phiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRevokedAt(): Date | null | undefined`}),` — trả về mốc thời gian thu hồi phiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUserAgent(): string | null | undefined`}),` — trả về chuỗi User-Agent của máy khách.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUserId(): number | undefined`}),` — trả về ID người dùng sở hữu phiên.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`bản-chụp-tra-cứu--cập-nhật`,children:`Bản chụp, tra cứu & cập nhật`}),`
`,c.jsx(t.h4,{id:`getdata`,children:c.jsx(t.code,{children:`getData`})}),`
`,c.jsxs(t.p,{children:[`Trả về bản chụp công khai sao chép nông (`,c.jsx(t.code,{children:`CmsSessionPublic`}),`) đã loại bỏ `,c.jsx(t.code,{children:`tokenHash`}),` và sao chép `,c.jsx(t.code,{children:`metadata`}),`, hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu bản chụp trống.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`CmsSessionPublic | undefined`}),` — bản chụp phiên công khai không chứa `,c.jsx(t.code,{children:`tokenHash`}),`, hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const publicSession = session.getData()
`})}),`
`,c.jsx(t.h4,{id:`setdata`,children:c.jsx(t.code,{children:`setData`})}),`
`,c.jsxs(t.p,{children:[`Hợp nhất các trường `,c.jsx(t.code,{children:`CmsSession`}),` hợp lệ (bao gồm `,c.jsx(t.code,{children:`tokenHash`}),` nháp trước khi lưu) vào bản chụp cục bộ và theo dõi thay đổi chưa lưu.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<CmsSession>`}),` — dữ liệu phiên cần hợp nhất.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — thực thể `,c.jsx(t.code,{children:`CmsSessionItem`}),` hiện tại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`session.setData({ userId: 10, tokenHash, expiresAt })
`})}),`
`,c.jsx(t.h4,{id:`loadbytoken`,children:c.jsx(t.code,{children:`loadByToken`})}),`
`,c.jsxs(t.p,{children:[`Băm mã phiên không minh bạch gốc qua `,c.jsx(t.code,{children:`CmsAuthToken.hash()`}),` và tải bản ghi phiên khớp từ PostgreSQL. Đặt lại bản chụp mà không truy vấn DB nếu giá trị rỗng, chỉ chứa khoảng trắng hoặc không phải chuỗi.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rawToken?: unknown`}),` — chuỗi mã phiên không minh bạch gốc.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — thực thể `,c.jsx(t.code,{children:`CmsSessionItem`}),` hiện tại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await session.loadByToken(rawTokenFromCookie)
`})}),`
`,c.jsx(t.h4,{id:`loadbytokenhash`,children:c.jsx(t.code,{children:`loadByTokenHash`})}),`
`,c.jsxs(t.p,{children:[`Tải bản ghi phiên theo chuỗi băm thập lục phân SHA-256 `,c.jsx(t.code,{children:`tokenHash`}),` từ PostgreSQL. Đặt lại bản chụp nếu rỗng hoặc không phải chuỗi.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tokenHash?: unknown`}),` — chuỗi băm thập lục phân SHA-256 của token.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — thực thể `,c.jsx(t.code,{children:`CmsSessionItem`}),` hiện tại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await session.loadByTokenHash(sha256Digest)
`})}),`
`,c.jsx(t.h4,{id:`touch`,children:c.jsx(t.code,{children:`touch`})}),`
`,c.jsxs(t.p,{children:[`Cập nhật `,c.jsx(t.code,{children:`lastUsedAt`}),` (và tùy chọn `,c.jsx(t.code,{children:`expiresAt`}),`) trong cơ sở dữ liệu cho các phiên đã lưu.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nextExpiresAt?: Date`}),` — mốc hết hạn gia hạn tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`now: Date = new Date()`}),` — mốc thời gian hoạt động.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — thực thể `,c.jsx(t.code,{children:`CmsSessionItem`}),` hiện tại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await session.touch(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
`})}),`
`,c.jsx(t.h4,{id:`revoke`,children:c.jsx(t.code,{children:`revoke`})}),`
`,c.jsxs(t.p,{children:[`Đánh dấu phiên đã lưu là bị thu hồi (`,c.jsx(t.code,{children:`revokedAt = now`}),`, `,c.jsx(t.code,{children:`systemStatus = CmsSystemStatus.deleted`}),`) và lưu thay đổi vào PostgreSQL.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`now: Date = new Date()`}),` — mốc thời gian thu hồi.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — thực thể `,c.jsx(t.code,{children:`CmsSessionItem`}),` hiện tại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await session.revoke()
`})}),`
`,c.jsx(t.h2,{id:`api-kế-thừa`,children:`API kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định danh & trạng thái`}),`: `,c.jsx(t.code,{children:`hasId()`}),`, `,c.jsx(t.code,{children:`getId()`}),`, `,c.jsx(t.code,{children:`getSystemStatus()`}),`, `,c.jsx(t.code,{children:`getCreatedAt()`}),`, `,c.jsx(t.code,{children:`getUpdatedAt()`}),`, `,c.jsx(t.code,{children:`activate()`}),`, `,c.jsx(t.code,{children:`block()`}),`, `,c.jsx(t.code,{children:`softDelete()`}),`, `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vòng đời cơ sở dữ liệu`}),`: `,c.jsx(t.code,{children:`load(id)`}),`, `,c.jsx(t.code,{children:`reload()`}),`, `,c.jsx(t.code,{children:`existsInDatabase()`}),`, `,c.jsx(t.code,{children:`create()`}),`, `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo dữ liệu truy vấn`}),`: `,c.jsx(t.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(t.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};