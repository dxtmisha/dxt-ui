import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/toAiFileParts - Преобразование файлов в FilePart[]`}),`
`,c.jsx(t.h1,{id:`toaifileparts`,children:c.jsx(t.code,{children:`toAiFileParts`})}),`
`,c.jsxs(t.p,{children:[`Преобразует список элементов `,c.jsx(t.code,{children:`AiFileItem`}),` (файлов или изображений, заданных через `,c.jsx(t.code,{children:`url`}),` или `,c.jsx(t.code,{children:`base64`}),`) в массив блоков `,c.jsx(t.code,{children:`FilePart[]`}),` формата Vercel AI SDK для мультимодальных сообщений пользователя.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Немедленно возвращает `,c.jsx(t.code,{children:`[]`}),` для пустого массива.`]}),`
`,c.jsxs(t.li,{children:[`Если задан `,c.jsx(t.code,{children:`url`}),`, обрезает пробелы и парсит строку в экземпляр `,c.jsx(t.code,{children:`URL`}),`. При некорректном URL регистрирует ошибку через `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'ai-files'`}),`, `,c.jsx(t.code,{children:`code: 'invalidUrl'`}),`) и безопасно переходит к `,c.jsx(t.code,{children:`base64`}),` (если задан) либо пропускает элемент.`]}),`
`,c.jsxs(t.li,{children:[`Если задан `,c.jsx(t.code,{children:`base64`}),` (`,c.jsx(t.code,{children:`!== undefined`}),`), делегирует разбор функции `,c.jsx(t.code,{children:`parseAiDataUrl`}),` для распаковки base64 `,c.jsx(t.code,{children:`data:<mime>[;<param>...];base64,<payload>`}),` URL по `,c.jsx(t.strong,{children:`RFC 2397`}),` (с поддержкой параметров MIME-типа, например `,c.jsx(t.code,{children:`;charset=utf-8`}),`, регистронезависимых токенов `,c.jsx(t.code,{children:`data:`}),` / `,c.jsx(t.code,{children:`;base64,`}),`, обрезки крайних пробелов, многострочных данных RFC 2045 и фолбэка на `,c.jsx(t.code,{children:`mime`}),` при пустом MIME в заголовке). Несовпадающие или сырые строки передаются в `,c.jsx(t.code,{children:`FilePart`}),` напрямую с исходным `,c.jsx(t.code,{children:`mime`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Добавляет поле `,c.jsx(t.code,{children:`filename`}),` только при его непустом значении.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: readonly AiFileItem[]`}),` — Список файлов или изображений для преобразования:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime: string`}),` — MIME-тип файла (например, `,c.jsx(t.code,{children:`'application/pdf'`}),`, `,c.jsx(t.code,{children:`'image/png'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filename?: string`}),` — Опциональное имя файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base64?: string`}),` — Сырое содержимое в кодировке base64 или base64 `,c.jsx(t.code,{children:`data:`}),` URL по RFC 2397.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url?: string`}),` — Строка URL файла (имеет приоритет над `,c.jsx(t.code,{children:`base64`}),`, если валидна).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`FilePart[]`}),` — Массив нормализованных файловых частей Vercel AI SDK (`,c.jsx(t.code,{children:`{ type: 'file', mediaType, data, filename? }`}),`).`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toAiFileParts } from '@dxtmisha/ai'

const parts = toAiFileParts([
  { mime: 'application/pdf', filename: 'spec.pdf', base64: 'JVBERi0xLjQ=' },
  { mime: 'application/octet-stream', base64: 'data:text/plain;charset=utf-8;base64,SGVsbG8=' },
  { mime: 'text/plain', url: 'https://example.com/notes.txt' }
])

// [
//   { type: 'file', mediaType: 'application/pdf', filename: 'spec.pdf', data: 'JVBERi0xLjQ=' },
//   { type: 'file', mediaType: 'text/plain', data: 'SGVsbG8=' },
//   { type: 'file', mediaType: 'text/plain', data: URL('https://example.com/notes.txt') }
// ]
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};