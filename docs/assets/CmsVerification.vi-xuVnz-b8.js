import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsVerification - Xác thực dữ liệu nghiệp vụ (Static)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsverification`,children:`Lớp CmsVerification`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsVerification`}),` là `,c.jsx(n.strong,{children:`Lớp tiện ích tĩnh`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` dùng để xác thực và chuẩn hóa dữ liệu đầu vào nghiệp vụ của CMS (định danh, mã thực thể, địa chỉ email, tên nhóm/khóa, đối tượng metadata, tên hiển thị, trường văn bản tùy chọn, số trang, số điện thoại, thời lượng TTL và các biểu thức kiểm tra tùy chỉnh), tích hợp báo lỗi tập trung qua `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` trong nhóm `,c.jsx(n.code,{children:`CMS_VERIFICATION_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-verification'`}),`).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Chế độ ném lỗi hoặc kiểm tra linh hoạt (`,c.jsx(n.code,{children:`isError`}),`)`]}),` — mọi phương thức đều hỗ trợ ném `,c.jsx(n.code,{children:`ErrorCenterError`}),` khi `,c.jsx(n.code,{children:`isError = true`}),` (mặc định) hoặc trả về giá trị dự phòng an toàn (`,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`[]`}),`, `,c.jsx(n.code,{children:`null`}),`) không tác dụng phụ khi `,c.jsx(n.code,{children:`isError = false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`TypeScript Type Guard (`,c.jsx(n.code,{children:`isPositiveInteger`}),`)`]}),` — thu hẹp kiểu `,c.jsx(n.code,{children:`unknown`}),` thành số nguyên dương an toàn (`,c.jsx(n.code,{children:`number`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mã lỗi nghiệp vụ chuẩn hóa`}),` — báo cáo các mã lỗi thống nhất (`,c.jsx(n.code,{children:`invalidId`}),`, `,c.jsx(n.code,{children:`invalidCode`}),`, `,c.jsx(n.code,{children:`invalidEmail`}),`, `,c.jsx(n.code,{children:`invalidName`}),`, `,c.jsx(n.code,{children:`invalidPhone`}),`, `,c.jsx(n.code,{children:`invalid`}),`) kèm `,c.jsx(n.code,{children:`details`}),` có cấu trúc thông qua `,c.jsx(n.code,{children:`ErrorCenterThrow.on()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa khoảng trắng và giá trị nullish`}),` — nhất quán cắt khoảng trắng đầu cuối, cấm khoảng trắng trong mã thực thể và chuẩn hóa văn bản tùy chọn qua `,c.jsx(n.code,{children:`toOptionalText()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`xác-thực-và-chuẩn-hóa`,children:`Xác thực và chuẩn hóa`}),`
`,c.jsx(n.h4,{id:`cmsverificationispositiveinteger`,children:c.jsx(n.code,{children:`CmsVerification.isPositiveInteger`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem giá trị có phải là số nguyên dương an toàn (`,c.jsx(n.code,{children:`> 0`}),` và `,c.jsx(n.code,{children:`<= Number.MAX_SAFE_INTEGER`}),`) hay không và tùy chọn báo lỗi `,c.jsx(n.code,{children:`cms-verification:invalidId`}),` khi không hợp lệ.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Giá trị cần kiểm tra.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — Có ném `,c.jsx(n.code,{children:`ErrorCenterError`}),` khi xác thực thất bại hay không.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`value is number`}),` — `,c.jsx(n.code,{children:`true`}),` nếu là số nguyên dương an toàn, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.isPositiveInteger(42) // true
CmsVerification.isPositiveInteger(0, false) // false (không ném lỗi)
CmsVerification.isPositiveInteger(-1) // ném ErrorCenterError (cms-verification:invalidId)
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizecode`,children:c.jsx(n.code,{children:`CmsVerification.normalizeCode`})}),`
`,c.jsxs(n.p,{children:[`Cắt khoảng trắng đầu cuối và xác thực mã thực thể duy nhất không rỗng và không chứa ký tự khoảng trắng. Báo lỗi `,c.jsx(n.code,{children:`cms-verification:invalidCode`}),` khi thất bại và `,c.jsx(n.code,{children:`isError`}),` là `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: unknown`}),` — Giá trị mã thực thể thô.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — Có ném `,c.jsx(n.code,{children:`ErrorCenterError`}),` khi xác thực thất bại hay không.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`}),` — Mã hợp lệ đã cắt khoảng trắng, hoặc `,c.jsx(n.code,{children:`''`}),` khi không hợp lệ và `,c.jsx(n.code,{children:`isError`}),` là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeCode('  users:read  ') // 'users:read'
CmsVerification.normalizeCode('bad code', false) // ''
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizecodes`,children:c.jsx(n.code,{children:`CmsVerification.normalizeCodes`})}),`
`,c.jsxs(n.p,{children:[`Chuẩn hóa và xác thực danh sách các mã thực thể duy nhất không rỗng và không chứa khoảng trắng. Khi `,c.jsx(n.code,{children:`codes`}),` không phải là mảng hoặc có phần tử không hợp lệ, phương thức báo lỗi `,c.jsx(n.code,{children:`cms-verification:invalidCode`}),` nếu `,c.jsx(n.code,{children:`isError`}),` là `,c.jsx(n.code,{children:`true`}),`, hoặc trả về `,c.jsx(n.code,{children:`[]`}),` / phần tử `,c.jsx(n.code,{children:`''`}),` nếu `,c.jsx(n.code,{children:`isError`}),` là `,c.jsx(n.code,{children:`false`}),`. Truyền `,c.jsx(n.code,{children:`filterEmpty = true`}),` để loại bỏ các phần tử rỗng không hợp lệ khỏi mảng kết quả.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`codes?: unknown`}),` — Danh sách mã thực thể thô.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — Có ném `,c.jsx(n.code,{children:`ErrorCenterError`}),` khi danh sách hoặc mã bất kỳ không hợp lệ hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filterEmpty: boolean = false`}),` — Có lọc bỏ các mã rỗng không hợp lệ khi `,c.jsx(n.code,{children:`isError`}),` là `,c.jsx(n.code,{children:`false`}),` hay không.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string[]`}),` — Mảng các mã thực thể đã chuẩn hóa.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeCodes(['  users:read  ', 'roles:write']) // ['users:read', 'roles:write']
CmsVerification.normalizeCodes(['users:read', 'bad code'], false) // ['users:read', '']
CmsVerification.normalizeCodes(['users:read', 'bad code'], false, true) // ['users:read']
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizeemail`,children:c.jsx(n.code,{children:`CmsVerification.normalizeEmail`})}),`
`,c.jsxs(n.p,{children:[`Cắt khoảng trắng đầu cuối, chuyển về chữ thường và xác thực cấu trúc địa chỉ email cơ bản (đúng một ký tự `,c.jsx(n.code,{children:`@`}),`, phần tên và tên miền không rỗng, không chứa khoảng trắng). Báo lỗi `,c.jsx(n.code,{children:`cms-verification:invalidEmail`}),` khi thất bại và `,c.jsx(n.code,{children:`isError`}),` là `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`email?: unknown`}),` — Địa chỉ email thô.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — Có ném `,c.jsx(n.code,{children:`ErrorCenterError`}),` khi xác thực thất bại hay không.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`}),` — Email chữ thường đã chuẩn hóa, hoặc `,c.jsx(n.code,{children:`''`}),` khi không hợp lệ và `,c.jsx(n.code,{children:`isError`}),` là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeEmail('  USER@Example.COM  ') // 'user@example.com'
CmsVerification.normalizeEmail('not-an-email', false) // ''
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizegroup`,children:c.jsx(n.code,{children:`CmsVerification.normalizeGroup`})}),`
`,c.jsxs(n.p,{children:[`Chuẩn hóa tên nhóm logic tùy chọn thông qua `,c.jsx(n.code,{children:`normalizeOptionalText()`}),`: cắt khoảng trắng đầu cuối và chuyển các giá trị rỗng hoặc không phải chuỗi thành `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: unknown`}),` — Định danh nhóm tùy chọn thô.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Tên nhóm không rỗng đã chuẩn hóa, hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeGroup('  auth:rate-limit  ') // 'auth:rate-limit'
CmsVerification.normalizeGroup('   ') // undefined
CmsVerification.normalizeGroup(null) // undefined
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizekey`,children:c.jsx(n.code,{children:`CmsVerification.normalizeKey`})}),`
`,c.jsxs(n.p,{children:[`Chuẩn hóa khóa lưu trữ hoặc khóa tra cứu thông qua `,c.jsx(n.code,{children:`normalizeOptionalText()`}),`: cắt khoảng trắng đầu cuối và trả về `,c.jsx(n.code,{children:`undefined`}),` đối với dữ liệu rỗng hoặc không phải chuỗi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: unknown`}),` — Giá trị khóa thô.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Khóa không rỗng đã cắt khoảng trắng, hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeKey('  login:admin  ') // 'login:admin'
CmsVerification.normalizeKey('   ') // undefined
CmsVerification.normalizeKey(123) // undefined
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizemetadata`,children:c.jsx(n.code,{children:`CmsVerification.normalizeMetadata`})}),`
`,c.jsxs(n.p,{children:[`Làm sạch đối tượng metadata bằng cách sao chép các thuộc tính xác định sang một đối tượng phẳng mới, đồng thời lọc bỏ các khóa ô nhiễm prototype (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`) và giá trị `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Giá trị metadata thô.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`TMetadata`}),` — Đối tượng metadata an toàn đã làm sạch (mặc định `,c.jsx(n.code,{children:`Record<string, unknown>`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeMetadata({ locale: 'vi', skipped: undefined }) // { locale: 'vi' }
CmsVerification.normalizeMetadata(null) // {}
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizename`,children:c.jsx(n.code,{children:`CmsVerification.normalizeName`})}),`
`,c.jsxs(n.p,{children:[`Cắt khoảng trắng đầu cuối và xác thực tên hiển thị của thực thể. Khi `,c.jsx(n.code,{children:`isRequired`}),` là `,c.jsx(n.code,{children:`true`}),`, từ chối giá trị rỗng hoặc không phải chuỗi và báo lỗi `,c.jsx(n.code,{children:`cms-verification:invalidName`}),` nếu `,c.jsx(n.code,{children:`isError`}),` được bật.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: unknown`}),` — Tên hiển thị thô của thực thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isRequired: boolean = true`}),` — Có bắt buộc tên không rỗng hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — Có ném `,c.jsx(n.code,{children:`ErrorCenterError`}),` khi xác thực thất bại hay không.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`}),` — Tên đã chuẩn hóa, hoặc `,c.jsx(n.code,{children:`''`}),` khi rỗng và được phép hoặc khi `,c.jsx(n.code,{children:`isError`}),` là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeName('  Admin Role  ') // 'Admin Role'
CmsVerification.normalizeName('   ', false) // ''
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizeoptionaltext`,children:c.jsx(n.code,{children:`CmsVerification.normalizeOptionalText`})}),`
`,c.jsxs(n.p,{children:[`Chuẩn hóa trường văn bản tùy chọn của CMS qua `,c.jsx(n.code,{children:`toOptionalText()`}),`: giữ nguyên `,c.jsx(n.code,{children:`undefined`}),`, cắt khoảng trắng chuỗi không rỗng và chuyển chuỗi trắng hoặc giá trị không phải chuỗi thành `,c.jsx(n.code,{children:`null`}),`. Khi `,c.jsx(n.code,{children:`isRequired`}),` là `,c.jsx(n.code,{children:`true`}),`, kiểm tra kết quả là chuỗi không rỗng (báo lỗi `,c.jsx(n.code,{children:`cms-verification:invalid`}),` nếu `,c.jsx(n.code,{children:`isError`}),` là `,c.jsx(n.code,{children:`true`}),`, hoặc trả về `,c.jsx(n.code,{children:`null`}),` nếu `,c.jsx(n.code,{children:`isError`}),` là `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Giá trị văn bản tùy chọn thô.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isRequired: boolean = false`}),` — Có bắt buộc chuỗi không rỗng hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — Có ném `,c.jsx(n.code,{children:`ErrorCenterError`}),` khi xác thực thất bại hay không.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string | null | undefined`}),` — Chuỗi đã cắt khoảng trắng, `,c.jsx(n.code,{children:`null`}),`, hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeOptionalText(undefined) // undefined
CmsVerification.normalizeOptionalText('   ') // null
CmsVerification.normalizeOptionalText('  Description  ') // 'Description'
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizepage`,children:c.jsx(n.code,{children:`CmsVerification.normalizePage`})}),`
`,c.jsxs(n.p,{children:[`Chuẩn hóa số trang (bắt đầu từ `,c.jsx(n.code,{children:`1`}),`) hoặc bước chuyển trang thành số nguyên dương (`,c.jsx(n.code,{children:`>= 1`}),`), cắt phần thập phân đối với số hữu hạn lớn hơn `,c.jsx(n.code,{children:`1`}),` và trả về `,c.jsx(n.code,{children:`1`}),` khi giá trị bằng `,c.jsx(n.code,{children:`0`}),`, âm, không hữu hạn hoặc không phải số.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown = 1`}),` — Số trang hoặc bước nhảy thô.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`number`}),` — Số nguyên dương đã chuẩn hóa (`,c.jsx(n.code,{children:`>= 1`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizePage(3.9) // 3
CmsVerification.normalizePage(0) // 1
CmsVerification.normalizePage('abc') // 1
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizephone`,children:c.jsx(n.code,{children:`CmsVerification.normalizePhone`})}),`
`,c.jsxs(n.p,{children:[`Chuẩn hóa và xác thực số điện thoại quốc tế tùy chọn bằng cách loại bỏ mọi ký tự không phải chữ số qua `,c.jsx(n.code,{children:`GeoPhone.cleanPhone()`}),` và trả về chuỗi chỉ gồm chữ số (giữ nguyên số `,c.jsx(n.code,{children:`0`}),` ở đầu; số nguyên dương an toàn cũng được chuyển thành chuỗi). Giữ nguyên `,c.jsx(n.code,{children:`undefined`}),` và `,c.jsx(n.code,{children:`null`}),`, đồng thời báo lỗi `,c.jsx(n.code,{children:`cms-verification:invalidPhone`}),` khi giá trị khác nullish không còn chữ số nào và `,c.jsx(n.code,{children:`isError`}),` là `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`phone?: unknown`}),` — Số điện thoại thô (chuỗi hoặc số), `,c.jsx(n.code,{children:`null`}),`, hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — Có ném `,c.jsx(n.code,{children:`ErrorCenterError`}),` khi xác thực thất bại hay không.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string | null | undefined`}),` — Chuỗi chữ số điện thoại đã xác thực, `,c.jsx(n.code,{children:`null`}),`, hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizePhone('+84 (90) 123-45-67') // '84901234567'
CmsVerification.normalizePhone('090-123-45-67') // '0901234567'
CmsVerification.normalizePhone(84901234567) // '84901234567'
CmsVerification.normalizePhone(null) // null
CmsVerification.normalizePhone('abc', false) // null
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizettlms`,children:c.jsx(n.code,{children:`CmsVerification.normalizeTtlMs`})}),`
`,c.jsxs(n.p,{children:[`Chuẩn hóa thời lượng TTL tùy chọn tính bằng mili-giây thành số nguyên dương (`,c.jsx(n.code,{children:`>= 1`}),`) bằng cách cắt phần thập phân của số dương hữu hạn và giới hạn các giá trị nhỏ hơn `,c.jsx(n.code,{children:`1`}),` lên `,c.jsx(n.code,{children:`1`}),`, trả về `,c.jsx(n.code,{children:`undefined`}),` cho giá trị `,c.jsx(n.code,{children:`0`}),`, số âm, vô hạn hoặc không phải số.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ttlMs?: unknown`}),` — Thời lượng TTL thô tính bằng mili-giây.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`number | undefined`}),` — Số nguyên dương TTL đã chuẩn hóa tính bằng mili-giây (`,c.jsx(n.code,{children:`>= 1`}),`), hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeTtlMs(5000) // 5000
CmsVerification.normalizeTtlMs(0.5) // 1
CmsVerification.normalizeTtlMs(0) // undefined
CmsVerification.normalizeTtlMs(-100) // undefined
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationverify`,children:c.jsx(n.code,{children:`CmsVerification.verify`})}),`
`,c.jsxs(n.p,{children:[`Đánh giá một giá trị boolean hoặc hàm predicate thông qua `,c.jsx(n.code,{children:`executeFunction()`}),` và báo lỗi thuộc nhóm `,c.jsx(n.code,{children:`CMS_VERIFICATION_ERROR_GROUP`}),` qua `,c.jsx(n.code,{children:`ErrorCenterThrow.on()`}),` khi kết quả là `,c.jsx(n.code,{children:`false`}),` và `,c.jsx(n.code,{children:`isError`}),` là `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — Có ném `,c.jsx(n.code,{children:`ErrorCenterError`}),` khi thất bại hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: boolean | (() => boolean) = false`}),` — Biểu thức boolean hoặc hàm predicate cần kiểm tra.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ErrorOptions`}),` — Tùy chọn chuẩn của `,c.jsx(n.code,{children:`Error`}),` (như `,c.jsx(n.code,{children:`{ cause }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string = 'invalid'`}),` — Mã lỗi trong nhóm `,c.jsx(n.code,{children:`CMS_VERIFICATION_ERROR_GROUP`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`details?: D`}),` — Dữ liệu chi tiết tùy chọn đính kèm lỗi.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu xác thực thành công, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.verify(
  true,
  () => record.code.length <= 64,
  undefined,
  'invalidCode',
  { code: record.code }
)
`})}),`
`,c.jsx(n.h2,{id:`các-mã-lỗi`,children:`Các mã lỗi`}),`
`,c.jsxs(n.p,{children:[`Mọi lỗi do `,c.jsx(n.code,{children:`CmsVerification`}),` báo cáo đều thuộc nhóm `,c.jsx(n.code,{children:`CMS_VERIFICATION_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-verification'`}),`):`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'invalidId'`}),` — Giá trị không phải số nguyên dương an toàn (`,c.jsx(n.code,{children:`details: { id }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'invalidCode'`}),` — Mã thực thể bị rỗng hoặc chứa khoảng trắng (`,c.jsx(n.code,{children:`details: { code }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'invalidEmail'`}),` — Địa chỉ email không hợp lệ hoặc chứa khoảng trắng (`,c.jsx(n.code,{children:`details: { email }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'invalidName'`}),` — Tên hiển thị bắt buộc bị rỗng (`,c.jsx(n.code,{children:`details: { name }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'invalidPhone'`}),` — Số điện thoại không chứa chữ số hoặc không phải số nguyên dương an toàn hợp lệ (`,c.jsx(n.code,{children:`details: { phone }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'invalid'`}),` — Lỗi xác thực chung (`,c.jsx(n.code,{children:`details: { value }`}),` hoặc `,c.jsx(n.code,{children:`details`}),` tùy chỉnh).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};