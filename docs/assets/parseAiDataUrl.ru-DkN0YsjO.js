import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/parseAiDataUrl - Разбор Base64 Data URL`}),`
`,c.jsx(n.h1,{id:`parseaidataurl`,children:c.jsx(n.code,{children:`parseAiDataUrl`})}),`
`,c.jsxs(n.p,{children:[`Разбирает base64 `,c.jsx(n.code,{children:`data:`}),` URL по RFC 2397 (`,c.jsx(n.code,{children:`data:<mime>[;<param>...];base64,<payload>`}),`) на извлечённый MIME-тип и сырую полезную нагрузку base64. Возвращает `,c.jsx(n.code,{children:`undefined`}),`, если входная строка не является валидным непустым base64 data URL.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Обрезает ведущие и завершающие пробелы входной строки и сразу возвращает `,c.jsx(n.code,{children:`undefined`}),` для пустой строки.`]}),`
`,c.jsxs(n.li,{children:[`Сопоставляет схему `,c.jsx(n.code,{children:`data:`}),` и маркер `,c.jsx(n.code,{children:`;base64,`}),` `,c.jsx(n.strong,{children:`без учёта регистра`}),` (`,c.jsx(n.code,{children:`DATA:`}),`, `,c.jsx(n.code,{children:`;BASE64,`}),`), поддерживая опциональные параметры MIME-типа по RFC 2397 (например, `,c.jsx(n.code,{children:`;charset=utf-8`}),`) перед `,c.jsx(n.code,{children:`;base64,`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Сохраняет `,c.jsx(n.strong,{children:`многострочные base64-данные RFC 2045`}),` (`,c.jsx(n.code,{children:`\\r\\n`}),` / `,c.jsx(n.code,{children:`\\n`}),`), обрезая крайние пробелы вокруг полезной нагрузки; возвращает `,c.jsx(n.code,{children:`undefined`}),`, если полезная нагрузка пуста или состоит только из пробелов.`]}),`
`,c.jsxs(n.li,{children:[`Обрезает пробелы вокруг MIME-типа и полностью опускает свойство `,c.jsx(n.code,{children:`mime`}),`, если сегмент MIME пуст или состоит только из пробелов (например, `,c.jsx(n.code,{children:`data:;base64,...`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string`}),` — Проверяемая строка data URL для разбора.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AiParsedDataUrl | undefined`}),` — Объект с разобранными компонентами или `,c.jsx(n.code,{children:`undefined`}),`, если строка не является валидным непустым base64 data URL:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime?: string`}),` — Извлечённый MIME-тип, если он указан и не пуст.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base64: string`}),` — Сырые данные base64 без префикса `,c.jsx(n.code,{children:`data:`}),` URL.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { parseAiDataUrl } from '@dxtmisha/ai'

parseAiDataUrl('data:image/png;base64,iVBORw0KGgo=')
// { mime: 'image/png', base64: 'iVBORw0KGgo=' }

parseAiDataUrl('data:text/plain;charset=utf-8;base64,SGVsbG8=')
// { mime: 'text/plain', base64: 'SGVsbG8=' }

parseAiDataUrl('data:;base64,SGVsbG8=')
// { base64: 'SGVsbG8=' }

parseAiDataUrl('https://example.com/image.png')
// undefined
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};