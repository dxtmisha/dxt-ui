import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/GeoPhone - Mặt nạ điện thoại`}),`
`,c.jsx(n.h1,{id:`lớp-geophone`,children:`Lớp GeoPhone`}),`
`,c.jsxs(n.p,{children:[`Lớp chuyên biệt để lưu trữ và xử lý mặt nạ số điện thoại quốc tế. Cung cấp cơ chế xác định quốc gia theo chuỗi số điện thoại, định dạng số thô thành mặt nạ được bản địa hóa và quản lý bản đồ mã điện thoại phức tạp dựa trên cây tiền tố (Trie). Lớp này được tích hợp chặt chẽ với dữ liệu địa lý `,c.jsx(n.code,{children:`Geo`}),`, cho phép tự động xác định mặt nạ dựa trên ngôn ngữ hiện tại của người dùng hoặc mã quốc gia được cung cấp.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khớp tự động`}),` — Tự động xác định quốc gia và mẫu mặt nạ phù hợp thông qua tìm kiếm đệ quy trong cây tiền tố.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tối ưu hóa cây tiền tố`}),` — Sử dụng cấu trúc `,c.jsx(n.code,{children:`map`}),` chuyên biệt (Trie) để tìm kiếm hiệu suất cao.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bình thường hóa thông minh`}),` — Tự động xử lý các biến thể quay số khu vực như số 0 ở đầu hoặc tiền tố quốc gia.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định dạng tiêu chuẩn`}),` — Chuyển đổi các chuỗi số thô thành định dạng dễ đọc.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cách-sử-dụng-cơ-bản`,children:`Cách sử dụng cơ bản`}),`
`,c.jsx(n.p,{children:`Bạn có thể sử dụng các phương thức tĩnh của lớp để xác định nhanh quốc gia theo số điện thoại hoặc định dạng.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoPhone } from '@dxtmisha/functional-basic'

// Xác định quốc gia theo số điện thoại
const info = GeoPhone.getByPhone('84901234567')
console.log(info.item?.value) // 'VN'

// Thông tin đầy đủ và định dạng theo mặt nạ
const fullInfo = GeoPhone.getByPhoneFull('+84 90 123 45 67')
console.log(fullInfo.format) // '+84-90-123-45-67'
console.log(GeoPhone.cleanPhone('+84 90 123 45 67')) // '84901234567'
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): GeoPhoneValue[]`}),` — Trả về danh sách phẳng đầy đủ, đã được sắp xếp của tất cả dữ liệu meta điện thoại quốc tế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMap(): Record<string, GeoPhoneMap>`}),` — Trả về nút gốc của cây tiền tố nội bộ được sử dụng để tìm kiếm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Xóa bộ nhớ đệm danh sách và cây tiền tố điện thoại để xây dựng lại ở lần truy cập tiếp theo (hữu ích sau khi gọi `,c.jsx(n.code,{children:`Geo.add()`}),` hoặc trong kiểm thử).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`lựa-chọn--định-dạng`,children:`Lựa chọn & Định dạng`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(code: string): GeoPhoneValue | undefined`}),` — Lấy dữ liệu meta điện thoại liên kết với một mã quốc gia cụ thể (bao gồm cả mã bí danh thay thế).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCode(code: string): GeoPhoneMap | undefined`}),` — Trả về thông tin mặt nạ đầy đủ cho một mã quốc gia nhất định, bao gồm toàn bộ mặt nạ của các mã nhánh thay thế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCodes(code: string): string[]`}),` — Trả về danh sách các mã quay số riêng biệt cho một quốc gia, bao gồm cả các mã thay thế khi có (ví dụ: `,c.jsx(n.code,{children:`['1-809', '1-829', '1-849']`}),` cho `,c.jsx(n.code,{children:`DO`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByPhone(phone: string): GeoPhoneMapInfo`}),` — Phân tích chuỗi số điện thoại để trích xuất thông tin và mặt nạ phù hợp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByPhoneFull(phone: string, isPartial?: boolean): GeoPhoneMapInfoFull`}),` — Trả về thông tin mở rộng về số điện thoại, bao gồm chuỗi chỉ chứa chữ số (`,c.jsx(n.code,{children:`full`}),`) và số đã được định dạng theo mặt nạ (`,c.jsx(n.code,{children:`format`}),`). Khi `,c.jsx(n.code,{children:`isPartial = true`}),`, các số điện thoại chưa đầy đủ cũng được định dạng theo mặt nạ phù hợp gần nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cleanPhone(value: string): string`}),` — Xóa tất cả các ký tự không phải chữ số khỏi chuỗi số điện thoại.`]}),`
`]}),`
`,c.jsxs(n.h3,{id:`các-phương-thức-phụ-trợ-bảo-vệ-protected`,children:[`Các phương thức phụ trợ bảo vệ (`,c.jsx(n.code,{children:`protected`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toMask(phone: string, masks?: readonly string[], isRemoveZero?: boolean, isPartial?: boolean): string | undefined`}),` — Chuyển đổi chuỗi số điện thoại thô thành phiên bản đã định dạng theo mặt nạ (hỗ trợ định dạng số chưa đầy đủ khi `,c.jsx(n.code,{children:`isPartial = true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeZero(phone: string): string`}),` — Bình thường hóa biểu diễn nội bộ của số bằng cách loại bỏ các số 0 ở đầu hoặc điều chỉnh tiền tố khu vực.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`geophonevalue`,children:c.jsx(n.code,{children:`GeoPhoneValue`})}),`
`,c.jsx(n.p,{children:`Cấu trúc siêu dữ liệu cơ bản cho cấu hình điện thoại của mỗi quốc gia:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`phone: number`}),` — Mã điện thoại quốc gia (ví dụ: `,c.jsx(n.code,{children:`84`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`within?: string`}),` — Mã quy tắc gọi nội bộ (dùng để chọn ký tự đặc biệt trong mặt nạ).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`withinSkip?: boolean`}),` — Bỏ qua việc thay thế ký tự `,c.jsx(n.code,{children:`*`}),` bằng ký tự nội bộ `,c.jsx(n.code,{children:`within`}),` trong mặt nạ quốc gia.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mask: string[]`}),` — Mảng các mẫu mặt nạ được gán cho quốc gia.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string`}),` — Mã định danh quốc gia (ISO 3166).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`geophonemap`,children:c.jsx(n.code,{children:`GeoPhoneMap`})}),`
`,c.jsx(n.p,{children:`Một nút trong cây tiền tố nội bộ (Trie) được sử dụng để tìm kiếm:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: GeoPhoneValue[]`}),` — Danh sách tất cả các mục có sẵn trong nhánh này của cây.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`info: GeoPhoneValue | undefined`}),` — Dữ liệu meta điện thoại nếu nút hiện tại là một mã đầy đủ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string | undefined`}),` — Mã định danh quốc gia cho nút này.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mask: string[]`}),` — Mảng các mặt nạ với các ký tự nội bộ đã được thay thế (`,c.jsx(n.code,{children:`~`}),`, `,c.jsx(n.code,{children:`=`}),`, `,c.jsx(n.code,{children:`$`}),`, `,c.jsx(n.code,{children:`?`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maskFull: string[]`}),` — Mặt nạ đầy đủ bao gồm cả mã quốc tế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`next: Record<string, GeoPhoneMap>`}),` — Con trỏ đến các chữ số tiếp theo trong cây tìm kiếm.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`geophonemapinfo`,children:c.jsx(n.code,{children:`GeoPhoneMapInfo`})}),`
`,c.jsxs(n.p,{children:[`Kết quả của phương thức tìm kiếm `,c.jsx(n.code,{children:`getByPhone`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item?: GeoPhoneMap`}),` — Nút cây tìm thấy với thông tin quốc gia và mặt nạ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`phone?: string`}),` — Phần còn lại của số sau khi tách mã quốc gia.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`geophonemapinfofull`,children:c.jsx(n.code,{children:`GeoPhoneMapInfoFull`})}),`
`,c.jsxs(n.p,{children:[`Kết quả mở rộng của phương thức `,c.jsx(n.code,{children:`getByPhoneFull`}),` (kế thừa `,c.jsx(n.code,{children:`GeoPhoneMapInfo`}),`):`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`full: string`}),` — Số điện thoại đầy đủ (chỉ gồm các chữ số).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`format: string`}),` — Số điện thoại đã được định dạng theo mặt nạ (hỗ trợ định dạng một phần khi `,c.jsx(n.code,{children:`isPartial = true`}),`, hoặc trả về chuỗi gốc nếu không khớp mặt nạ).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mask: string`}),` — Số điện thoại theo định dạng mặt nạ (`,c.jsx(n.code,{children:`+7-999-123-45-67`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`e164: string`}),` — Số điện thoại theo định dạng E.164 (`,c.jsx(n.code,{children:`+79991234567`}),`, hoặc chuỗi rỗng nếu không có chữ số).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`digits: string`}),` — Số điện thoại chỉ gồm các chữ số (`,c.jsx(n.code,{children:`79991234567`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.h3,{id:`logic-ký-tự-nội-bộ-within`,children:`Logic ký tự nội bộ (Within)`}),`
`,c.jsxs(n.p,{children:[`Logic nội bộ của lớp sẽ thay thế dấu `,c.jsx(n.code,{children:`*`}),` trong mặt nạ bằng một ký tự đặc biệt tùy thuộc vào quy tắc khu vực:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`~`}),` — cho Nga (mã nội bộ `,c.jsx(n.code,{children:`'8'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`=`}),` — cho các khu vực có mã nội bộ `,c.jsx(n.code,{children:`'0'`}),` (ví dụ: Đức, Việt Nam).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`?`}),` — cho các khu vực có mã nội bộ `,c.jsx(n.code,{children:`'06'`}),` (ví dụ: Hungary).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$`}),` — cho các khu vực có mã nội bộ `,c.jsx(n.code,{children:`'4'`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const mapInfo = GeoPhone.getByCode('RU')
console.log(mapInfo?.mask[0]) // '+~-***-***-**-**'
`})}),`
`,c.jsx(n.h3,{id:`phân-tích-và-định-dạng-số-điện-thoại-đầy-đủ`,children:`Phân tích và định dạng số điện thoại đầy đủ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const result = GeoPhone.getByPhoneFull('+7 (999) 123-45-67')
console.log(result.item?.value) // 'RU'
console.log(result.phone)       // '9991234567'
console.log(result.full)        // '79991234567'
console.log(result.format)      // '+7-999-123-45-67'
console.log(result.mask)        // '+7-999-123-45-67'
console.log(result.e164)        // '+79991234567'
console.log(result.digits)      // '79991234567'

// Định dạng một phần cho số điện thoại chưa đầy đủ
const partial = GeoPhone.getByPhoneFull('+7 (999) 123', true)
console.log(partial.format)     // '+7-999-123'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};