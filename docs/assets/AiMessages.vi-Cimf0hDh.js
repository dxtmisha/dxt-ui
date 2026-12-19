import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiMessages - Trình quản lý lịch sử hội thoại`}),`
`,c.jsx(n.h1,{id:`lớp-aimessages`,children:`Lớp AiMessages`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiMessages`}),` quản lý lịch sử hội thoại nhiều lượt (`,c.jsx(n.code,{children:`ModelMessage[]`}),` kèm siêu dữ liệu có thể tuần tự hóa `,c.jsx(n.code,{children:`AiMessageEntry`}),`) cho các phiên trò chuyện `,c.jsx(n.code,{children:`@dxtmisha/ai`}),`. Lớp hỗ trợ sao chép phòng vệ, các phương thức theo vai trò, tìm lượt người dùng cuối, hoàn tác/phân nhánh, tuần tự hóa JSON và cắt bớt theo cửa sổ trượt thông qua `,c.jsx(n.code,{children:`maxMessages`}),` và `,c.jsx(n.code,{children:`trimToUserStart`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sao chép phòng vệ`}),` — sao chép các đối tượng `,c.jsx(n.code,{children:`ModelMessage`}),` và mảng thành phần nội dung ở đầu vào lẫn đầu ra để tránh biến đổi trạng thái từ bên ngoài.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Theo dõi siêu dữ liệu`}),` — lưu trữ `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`createdAt`}),`, `,c.jsx(n.code,{children:`usage`}),` và `,c.jsx(n.code,{children:`model`}),` cho từng mục thông qua `,c.jsx(n.code,{children:`AiMessageEntry`}),` và `,c.jsx(n.code,{children:`AiMessageMeta`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cắt bớt theo cửa sổ trượt`}),` — áp dụng giới hạn `,c.jsx(n.code,{children:`maxMessages`}),` (số nguyên dương hữu hạn), loại bỏ tin nhắn `,c.jsx(n.code,{children:`'tool'`}),` mồ côi ở đầu và tùy chọn bỏ các lượt không phải `,c.jsx(n.code,{children:`'user'`}),` ở đầu khi bật `,c.jsx(n.code,{children:`trimToUserStart`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hoàn tác & tuần tự hóa`}),` — hỗ trợ `,c.jsx(n.code,{children:`removeLast()`}),`, `,c.jsx(n.code,{children:`updateAt()`}),`, `,c.jsx(n.code,{children:`truncateFrom()`}),`, `,c.jsx(n.code,{children:`toJSON()`}),` và `,c.jsx(n.code,{children:`fromJSON()`}),` để lưu và khôi phục phiên trò chuyện.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiMessages(
  messages?: ModelMessage[],
  maxMessages?: number,
  trimToUserStart?: boolean
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`messages: ModelMessage[] = []`}),` — danh sách tin nhắn ban đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxMessages?: number`}),` — giới hạn số lượng tin nhắn tối đa (chỉ nhận số nguyên dương hữu hạn).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`trimToUserStart: boolean = false`}),` — có bỏ các tin nhắn không phải `,c.jsx(n.code,{children:`'user'`}),` ở đầu khi cắt bớt hay không.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`kiểm-tra-trạng-thái`,children:`Kiểm tra trạng thái`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isEmpty(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi lịch sử hội thoại không có tin nhắn nào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTrimToUserStart(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi các tin nhắn không phải `,c.jsx(n.code,{children:`'user'`}),` ở đầu bị loại bỏ lúc cắt bớt.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`đọc-lịch-sử`,children:`Đọc lịch sử`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): ModelMessage[]`}),` — Trả về bản sao phòng vệ của toàn bộ `,c.jsx(n.code,{children:`ModelMessage`}),` đã lưu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEntries(): AiMessageEntry[]`}),` — Trả về bản sao phòng vệ của toàn bộ bản ghi `,c.jsx(n.code,{children:`AiMessageEntry`}),` kèm siêu dữ liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEntry(index: number): AiMessageEntry | undefined`}),` — Trả về bản sao của bản ghi tại `,c.jsx(n.code,{children:`index`}),`, hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu ngoài phạm vi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLast(): ModelMessage | undefined`}),` — Trả về bản sao của tin nhắn gần nhất, hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu rỗng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastUserIndex(): number`}),` — Trả về chỉ mục (từ 0) của tin nhắn `,c.jsx(n.code,{children:`'user'`}),` gần nhất, hoặc `,c.jsx(n.code,{children:`-1`}),` nếu không có.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLength(): number`}),` — Trả về số lượng tin nhắn đang lưu trữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMaxMessages(): number | undefined`}),` — Trả về giới hạn `,c.jsx(n.code,{children:`maxMessages`}),` đã cấu hình nếu có.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cập-nhật--thêm-tin-nhắn`,children:`Cập nhật & thêm tin nhắn`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(messages?: ModelMessage[]): this`}),` — Thay thế toàn bộ lịch sử bằng bản sao của `,c.jsx(n.code,{children:`messages`}),` (mặc định `,c.jsx(n.code,{children:`[]`}),`) và áp dụng cắt bớt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setEntries(entries?: AiMessageEntry[]): this`}),` — Thay thế toàn bộ lịch sử bằng bản sao các bản ghi `,c.jsx(n.code,{children:`AiMessageEntry`}),` (mặc định `,c.jsx(n.code,{children:`[]`}),`) và áp dụng cắt bớt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setMaxMessages(maxMessages?: number): this`}),` — Đặt hoặc xóa giới hạn `,c.jsx(n.code,{children:`maxMessages`}),` và cắt bớt lịch sử ngay lập tức.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTrimToUserStart(trimToUserStart: boolean): this`}),` — Bật hoặc tắt việc bỏ các lượt không phải `,c.jsx(n.code,{children:`'user'`}),` ở đầu và cắt bớt lịch sử.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(message: ModelMessage, meta?: AiMessageMeta): this`}),` — Thêm một tin nhắn kèm siêu dữ liệu tùy chọn và áp dụng cắt bớt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addAssistant(content: string, meta?: AiMessageMeta): this`}),` — Thêm tin nhắn văn bản của trợ lý (`,c.jsx(n.code,{children:`'assistant'`}),`) kèm siêu dữ liệu tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList(messages: ModelMessage[], meta?: AiMessageMeta): this`}),` — Thêm nhiều tin nhắn (áp dụng `,c.jsx(n.code,{children:`meta`}),` cho tin nhắn cuối) và cắt bớt lịch sử.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addUser(content: string | Array<FilePart | TextPart>, meta?: AiMessageMeta): this`}),` — Thêm tin nhắn văn bản hoặc đa phương thức của người dùng (`,c.jsx(n.code,{children:`'user'`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`hoàn-tác--tuần-tự-hóa`,children:`Hoàn tác & tuần tự hóa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeLast(): ModelMessage | undefined`}),` — Xóa và trả về bản sao của tin nhắn gần nhất, hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu rỗng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updateAt(index: number, message: ModelMessage, meta?: AiMessageMeta): boolean`}),` — Thay thế tin nhắn tại `,c.jsx(n.code,{children:`index`}),`, giữ nguyên `,c.jsx(n.code,{children:`id`}),` và `,c.jsx(n.code,{children:`createdAt`}),` trừ khi được ghi đè trong `,c.jsx(n.code,{children:`meta`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Xóa toàn bộ tin nhắn hội thoại đã lưu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`truncateFrom(index: number): this`}),` — Xóa toàn bộ tin nhắn bắt đầu từ vị trí `,c.jsx(n.code,{children:`index`}),` (bao gồm cả `,c.jsx(n.code,{children:`index`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSON(): AiMessagesSnapshot`}),` — Xuất các bản ghi lịch sử và thiết lập cắt bớt thành bản chụp có thể tuần tự hóa JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fromJSON(snapshot: AiMessagesSnapshot): this`}),` — Khôi phục các bản ghi lịch sử và thiết lập cắt bớt từ `,c.jsx(n.code,{children:`AiMessagesSnapshot`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiMessages } from '@dxtmisha/ai'

const history = new AiMessages([], 10, true)

history
  .addUser('Tóm tắt chế độ strict của TypeScript.')
  .addAssistant('Chế độ strict bật các kiểm tra kiểu chặt chẽ hơn.', { model: 'gpt-4.1' })

const snapshot = history.toJSON()
const restored = new AiMessages().fromJSON(snapshot)

console.log(restored.getLength()) // 2
`})}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aimessagemeta`,children:`AiMessageMeta`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — Mã định danh tin nhắn duy nhất tùy chọn (tự động tạo nếu bỏ qua).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt?: number`}),` — Dấu thời gian tạo theo mili-giây tùy chọn (mặc định `,c.jsx(n.code,{children:`Date.now()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: LanguageModelUsage`}),` — Mức tiêu thụ token tùy chọn được ghi nhận cho tin nhắn này.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model?: string`}),` — Mã định danh mô hình đã tạo ra tin nhắn này.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aimessageentry`,children:`AiMessageEntry`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: string`}),` — Mã định danh tin nhắn duy nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt: number`}),` — Dấu thời gian tạo theo mili-giây.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message: ModelMessage`}),` — Dữ liệu tin nhắn mô hình Vercel AI SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: LanguageModelUsage`}),` — Mức tiêu thụ token tùy chọn được ghi nhận cho tin nhắn này.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model?: string`}),` — Mã định danh mô hình đã tạo ra tin nhắn này.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aimessagessnapshot`,children:`AiMessagesSnapshot`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`messages: AiMessageEntry[]`}),` — Các bản ghi tin nhắn đã lưu kèm siêu dữ liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxMessages?: number`}),` — Giới hạn số lượng tin nhắn theo cửa sổ trượt tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`trimToUserStart?: boolean`}),` — Có loại bỏ các tin nhắn không phải người dùng ở đầu khi cắt bớt hay không.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};