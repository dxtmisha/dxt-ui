import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsUserItem - Thực thể người dùng`}),`
`,c.jsx(n.h1,{id:`lớp-cmsuseritem`,children:`Lớp CmsUserItem`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsUserItem`}),` đại diện cho một thực thể `,c.jsx(n.strong,{children:`Người dùng CMS`}),` gắn với schema Drizzle `,c.jsx(n.code,{children:`users`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Lớp kế thừa `,c.jsx(n.code,{children:`CmsDbUserPermissionAbstract<typeof users, CmsUserPublic, ...>`}),`, định tuyến lỗi vận hành qua nhóm `,c.jsx(n.code,{children:`ErrorCenter`}),` `,c.jsx(n.code,{children:`'cms-user'`}),` (`,c.jsx(n.code,{children:`CMS_USER_ERROR_GROUP`}),`), cung cấp các getter hồ sơ có thu hẹp kiểu dữ liệu và loại bỏ `,c.jsx(n.code,{children:`passwordHash`}),` khỏi mọi bản sao công khai (`,c.jsx(n.code,{children:`getData()`}),`, `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ bản nháp và bản ghi đã lưu`}),` — hỗ trợ khởi tạo bản nháp trống (`,c.jsx(n.code,{children:`new CmsUserItem()`}),`), dữ liệu một phần có `,c.jsx(n.code,{children:`passwordHash`}),` tùy chọn và bản ghi đầy đủ từ CSDL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ mã băm mật khẩu`}),` — loại bỏ `,c.jsx(n.code,{children:`passwordHash`}),` trong `,c.jsx(n.code,{children:`getData()`}),`, `,c.jsx(n.code,{children:`toJSON()`}),` và `,c.jsx(n.code,{children:`toJSONString()`}),`, đồng thời giữ nguyên `,c.jsx(n.code,{children:`passwordHash`}),` nháp khi tạo mới qua `,c.jsx(n.code,{children:`processCreateValues()`}),` và cung cấp `,c.jsx(n.code,{children:`protected getPasswordHash()`}),` cho lớp kế thừa.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Lưu trữ tệp ảnh đại diện (`,c.jsx(n.code,{children:`CmsFile`}),`)`]}),` — cung cấp `,c.jsx(n.code,{children:`setAvatar(file, group?)`}),` để tải lên, thay thế hoặc xóa tệp ảnh đại diện qua `,c.jsx(n.code,{children:`CmsFile`}),` (nhóm mặc định `,c.jsx(n.code,{children:`'user:avatar'`}),`) và lưu mã định danh kết quả qua `,c.jsx(n.code,{children:`save()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`CRUD có kiểm định và tra cứu`}),` — bổ sung `,c.jsx(n.code,{children:`loadByEmail(email)`}),` và `,c.jsx(n.code,{children:`loadByUsername(username)`}),` cùng các bộ chuẩn hóa trường (`,c.jsx(n.code,{children:`CmsVerification.normalizeEmail`}),`, `,c.jsx(n.code,{children:`normalizeName`}),`, `,c.jsx(n.code,{children:`normalizePhone`}),`, `,c.jsx(n.code,{children:`normalizeMetadata`}),`, `,c.jsx(n.code,{children:`normalizeOptionalText`}),`) khi tạo và cập nhật.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra vai trò và quyền tổng hợp`}),` — kế thừa `,c.jsx(n.code,{children:`hasRole()`}),`, `,c.jsx(n.code,{children:`getRoleItems()`}),`, `,c.jsx(n.code,{children:`getRoleData()`}),`, `,c.jsx(n.code,{children:`hasPermission()`}),`, `,c.jsx(n.code,{children:`hasAnyPermission()`}),`, `,c.jsx(n.code,{children:`hasAllPermissions()`}),`, `,c.jsx(n.code,{children:`getPermissionItems()`}),`, `,c.jsx(n.code,{children:`getPermissionData()`}),` và `,c.jsx(n.code,{children:`toJSON()`}),` bất đồng bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thu hẹp kiểu getter`}),` — thu hẹp kiểu trả về cho toàn bộ getter hồ sơ, liên hệ, xác thực, trạng thái, metadata, nguồn tạo, trạng thái hệ thống và dấu thời gian bên trong kiểm tra `,c.jsx(n.code,{children:`if (item.hasId())`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.h3,{id:`new-cmsuseritem`,children:c.jsx(n.code,{children:`new CmsUserItem`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo lớp bọc thực thể người dùng gắn với bảng `,c.jsx(n.code,{children:`users`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<CmsUser>`}),` — Bản ghi người dùng một phần hoặc đầy đủ tùy chọn đáng tin cậy (có thể gồm `,c.jsx(n.code,{children:`passwordHash`}),` cho việc tạo mới hoặc xác minh ở lớp con).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý thực thể CSDL CMS tùy chọn (mặc định `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`CmsUserItem`}),` — Thực thể bọc bản ghi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsUserItem } from '@dxtmisha/cms-api'

const user = new CmsUserItem()
await user.loadByEmail('admin@example.com')

if (user.hasId()) {
  const isActive = user.isActive()
  const canEditUsers = await user.hasPermission('users:update')
  const json = await user.toJSON()
}
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`getter-hồ-sơ-và-trạng-thái`,children:`Getter hồ sơ và trạng thái`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isActive(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi `,c.jsx(n.code,{children:`getStatus() === CmsUserStatus.active`}),` và `,c.jsx(n.code,{children:`getSystemStatus() === CmsSystemStatus.active`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasPassword(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi bản chụp cục bộ có lưu `,c.jsx(n.code,{children:`passwordHash`}),` không rỗng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAvatar(): string | null | undefined`}),` — Trả về URL ảnh đại diện hoặc mã định danh tệp từ bản chụp cục bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBio(): string | null | undefined`}),` — Trả về mô tả tiểu sử hoặc chức danh người dùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEmail(): string | undefined`}),` — Trả về địa chỉ email.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEmailVerifiedAt(): Date | null | undefined`}),` — Trả về thời điểm xác nhận email.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFirstName(): string | undefined`}),` — Trả về tên của người dùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastLoginAt(): Date | null | undefined`}),` — Trả về thời điểm đăng nhập gần nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastName(): string | null | undefined`}),` — Trả về họ của người dùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMetadata(): CmsUserMetadata | undefined`}),` — Trả về bản sao nông của đối tượng `,c.jsx(n.code,{children:`metadata`}),` khi tồn tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMiddleName(): string | null | undefined`}),` — Trả về tên đệm của người dùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPhone(): string | null | undefined`}),` — Trả về số điện thoại E.164 chỉ gồm chữ số (không có `,c.jsx(n.code,{children:`+`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPhoneVerifiedAt(): Date | null | undefined`}),` — Trả về thời điểm xác nhận số điện thoại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatus(): CmsUserStatus | undefined`}),` — Trả về trạng thái tài khoản (`,c.jsx(n.code,{children:`active`}),`, `,c.jsx(n.code,{children:`invited`}),`, `,c.jsx(n.code,{children:`blocked`}),`, `,c.jsx(n.code,{children:`suspended`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTwoFactorEnabled(): boolean | undefined`}),` — Trả về cờ bật xác thực hai yếu tố.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUsername(): string | null | undefined`}),` — Trả về tên đăng nhập duy nhất.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`bản-sao-công-khai-và-tra-cứu`,children:`Bản sao công khai và tra cứu`}),`
`,c.jsx(n.h4,{id:`getdata`,children:c.jsx(n.code,{children:`getData`})}),`
`,c.jsxs(n.p,{children:[`Trả về bản sao nông công khai (`,c.jsx(n.code,{children:`CmsUserPublic`}),`) đã loại bỏ `,c.jsx(n.code,{children:`passwordHash`}),` cùng bản sao nông của `,c.jsx(n.code,{children:`metadata`}),`, hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu bản chụp trống.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`CmsUserPublic | undefined`}),` — Bản chụp công khai không có `,c.jsx(n.code,{children:`passwordHash`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const publicUser = user.getData()
`})}),`
`,c.jsx(n.h4,{id:`setavatar`,children:c.jsx(n.code,{children:`setAvatar`})}),`
`,c.jsxs(n.p,{children:[`Tải lên và lưu tệp ảnh đại diện người dùng qua `,c.jsx(n.code,{children:`CmsFile.add(file, group)`}),` (nhóm mặc định `,c.jsx(n.code,{children:`'user:avatar'`}),`) rồi lưu URL hoặc mã định danh kết quả vào bản chụp cục bộ cùng danh sách thay đổi chưa lưu. Tự động xóa tệp ảnh đại diện trước đó qua `,c.jsx(n.code,{children:`CmsFile.remove()`}),` khi thay bằng mã định danh khác hoặc xóa bằng `,c.jsx(n.code,{children:`null`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file?: CmsFileValue | null`}),` — Dữ liệu tệp ảnh đại diện (`,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`Blob`}),`, bộ đệm nhị phân, đường dẫn/base64 hoặc đối tượng), `,c.jsx(n.code,{children:`null`}),` để xóa ảnh đại diện, hoặc `,c.jsx(n.code,{children:`undefined`}),` để bỏ qua.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group: string | null = 'user:avatar'`}),` — Nhóm tệp logic tùy chọn truyền cho `,c.jsx(n.code,{children:`CmsFile`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Thực thể `,c.jsx(n.code,{children:`CmsUserItem`}),` hiện tại để nối chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await user.setAvatar(avatarBlob)
await user.save()

// Xóa ảnh đại diện
await user.setAvatar(null)
await user.save()
`})}),`
`,c.jsx(n.h4,{id:`setdata`,children:c.jsx(n.code,{children:`setData`})}),`
`,c.jsxs(n.p,{children:[`Cập nhật bản chụp cục bộ và ghi nhận thay đổi bằng cách gộp các trường `,c.jsx(n.code,{children:`CmsUser`}),` hợp lệ (bao gồm `,c.jsx(n.code,{children:`passwordHash`}),` tùy chọn để lưu CSDL) đồng thời lọc bỏ các cột bị cấm và khóa prototype pollution.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<CmsUser>`}),` — Dữ liệu một phần hoặc đầy đủ của người dùng cần cập nhật.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể `,c.jsx(n.code,{children:`CmsUserItem`}),` hiện tại để nối chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await user
  .setData({ email: 'new@example.com', firstName: 'Alex' })
  .save()
`})}),`
`,c.jsx(n.h4,{id:`loadbyemail`,children:c.jsx(n.code,{children:`loadByEmail`})}),`
`,c.jsxs(n.p,{children:[`Chuẩn hóa và kiểm tra `,c.jsx(n.code,{children:`email`}),` (không ném lỗi khi sai định dạng) rồi nạp bản ghi người dùng tương ứng từ PostgreSQL vào bản chụp cục bộ. Nếu `,c.jsx(n.code,{children:`email`}),` rỗng hoặc không hợp lệ sẽ đặt lại bản chụp mà không truy vấn CSDL.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`email: string`}),` — Địa chỉ email của người dùng cần tìm.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Thực thể `,c.jsx(n.code,{children:`CmsUserItem`}),` hiện tại.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await user.loadByEmail('  ALICE@Example.com  ')
`})}),`
`,c.jsx(n.h4,{id:`loadbyusername`,children:c.jsx(n.code,{children:`loadByUsername`})}),`
`,c.jsxs(n.p,{children:[`Chuẩn hóa `,c.jsx(n.code,{children:`username`}),` qua `,c.jsx(n.code,{children:`CmsVerification.normalizeOptionalText`}),` và nạp bản ghi người dùng tương ứng từ PostgreSQL vào bản chụp cục bộ. Nếu chuỗi rỗng hoặc chỉ gồm khoảng trắng sẽ đặt lại bản chụp mà không truy vấn CSDL.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`username: string`}),` — Tên đăng nhập duy nhất cần tìm.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Thực thể `,c.jsx(n.code,{children:`CmsUserItem`}),` hiện tại.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await user.loadByUsername('alice')
`})}),`
`,c.jsx(n.h4,{id:`setpassword`,children:c.jsx(n.code,{children:`setPassword`})}),`
`,c.jsxs(n.p,{children:[`Băm mật khẩu văn bản thuần qua `,c.jsx(n.code,{children:`CmsPassword.hash(password)`}),` và lưu `,c.jsx(n.code,{children:`passwordHash`}),` kết quả vào bản chụp cục bộ cùng danh sách thay đổi chưa lưu để ghi vào CSDL.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`password: string`}),` — Mật khẩu không rỗng cần băm.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Thực thể `,c.jsx(n.code,{children:`CmsUserItem`}),` hiện tại để nối chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await user.setPassword('SecretPass123!')
await user.save()
`})}),`
`,c.jsx(n.h4,{id:`verifypassword`,children:c.jsx(n.code,{children:`verifyPassword`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra mật khẩu ứng viên với `,c.jsx(n.code,{children:`passwordHash`}),` đã lưu trong bản chụp cục bộ thông qua `,c.jsx(n.code,{children:`CmsPassword.verify()`}),`. Trả về `,c.jsx(n.code,{children:`false`}),` an toàn khi chưa có mật khẩu hoặc đầu vào không hợp lệ.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`password?: unknown`}),` — Mật khẩu ứng viên cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` nếu khớp với `,c.jsx(n.code,{children:`passwordHash`}),` đã lưu, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const isValid = await user.verifyPassword('SecretPass123!')
`})}),`
`,c.jsx(n.h3,{id:`tra-cứu-theo-số-điện-thoại`,children:`Tra cứu theo số điện thoại`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loadByPhone(phone: string): Promise<this>`}),` — Tải người dùng theo số điện thoại quốc tế đã chuẩn hóa (chữ số E.164 không có `,c.jsx(n.code,{children:`+`}),`) vào bản chụp cục bộ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`api-kế-thừa`,children:`API kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định danh và trạng thái`}),`: `,c.jsx(n.code,{children:`hasId()`}),`, `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(n.code,{children:`getCreatedOriginItem()`}),`, `,c.jsx(n.code,{children:`getCreatedOriginData()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedAt()`}),`, `,c.jsx(n.code,{children:`getUpdatedAt()`}),`, `,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),`, `,c.jsx(n.code,{children:`softDelete()`}),`, `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thao tác CSDL`}),`: `,c.jsx(n.code,{children:`load(id)`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`existsInDatabase()`}),`, `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trình dựng dữ liệu`}),`: `,c.jsx(n.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(n.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vai trò và quyền hạn`}),`: `,c.jsx(n.code,{children:`hasRole(roleCode)`}),`, `,c.jsx(n.code,{children:`getRoleItems()`}),`, `,c.jsx(n.code,{children:`getRoleData()`}),`, `,c.jsx(n.code,{children:`hasPermission(code)`}),`, `,c.jsx(n.code,{children:`hasAnyPermission(codes)`}),`, `,c.jsx(n.code,{children:`hasAllPermissions(codes)`}),`, `,c.jsx(n.code,{children:`getPermissionItems()`}),`, `,c.jsx(n.code,{children:`getPermissionData()`}),`, `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};