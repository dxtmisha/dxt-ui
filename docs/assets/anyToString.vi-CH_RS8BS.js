import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/anyToString - Chuyển đổi một giá trị thành chuỗi`}),`
`,l.jsx(n.h1,{id:`anytostring`,children:l.jsx(n.code,{children:`anyToString`})}),`
`,l.jsx(n.p,{children:`Tiện ích để chuyển đổi an toàn bất kỳ giá trị đầu vào nào thành kiểu chuỗi theo các quy tắc chuyển đổi xác định.`}),`
`,l.jsx(n.h3,{id:`tính-năng-chính`,children:`Tính năng chính:`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`An toàn & Bền bỉ`}),`: Không bao giờ ném lỗi runtime khi gặp `,l.jsx(n.code,{children:`null`}),`, `,l.jsx(n.code,{children:`undefined`}),`, tham chiếu vòng trong đối tượng, `,l.jsx(n.code,{children:`Symbol`}),` hoặc `,l.jsx(n.code,{children:`BigInt`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Tuần tự hóa Boolean linh hoạt`}),`: Mặc định chuyển đổi `,l.jsx(n.code,{children:`true`}),` thành `,l.jsx(n.code,{children:`'1'`}),` và `,l.jsx(n.code,{children:`false`}),` thành `,l.jsx(n.code,{children:`'0'`}),` cho các thuộc tính form HTML và query param, hoặc trả về `,l.jsx(n.code,{children:`'true'`}),` và `,l.jsx(n.code,{children:`'false'`}),` khi `,l.jsx(n.code,{children:`isBooleanString: true`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Tuần tự hóa mảng linh hoạt`}),`: Mặc định nối các phần tử mảng nguyên thủy bằng dấu phẩy, hoặc tuần tự hóa thành JSON khi có đối tượng lồng nhau hoặc khi tắt `,l.jsx(n.code,{children:`isArrayString`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Bảo vệ chống tham chiếu vòng`}),`: Tự động chuyển hướng an toàn sang `,l.jsx(n.code,{children:`String()`}),` hoặc `,l.jsx(n.code,{children:`Object.prototype.toString`}),` nếu `,l.jsx(n.code,{children:`JSON.stringify`}),` thất bại do tham chiếu vòng.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Đẳng hình & An toàn với SSR`}),`: Hàm thuần túy, hoàn toàn không phụ thuộc vào các đối tượng toàn cục của trình duyệt hay DOM API.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value?: V`}),` — (Tùy chọn) Giá trị cần chuyển đổi.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`options: AnyToStringOptions = {}`}),` — (Tùy chọn) Tùy chọn cấu hình:`,`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`isArrayString?: boolean`}),` — Nếu `,l.jsx(n.code,{children:`true`}),`, các mảng phẳng không chứa đối tượng sẽ được nối bằng dấu phẩy; nếu `,l.jsx(n.code,{children:`false`}),`, tuần tự hóa thành chuỗi JSON (mặc định: `,l.jsx(n.code,{children:`true`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`isBooleanString?: boolean`}),` — Nếu `,l.jsx(n.code,{children:`true`}),`, giá trị boolean trả về `,l.jsx(n.code,{children:`'true'`}),` hoặc `,l.jsx(n.code,{children:`'false'`}),`; nếu `,l.jsx(n.code,{children:`false`}),`, trả về `,l.jsx(n.code,{children:`'1'`}),` hoặc `,l.jsx(n.code,{children:`'0'`}),` (mặc định: `,l.jsx(n.code,{children:`false`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`trim?: boolean`}),` — Nếu `,l.jsx(n.code,{children:`true`}),`, chuỗi kết quả sẽ được loại bỏ khoảng trắng thừa ở hai đầu (áp dụng cho giá trị chuỗi, mặc định: `,l.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Quy tắc chuyển đổi:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Chuỗi`}),`: Trả về nguyên bản (được cắt tỉa khoảng trắng nếu `,l.jsx(n.code,{children:`trim = true`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Giá trị rỗng`}),`: `,l.jsx(n.code,{children:`null`}),` và `,l.jsx(n.code,{children:`undefined`}),` trả về chuỗi rỗng `,l.jsx(n.code,{children:`''`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Mảng`}),`: Nếu `,l.jsx(n.code,{children:`isArrayString = true`}),` và mảng không chứa đối tượng, các phần tử được nối bằng dấu phẩy. Ngược lại được tuần tự hóa thành JSON.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Đối tượng`}),`: Chuyển đổi thành JSON thông qua `,l.jsx(n.code,{children:`JSON.stringify`}),`. Trong trường hợp có tham chiếu vòng hoặc lỗi tuần tự hóa, trả về `,l.jsx(n.code,{children:`String()`}),` hoặc `,l.jsx(n.code,{children:`Object.prototype.toString`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Boolean`}),`: Mặc định (`,l.jsx(n.code,{children:`isBooleanString = false`}),`), `,l.jsx(n.code,{children:`true`}),` chuyển thành `,l.jsx(n.code,{children:`'1'`}),` và `,l.jsx(n.code,{children:`false`}),` chuyển thành `,l.jsx(n.code,{children:`'0'`}),`. Nếu `,l.jsx(n.code,{children:`isBooleanString = true`}),`, trả về `,l.jsx(n.code,{children:`'true'`}),` hoặc `,l.jsx(n.code,{children:`'false'`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Các kiểu khác`}),`: Số, BigInt, Symbol, hàm, v.v. được chuyển đổi thông qua `,l.jsx(n.code,{children:`.toString()`}),`.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`string`}),` — Biểu diễn chuỗi của giá trị truyền vào.`]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { anyToString } from '@dxtmisha/functional-basic'

// 1. Chuỗi và cắt tỉa khoảng trắng
anyToString('  Hello  ')                          // 'Hello'
anyToString('  Hello  ', { trim: false })         // '  Hello  '
anyToString('')                                   // ''

// 2. Giá trị rỗng và bỏ qua tham số
anyToString(null)                                 // ''
anyToString(undefined)                            // ''
anyToString()                                     // ''

// 3. Giá trị Boolean (mặc định 1/0 hoặc chuỗi true/false)
anyToString(true)                                 // '1'
anyToString(false)                                // '0'
anyToString(true, { isBooleanString: true })      // 'true'
anyToString(false, { isBooleanString: true })     // 'false'

// 4. Mảng
anyToString([1, 2, 3])                            // '1,2,3'
anyToString([1, 2, 3], { isArrayString: false })  // '[1,2,3]'
anyToString([{ a: 1 }, 2])                        // '[{"a":1},2]'
anyToString([])                                   // ''

// 5. Đối tượng và khả năng phục hồi khi có tham chiếu vòng
anyToString({ a: 1 })                             // '{"a":1}'

const circular: Record<string, unknown> = { id: 1 }
circular.self = circular
anyToString(circular)                             // '[object Object]'

// 6. Số, BigInt và các kiểu đặc biệt
anyToString(123)                                  // '123'
anyToString(0)                                    // '0'
anyToString(BigInt(42))                           // '42'
anyToString(Symbol('test'))                       // 'Symbol(test)'
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};