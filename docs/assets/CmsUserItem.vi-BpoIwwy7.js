import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsUserItem - Thực thể người dùng`}),`
`,c.jsx(t.h1,{id:`lớp-cmsuseritem`,children:`Lớp CmsUserItem`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsUserItem`}),` đại diện cho một thực thể `,c.jsx(t.strong,{children:`Người dùng CMS`}),` gắn với schema Drizzle `,c.jsx(t.code,{children:`users`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Lớp kế thừa `,c.jsx(t.code,{children:`CmsDbUserPermissionAbstract<typeof users, CmsUserPublic, ...>`}),`, định tuyến lỗi vận hành qua nhóm `,c.jsx(t.code,{children:`ErrorCenter`}),` `,c.jsx(t.code,{children:`'cms-user'`}),` (`,c.jsx(t.code,{children:`CMS_USER_ERROR_GROUP`}),`), cung cấp các getter hồ sơ có thu hẹp kiểu dữ liệu và loại bỏ `,c.jsx(t.code,{children:`passwordHash`}),` khỏi mọi bản sao công khai (`,c.jsx(t.code,{children:`getData()`}),`, `,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ bản nháp và bản ghi đã lưu`}),` — hỗ trợ khởi tạo bản nháp trống (`,c.jsx(t.code,{children:`new CmsUserItem()`}),`), dữ liệu một phần có `,c.jsx(t.code,{children:`passwordHash`}),` tùy chọn và bản ghi đầy đủ từ CSDL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ mã băm mật khẩu`}),` — loại bỏ `,c.jsx(t.code,{children:`passwordHash`}),` trong `,c.jsx(t.code,{children:`getData()`}),`, `,c.jsx(t.code,{children:`toJSON()`}),` và `,c.jsx(t.code,{children:`toJSONString()`}),`, đồng thời giữ nguyên `,c.jsx(t.code,{children:`passwordHash`}),` nháp khi tạo mới qua `,c.jsx(t.code,{children:`processCreateValues()`}),` và cung cấp `,c.jsx(t.code,{children:`protected getPasswordHash()`}),` cho lớp kế thừa.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Lưu trữ tệp ảnh đại diện (`,c.jsx(t.code,{children:`CmsFile`}),`)`]}),` — cung cấp `,c.jsx(t.code,{children:`setAvatar(file, group?)`}),` để tải lên, thay thế hoặc xóa tệp ảnh đại diện qua `,c.jsx(t.code,{children:`CmsFile`}),` (nhóm mặc định `,c.jsx(t.code,{children:`'user:avatar'`}),`) và lưu mã định danh kết quả qua `,c.jsx(t.code,{children:`save()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`CRUD có kiểm định và tra cứu`}),` — bổ sung `,c.jsx(t.code,{children:`loadByEmail(email)`}),` và `,c.jsx(t.code,{children:`loadByUsername(username)`}),` cùng các bộ chuẩn hóa trường (`,c.jsx(t.code,{children:`CmsVerification.normalizeEmail`}),`, `,c.jsx(t.code,{children:`normalizeName`}),`, `,c.jsx(t.code,{children:`normalizePhone`}),`, `,c.jsx(t.code,{children:`normalizeMetadata`}),`, `,c.jsx(t.code,{children:`normalizeOptionalText`}),`) khi tạo và cập nhật.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra vai trò và quyền tổng hợp`}),` — kế thừa `,c.jsx(t.code,{children:`hasRole()`}),`, `,c.jsx(t.code,{children:`getRoleItems()`}),`, `,c.jsx(t.code,{children:`getRoleData()`}),`, `,c.jsx(t.code,{children:`hasPermission()`}),`, `,c.jsx(t.code,{children:`hasAnyPermission()`}),`, `,c.jsx(t.code,{children:`hasAllPermissions()`}),`, `,c.jsx(t.code,{children:`getPermissionItems()`}),`, `,c.jsx(t.code,{children:`getPermissionData()`}),` và `,c.jsx(t.code,{children:`toJSON()`}),` bất đồng bộ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thu hẹp kiểu getter`}),` — thu hẹp kiểu trả về cho toàn bộ getter hồ sơ, liên hệ, xác thực, trạng thái, metadata, nguồn tạo, trạng thái hệ thống và dấu thời gian bên trong kiểm tra `,c.jsx(t.code,{children:`if (item.hasId())`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.h3,{id:`new-cmsuseritem`,children:c.jsx(t.code,{children:`new CmsUserItem`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo lớp bọc thực thể người dùng gắn với bảng `,c.jsx(t.code,{children:`users`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<CmsUser>`}),` — Bản ghi người dùng một phần hoặc đầy đủ tùy chọn đáng tin cậy (có thể gồm `,c.jsx(t.code,{children:`passwordHash`}),` cho việc tạo mới hoặc xác minh ở lớp con).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý thực thể CSDL CMS tùy chọn (mặc định `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`CmsUserItem`}),` — Thực thể bọc bản ghi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsUserItem } from '@dxtmisha/cms-api'

const user = new CmsUserItem()
await user.loadByEmail('admin@example.com')

if (user.hasId()) {
  const isActive = user.isActive()
  const canEditUsers = await user.hasPermission('users:update')
  const json = await user.toJSON()
}
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`getter-hồ-sơ-và-trạng-thái`,children:`Getter hồ sơ và trạng thái`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isActive(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi `,c.jsx(t.code,{children:`getStatus() === CmsUserStatus.active`}),` và `,c.jsx(t.code,{children:`getSystemStatus() === CmsSystemStatus.active`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasPassword(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi bản chụp cục bộ có lưu `,c.jsx(t.code,{children:`passwordHash`}),` không rỗng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAvatar(): string | null | undefined`}),` — Trả về URL ảnh đại diện hoặc mã định danh tệp từ bản chụp cục bộ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBio(): string | null | undefined`}),` — Trả về mô tả tiểu sử hoặc chức danh người dùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEmail(): string | undefined`}),` — Trả về địa chỉ email.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEmailVerifiedAt(): Date | null | undefined`}),` — Trả về thời điểm xác nhận email.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFirstName(): string | undefined`}),` — Trả về tên của người dùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastLoginAt(): Date | null | undefined`}),` — Trả về thời điểm đăng nhập gần nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastName(): string | null | undefined`}),` — Trả về họ của người dùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMetadata(): CmsUserMetadata | undefined`}),` — Trả về bản sao nông của đối tượng `,c.jsx(t.code,{children:`metadata`}),` khi tồn tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMiddleName(): string | null | undefined`}),` — Trả về tên đệm của người dùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPhone(): string | null | undefined`}),` — Trả về số điện thoại E.164 chỉ gồm chữ số (không có `,c.jsx(t.code,{children:`+`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPhoneVerifiedAt(): Date | null | undefined`}),` — Trả về thời điểm xác nhận số điện thoại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatus(): CmsUserStatus | undefined`}),` — Trả về trạng thái tài khoản (`,c.jsx(t.code,{children:`active`}),`, `,c.jsx(t.code,{children:`invited`}),`, `,c.jsx(t.code,{children:`blocked`}),`, `,c.jsx(t.code,{children:`suspended`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTwoFactorEnabled(): boolean | undefined`}),` — Trả về cờ bật xác thực hai yếu tố.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUsername(): string | null | undefined`}),` — Trả về tên đăng nhập duy nhất.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`bản-sao-công-khai-và-tra-cứu`,children:`Bản sao công khai và tra cứu`}),`
`,c.jsx(t.h4,{id:`getdata`,children:c.jsx(t.code,{children:`getData`})}),`
`,c.jsxs(t.p,{children:[`Trả về bản sao nông công khai (`,c.jsx(t.code,{children:`CmsUserPublic`}),`) đã loại bỏ `,c.jsx(t.code,{children:`passwordHash`}),` cùng bản sao nông của `,c.jsx(t.code,{children:`metadata`}),`, hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu bản chụp trống.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`CmsUserPublic | undefined`}),` — Bản chụp công khai không có `,c.jsx(t.code,{children:`passwordHash`}),` hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const publicUser = user.getData()
`})}),`
`,c.jsx(t.h4,{id:`setavatar`,children:c.jsx(t.code,{children:`setAvatar`})}),`
`,c.jsxs(t.p,{children:[`Tải lên và lưu tệp ảnh đại diện người dùng qua `,c.jsx(t.code,{children:`CmsFile.add(file, group)`}),` (nhóm mặc định `,c.jsx(t.code,{children:`'user:avatar'`}),`) rồi lưu URL hoặc mã định danh kết quả vào bản chụp cục bộ cùng danh sách thay đổi chưa lưu. Tự động xóa tệp ảnh đại diện trước đó qua `,c.jsx(t.code,{children:`CmsFile.remove()`}),` khi thay bằng mã định danh khác hoặc xóa bằng `,c.jsx(t.code,{children:`null`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file?: CmsFileValue | null`}),` — Dữ liệu tệp ảnh đại diện (`,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`Blob`}),`, bộ đệm nhị phân, đường dẫn/base64 hoặc đối tượng), `,c.jsx(t.code,{children:`null`}),` để xóa ảnh đại diện, hoặc `,c.jsx(t.code,{children:`undefined`}),` để bỏ qua.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group: string | null = 'user:avatar'`}),` — Nhóm tệp logic tùy chọn truyền cho `,c.jsx(t.code,{children:`CmsFile`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Thực thể `,c.jsx(t.code,{children:`CmsUserItem`}),` hiện tại để nối chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await user.setAvatar(avatarBlob)
await user.save()

// Xóa ảnh đại diện
await user.setAvatar(null)
await user.save()
`})}),`
`,c.jsx(t.h4,{id:`setdata`,children:c.jsx(t.code,{children:`setData`})}),`
`,c.jsxs(t.p,{children:[`Cập nhật bản chụp cục bộ và ghi nhận thay đổi bằng cách gộp các trường `,c.jsx(t.code,{children:`CmsUser`}),` hợp lệ (bao gồm `,c.jsx(t.code,{children:`passwordHash`}),` tùy chọn để lưu CSDL) đồng thời lọc bỏ các cột bị cấm và khóa prototype pollution.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<CmsUser>`}),` — Dữ liệu một phần hoặc đầy đủ của người dùng cần cập nhật.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể `,c.jsx(t.code,{children:`CmsUserItem`}),` hiện tại để nối chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await user
  .setData({ email: 'new@example.com', firstName: 'Alex' })
  .save()
`})}),`
`,c.jsx(t.h4,{id:`loadbyemail`,children:c.jsx(t.code,{children:`loadByEmail`})}),`
`,c.jsxs(t.p,{children:[`Chuẩn hóa và kiểm tra `,c.jsx(t.code,{children:`email`}),` (không ném lỗi khi sai định dạng) rồi nạp bản ghi người dùng tương ứng từ PostgreSQL vào bản chụp cục bộ. Nếu `,c.jsx(t.code,{children:`email`}),` rỗng hoặc không hợp lệ sẽ đặt lại bản chụp mà không truy vấn CSDL.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`email: string`}),` — Địa chỉ email của người dùng cần tìm.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Thực thể `,c.jsx(t.code,{children:`CmsUserItem`}),` hiện tại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await user.loadByEmail('  ALICE@Example.com  ')
`})}),`
`,c.jsx(t.h4,{id:`loadbyusername`,children:c.jsx(t.code,{children:`loadByUsername`})}),`
`,c.jsxs(t.p,{children:[`Chuẩn hóa `,c.jsx(t.code,{children:`username`}),` qua `,c.jsx(t.code,{children:`CmsVerification.normalizeOptionalText`}),` và nạp bản ghi người dùng tương ứng từ PostgreSQL vào bản chụp cục bộ. Nếu chuỗi rỗng hoặc chỉ gồm khoảng trắng sẽ đặt lại bản chụp mà không truy vấn CSDL.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`username: string`}),` — Tên đăng nhập duy nhất cần tìm.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Thực thể `,c.jsx(t.code,{children:`CmsUserItem`}),` hiện tại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await user.loadByUsername('alice')
`})}),`
`,c.jsx(t.h4,{id:`setpassword`,children:c.jsx(t.code,{children:`setPassword`})}),`
`,c.jsxs(t.p,{children:[`Băm mật khẩu văn bản thuần qua `,c.jsx(t.code,{children:`CmsPassword.hash(password)`}),` và lưu `,c.jsx(t.code,{children:`passwordHash`}),` kết quả vào bản chụp cục bộ cùng danh sách thay đổi chưa lưu để ghi vào CSDL.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`password: string`}),` — Mật khẩu không rỗng cần băm.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Thực thể `,c.jsx(t.code,{children:`CmsUserItem`}),` hiện tại để nối chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await user.setPassword('SecretPass123!')
await user.save()
`})}),`
`,c.jsx(t.h4,{id:`verifypassword`,children:c.jsx(t.code,{children:`verifyPassword`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra mật khẩu ứng viên với `,c.jsx(t.code,{children:`passwordHash`}),` đã lưu trong bản chụp cục bộ thông qua `,c.jsx(t.code,{children:`CmsPassword.verify()`}),`. Trả về `,c.jsx(t.code,{children:`false`}),` an toàn khi chưa có mật khẩu hoặc đầu vào không hợp lệ.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`password?: unknown`}),` — Mật khẩu ứng viên cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` nếu khớp với `,c.jsx(t.code,{children:`passwordHash`}),` đã lưu, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const isValid = await user.verifyPassword('SecretPass123!')
`})}),`
`,c.jsx(t.h3,{id:`tra-cứu-theo-số-điện-thoại`,children:`Tra cứu theo số điện thoại`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loadByPhone(phone: string): Promise<this>`}),` — Tải người dùng theo số điện thoại quốc tế đã chuẩn hóa (chữ số E.164 không có `,c.jsx(t.code,{children:`+`}),`) vào bản chụp cục bộ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`api-kế-thừa`,children:`API kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định danh và trạng thái`}),`: `,c.jsx(t.code,{children:`hasId()`}),`, `,c.jsx(t.code,{children:`getId()`}),`, `,c.jsx(t.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(t.code,{children:`getCreatedOriginItem()`}),`, `,c.jsx(t.code,{children:`getCreatedOriginData()`}),`, `,c.jsx(t.code,{children:`getSystemStatus()`}),`, `,c.jsx(t.code,{children:`getCreatedAt()`}),`, `,c.jsx(t.code,{children:`getUpdatedAt()`}),`, `,c.jsx(t.code,{children:`activate()`}),`, `,c.jsx(t.code,{children:`block()`}),`, `,c.jsx(t.code,{children:`softDelete()`}),`, `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thao tác CSDL`}),`: `,c.jsx(t.code,{children:`load(id)`}),`, `,c.jsx(t.code,{children:`reload()`}),`, `,c.jsx(t.code,{children:`existsInDatabase()`}),`, `,c.jsx(t.code,{children:`create()`}),`, `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trình dựng dữ liệu`}),`: `,c.jsx(t.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(t.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vai trò và quyền hạn`}),`: `,c.jsx(t.code,{children:`hasRole(roleCode)`}),`, `,c.jsx(t.code,{children:`getRoleItems()`}),`, `,c.jsx(t.code,{children:`getRoleData()`}),`, `,c.jsx(t.code,{children:`hasPermission(code)`}),`, `,c.jsx(t.code,{children:`hasAnyPermission(codes)`}),`, `,c.jsx(t.code,{children:`hasAllPermissions(codes)`}),`, `,c.jsx(t.code,{children:`getPermissionItems()`}),`, `,c.jsx(t.code,{children:`getPermissionData()`}),`, `,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};