import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/anyToString - Chuyển đổi một giá trị thành chuỗi`}),`
`,l.jsx(t.h1,{id:`anytostring`,children:l.jsx(t.code,{children:`anyToString`})}),`
`,l.jsx(t.p,{children:`Tiện ích để chuyển đổi an toàn bất kỳ giá trị đầu vào nào thành kiểu chuỗi theo các quy tắc chuyển đổi xác định.`}),`
`,l.jsx(t.h3,{id:`tính-năng-chính`,children:`Tính năng chính:`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`An toàn & Bền bỉ`}),`: Không bao giờ ném lỗi runtime khi gặp `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`, tham chiếu vòng trong đối tượng, `,l.jsx(t.code,{children:`Symbol`}),` hoặc `,l.jsx(t.code,{children:`BigInt`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Tuần tự hóa Boolean linh hoạt`}),`: Mặc định chuyển đổi `,l.jsx(t.code,{children:`true`}),` thành `,l.jsx(t.code,{children:`'1'`}),` và `,l.jsx(t.code,{children:`false`}),` thành `,l.jsx(t.code,{children:`'0'`}),` cho các thuộc tính form HTML và query param, hoặc trả về `,l.jsx(t.code,{children:`'true'`}),` và `,l.jsx(t.code,{children:`'false'`}),` khi `,l.jsx(t.code,{children:`isBooleanString: true`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Tuần tự hóa mảng linh hoạt`}),`: Mặc định nối các phần tử mảng nguyên thủy bằng dấu phẩy, hoặc tuần tự hóa thành JSON khi có đối tượng lồng nhau hoặc khi tắt `,l.jsx(t.code,{children:`isArrayString`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Bảo vệ chống tham chiếu vòng`}),`: Tự động chuyển hướng an toàn sang `,l.jsx(t.code,{children:`String()`}),` hoặc `,l.jsx(t.code,{children:`Object.prototype.toString`}),` nếu `,l.jsx(t.code,{children:`JSON.stringify`}),` thất bại do tham chiếu vòng.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Đẳng hình & An toàn với SSR`}),`: Hàm thuần túy, hoàn toàn không phụ thuộc vào các đối tượng toàn cục của trình duyệt hay DOM API.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value?: V`}),` — (Tùy chọn) Giá trị cần chuyển đổi.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`options: AnyToStringOptions = {}`}),` — (Tùy chọn) Tùy chọn cấu hình:`,`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`isArrayString?: boolean`}),` — Nếu `,l.jsx(t.code,{children:`true`}),`, các mảng phẳng không chứa đối tượng sẽ được nối bằng dấu phẩy; nếu `,l.jsx(t.code,{children:`false`}),`, tuần tự hóa thành chuỗi JSON (mặc định: `,l.jsx(t.code,{children:`true`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`isBooleanString?: boolean`}),` — Nếu `,l.jsx(t.code,{children:`true`}),`, giá trị boolean trả về `,l.jsx(t.code,{children:`'true'`}),` hoặc `,l.jsx(t.code,{children:`'false'`}),`; nếu `,l.jsx(t.code,{children:`false`}),`, trả về `,l.jsx(t.code,{children:`'1'`}),` hoặc `,l.jsx(t.code,{children:`'0'`}),` (mặc định: `,l.jsx(t.code,{children:`false`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`trim?: boolean`}),` — Nếu `,l.jsx(t.code,{children:`true`}),`, chuỗi kết quả sẽ được loại bỏ khoảng trắng thừa ở hai đầu (áp dụng cho giá trị chuỗi, mặc định: `,l.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Quy tắc chuyển đổi:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Chuỗi`}),`: Trả về nguyên bản (được cắt tỉa khoảng trắng nếu `,l.jsx(t.code,{children:`trim = true`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Giá trị rỗng`}),`: `,l.jsx(t.code,{children:`null`}),` và `,l.jsx(t.code,{children:`undefined`}),` trả về chuỗi rỗng `,l.jsx(t.code,{children:`''`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Mảng`}),`: Nếu `,l.jsx(t.code,{children:`isArrayString = true`}),` và mảng không chứa đối tượng, các phần tử được nối bằng dấu phẩy. Ngược lại được tuần tự hóa thành JSON.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Đối tượng`}),`: Chuyển đổi thành JSON thông qua `,l.jsx(t.code,{children:`JSON.stringify`}),`. Trong trường hợp có tham chiếu vòng hoặc lỗi tuần tự hóa, trả về `,l.jsx(t.code,{children:`String()`}),` hoặc `,l.jsx(t.code,{children:`Object.prototype.toString`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Boolean`}),`: Mặc định (`,l.jsx(t.code,{children:`isBooleanString = false`}),`), `,l.jsx(t.code,{children:`true`}),` chuyển thành `,l.jsx(t.code,{children:`'1'`}),` và `,l.jsx(t.code,{children:`false`}),` chuyển thành `,l.jsx(t.code,{children:`'0'`}),`. Nếu `,l.jsx(t.code,{children:`isBooleanString = true`}),`, trả về `,l.jsx(t.code,{children:`'true'`}),` hoặc `,l.jsx(t.code,{children:`'false'`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Các kiểu khác`}),`: Số, BigInt, Symbol, hàm, v.v. được chuyển đổi thông qua `,l.jsx(t.code,{children:`.toString()`}),`.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`string`}),` — Biểu diễn chuỗi của giá trị truyền vào.`]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};