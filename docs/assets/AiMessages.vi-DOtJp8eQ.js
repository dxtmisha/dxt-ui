import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiMessages - Trình quản lý lịch sử hội thoại`}),`
`,c.jsx(t.h1,{id:`lớp-aimessages`,children:`Lớp AiMessages`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiMessages`}),` quản lý lịch sử hội thoại nhiều lượt (`,c.jsx(t.code,{children:`ModelMessage[]`}),` kèm siêu dữ liệu có thể tuần tự hóa `,c.jsx(t.code,{children:`AiMessageEntry`}),`) cho các phiên trò chuyện `,c.jsx(t.code,{children:`@dxtmisha/ai`}),`. Lớp hỗ trợ sao chép phòng vệ, các phương thức theo vai trò, tìm lượt người dùng cuối, hoàn tác/phân nhánh, tuần tự hóa JSON và cắt bớt theo cửa sổ trượt thông qua `,c.jsx(t.code,{children:`maxMessages`}),` và `,c.jsx(t.code,{children:`trimToUserStart`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sao chép phòng vệ`}),` — sao chép các đối tượng `,c.jsx(t.code,{children:`ModelMessage`}),` và mảng thành phần nội dung ở đầu vào lẫn đầu ra để tránh biến đổi trạng thái từ bên ngoài.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Theo dõi siêu dữ liệu`}),` — lưu trữ `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`createdAt`}),`, `,c.jsx(t.code,{children:`usage`}),` và `,c.jsx(t.code,{children:`model`}),` cho từng mục thông qua `,c.jsx(t.code,{children:`AiMessageEntry`}),` và `,c.jsx(t.code,{children:`AiMessageMeta`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cắt bớt theo cửa sổ trượt`}),` — áp dụng giới hạn `,c.jsx(t.code,{children:`maxMessages`}),` (số nguyên dương hữu hạn), loại bỏ tin nhắn `,c.jsx(t.code,{children:`'tool'`}),` mồ côi ở đầu và tùy chọn bỏ các lượt không phải `,c.jsx(t.code,{children:`'user'`}),` ở đầu khi bật `,c.jsx(t.code,{children:`trimToUserStart`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hoàn tác & tuần tự hóa`}),` — hỗ trợ `,c.jsx(t.code,{children:`removeLast()`}),`, `,c.jsx(t.code,{children:`updateAt()`}),`, `,c.jsx(t.code,{children:`truncateFrom()`}),`, `,c.jsx(t.code,{children:`toJSON()`}),` và `,c.jsx(t.code,{children:`fromJSON()`}),` để lưu và khôi phục phiên trò chuyện.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiMessages(
  messages?: ModelMessage[],
  maxMessages?: number,
  trimToUserStart?: boolean
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`messages: ModelMessage[] = []`}),` — danh sách tin nhắn ban đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxMessages?: number`}),` — giới hạn số lượng tin nhắn tối đa (chỉ nhận số nguyên dương hữu hạn).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`trimToUserStart: boolean = false`}),` — có bỏ các tin nhắn không phải `,c.jsx(t.code,{children:`'user'`}),` ở đầu khi cắt bớt hay không.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`kiểm-tra-trạng-thái`,children:`Kiểm tra trạng thái`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isEmpty(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi lịch sử hội thoại không có tin nhắn nào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isTrimToUserStart(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi các tin nhắn không phải `,c.jsx(t.code,{children:`'user'`}),` ở đầu bị loại bỏ lúc cắt bớt.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`đọc-lịch-sử`,children:`Đọc lịch sử`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): ModelMessage[]`}),` — Trả về bản sao phòng vệ của toàn bộ `,c.jsx(t.code,{children:`ModelMessage`}),` đã lưu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEntries(): AiMessageEntry[]`}),` — Trả về bản sao phòng vệ của toàn bộ bản ghi `,c.jsx(t.code,{children:`AiMessageEntry`}),` kèm siêu dữ liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEntry(index: number): AiMessageEntry | undefined`}),` — Trả về bản sao của bản ghi tại `,c.jsx(t.code,{children:`index`}),`, hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu ngoài phạm vi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLast(): ModelMessage | undefined`}),` — Trả về bản sao của tin nhắn gần nhất, hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu rỗng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastUserIndex(): number`}),` — Trả về chỉ mục (từ 0) của tin nhắn `,c.jsx(t.code,{children:`'user'`}),` gần nhất, hoặc `,c.jsx(t.code,{children:`-1`}),` nếu không có.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLength(): number`}),` — Trả về số lượng tin nhắn đang lưu trữ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMaxMessages(): number | undefined`}),` — Trả về giới hạn `,c.jsx(t.code,{children:`maxMessages`}),` đã cấu hình nếu có.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cập-nhật--thêm-tin-nhắn`,children:`Cập nhật & thêm tin nhắn`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(messages?: ModelMessage[]): this`}),` — Thay thế toàn bộ lịch sử bằng bản sao của `,c.jsx(t.code,{children:`messages`}),` (mặc định `,c.jsx(t.code,{children:`[]`}),`) và áp dụng cắt bớt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setEntries(entries?: AiMessageEntry[]): this`}),` — Thay thế toàn bộ lịch sử bằng bản sao các bản ghi `,c.jsx(t.code,{children:`AiMessageEntry`}),` (mặc định `,c.jsx(t.code,{children:`[]`}),`) và áp dụng cắt bớt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setMaxMessages(maxMessages?: number): this`}),` — Đặt hoặc xóa giới hạn `,c.jsx(t.code,{children:`maxMessages`}),` và cắt bớt lịch sử ngay lập tức.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTrimToUserStart(trimToUserStart: boolean): this`}),` — Bật hoặc tắt việc bỏ các lượt không phải `,c.jsx(t.code,{children:`'user'`}),` ở đầu và cắt bớt lịch sử.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(message: ModelMessage, meta?: AiMessageMeta): this`}),` — Thêm một tin nhắn kèm siêu dữ liệu tùy chọn và áp dụng cắt bớt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addAssistant(content: string, meta?: AiMessageMeta): this`}),` — Thêm tin nhắn văn bản của trợ lý (`,c.jsx(t.code,{children:`'assistant'`}),`) kèm siêu dữ liệu tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(messages: ModelMessage[], meta?: AiMessageMeta): this`}),` — Thêm nhiều tin nhắn (áp dụng `,c.jsx(t.code,{children:`meta`}),` cho tin nhắn cuối) và cắt bớt lịch sử.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addUser(content: string | Array<FilePart | TextPart>, meta?: AiMessageMeta): this`}),` — Thêm tin nhắn văn bản hoặc đa phương thức của người dùng (`,c.jsx(t.code,{children:`'user'`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`hoàn-tác--tuần-tự-hóa`,children:`Hoàn tác & tuần tự hóa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeLast(): ModelMessage | undefined`}),` — Xóa và trả về bản sao của tin nhắn gần nhất, hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu rỗng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updateAt(index: number, message: ModelMessage, meta?: AiMessageMeta): boolean`}),` — Thay thế tin nhắn tại `,c.jsx(t.code,{children:`index`}),`, giữ nguyên `,c.jsx(t.code,{children:`id`}),` và `,c.jsx(t.code,{children:`createdAt`}),` trừ khi được ghi đè trong `,c.jsx(t.code,{children:`meta`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Xóa toàn bộ tin nhắn hội thoại đã lưu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`truncateFrom(index: number): this`}),` — Xóa toàn bộ tin nhắn bắt đầu từ vị trí `,c.jsx(t.code,{children:`index`}),` (bao gồm cả `,c.jsx(t.code,{children:`index`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toJSON(): AiMessagesSnapshot`}),` — Xuất các bản ghi lịch sử và thiết lập cắt bớt thành bản chụp có thể tuần tự hóa JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fromJSON(snapshot: AiMessagesSnapshot): this`}),` — Khôi phục các bản ghi lịch sử và thiết lập cắt bớt từ `,c.jsx(t.code,{children:`AiMessagesSnapshot`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiMessages } from '@dxtmisha/ai'

const history = new AiMessages([], 10, true)

history
  .addUser('Tóm tắt chế độ strict của TypeScript.')
  .addAssistant('Chế độ strict bật các kiểm tra kiểu chặt chẽ hơn.', { model: 'gpt-4.1' })

const snapshot = history.toJSON()
const restored = new AiMessages().fromJSON(snapshot)

console.log(restored.getLength()) // 2
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aimessagemeta`,children:`AiMessageMeta`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — Mã định danh tin nhắn duy nhất tùy chọn (tự động tạo nếu bỏ qua).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt?: number`}),` — Dấu thời gian tạo theo mili-giây tùy chọn (mặc định `,c.jsx(t.code,{children:`Date.now()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: LanguageModelUsage`}),` — Mức tiêu thụ token tùy chọn được ghi nhận cho tin nhắn này.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model?: string`}),` — Mã định danh mô hình đã tạo ra tin nhắn này.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aimessageentry`,children:`AiMessageEntry`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: string`}),` — Mã định danh tin nhắn duy nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt: number`}),` — Dấu thời gian tạo theo mili-giây.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message: ModelMessage`}),` — Dữ liệu tin nhắn mô hình Vercel AI SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: LanguageModelUsage`}),` — Mức tiêu thụ token tùy chọn được ghi nhận cho tin nhắn này.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model?: string`}),` — Mã định danh mô hình đã tạo ra tin nhắn này.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aimessagessnapshot`,children:`AiMessagesSnapshot`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`messages: AiMessageEntry[]`}),` — Các bản ghi tin nhắn đã lưu kèm siêu dữ liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxMessages?: number`}),` — Giới hạn số lượng tin nhắn theo cửa sổ trượt tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`trimToUserStart?: boolean`}),` — Có loại bỏ các tin nhắn không phải người dùng ở đầu khi cắt bớt hay không.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};