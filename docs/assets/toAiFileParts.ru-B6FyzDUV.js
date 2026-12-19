import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Functions/toAiFileParts - Преобразование файлов в FilePart[]`}),`
`,c.jsx(n.h1,{id:`toaifileparts`,children:c.jsx(n.code,{children:`toAiFileParts`})}),`
`,c.jsxs(n.p,{children:[`Преобразует список элементов `,c.jsx(n.code,{children:`AiFileItem`}),` (файлов или изображений, заданных через `,c.jsx(n.code,{children:`url`}),` или `,c.jsx(n.code,{children:`base64`}),`) в массив блоков `,c.jsx(n.code,{children:`FilePart[]`}),` формата Vercel AI SDK для мультимодальных сообщений пользователя.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Немедленно возвращает `,c.jsx(n.code,{children:`[]`}),` для пустого массива.`]}),`
`,c.jsxs(n.li,{children:[`Если задан `,c.jsx(n.code,{children:`url`}),`, обрезает пробелы и парсит строку в экземпляр `,c.jsx(n.code,{children:`URL`}),`. При некорректном URL регистрирует ошибку через `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'ai-files'`}),`, `,c.jsx(n.code,{children:`code: 'invalidUrl'`}),`) и безопасно переходит к `,c.jsx(n.code,{children:`base64`}),` (если задан) либо пропускает элемент.`]}),`
`,c.jsxs(n.li,{children:[`Если задан `,c.jsx(n.code,{children:`base64`}),` (`,c.jsx(n.code,{children:`!== undefined`}),`), делегирует разбор функции `,c.jsx(n.code,{children:`parseAiDataUrl`}),` для распаковки base64 `,c.jsx(n.code,{children:`data:<mime>[;<param>...];base64,<payload>`}),` URL по `,c.jsx(n.strong,{children:`RFC 2397`}),` (с поддержкой параметров MIME-типа, например `,c.jsx(n.code,{children:`;charset=utf-8`}),`, регистронезависимых токенов `,c.jsx(n.code,{children:`data:`}),` / `,c.jsx(n.code,{children:`;base64,`}),`, обрезки крайних пробелов, многострочных данных RFC 2045 и фолбэка на `,c.jsx(n.code,{children:`mime`}),` при пустом MIME в заголовке). Несовпадающие или сырые строки передаются в `,c.jsx(n.code,{children:`FilePart`}),` напрямую с исходным `,c.jsx(n.code,{children:`mime`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Добавляет поле `,c.jsx(n.code,{children:`filename`}),` только при его непустом значении.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: readonly AiFileItem[]`}),` — Список файлов или изображений для преобразования:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime: string`}),` — MIME-тип файла (например, `,c.jsx(n.code,{children:`'application/pdf'`}),`, `,c.jsx(n.code,{children:`'image/png'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filename?: string`}),` — Опциональное имя файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base64?: string`}),` — Сырое содержимое в кодировке base64 или base64 `,c.jsx(n.code,{children:`data:`}),` URL по RFC 2397.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url?: string`}),` — Строка URL файла (имеет приоритет над `,c.jsx(n.code,{children:`base64`}),`, если валидна).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`FilePart[]`}),` — Массив нормализованных файловых частей Vercel AI SDK (`,c.jsx(n.code,{children:`{ type: 'file', mediaType, data, filename? }`}),`).`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toAiFileParts } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};