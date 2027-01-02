import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/parseAiDataUrl - Разбор Base64 Data URL`}),`
`,c.jsx(t.h1,{id:`parseaidataurl`,children:c.jsx(t.code,{children:`parseAiDataUrl`})}),`
`,c.jsxs(t.p,{children:[`Разбирает base64 `,c.jsx(t.code,{children:`data:`}),` URL по RFC 2397 (`,c.jsx(t.code,{children:`data:<mime>[;<param>...];base64,<payload>`}),`) на извлечённый MIME-тип и сырую полезную нагрузку base64. Возвращает `,c.jsx(t.code,{children:`undefined`}),`, если входная строка не является валидным непустым base64 data URL.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Обрезает ведущие и завершающие пробелы входной строки и сразу возвращает `,c.jsx(t.code,{children:`undefined`}),` для пустой строки.`]}),`
`,c.jsxs(t.li,{children:[`Сопоставляет схему `,c.jsx(t.code,{children:`data:`}),` и маркер `,c.jsx(t.code,{children:`;base64,`}),` `,c.jsx(t.strong,{children:`без учёта регистра`}),` (`,c.jsx(t.code,{children:`DATA:`}),`, `,c.jsx(t.code,{children:`;BASE64,`}),`), поддерживая опциональные параметры MIME-типа по RFC 2397 (например, `,c.jsx(t.code,{children:`;charset=utf-8`}),`) перед `,c.jsx(t.code,{children:`;base64,`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Сохраняет `,c.jsx(t.strong,{children:`многострочные base64-данные RFC 2045`}),` (`,c.jsx(t.code,{children:`\\r\\n`}),` / `,c.jsx(t.code,{children:`\\n`}),`), обрезая крайние пробелы вокруг полезной нагрузки; возвращает `,c.jsx(t.code,{children:`undefined`}),`, если полезная нагрузка пуста или состоит только из пробелов.`]}),`
`,c.jsxs(t.li,{children:[`Обрезает пробелы вокруг MIME-типа и полностью опускает свойство `,c.jsx(t.code,{children:`mime`}),`, если сегмент MIME пуст или состоит только из пробелов (например, `,c.jsx(t.code,{children:`data:;base64,...`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string`}),` — Проверяемая строка data URL для разбора.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AiParsedDataUrl | undefined`}),` — Объект с разобранными компонентами или `,c.jsx(t.code,{children:`undefined`}),`, если строка не является валидным непустым base64 data URL:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime?: string`}),` — Извлечённый MIME-тип, если он указан и не пуст.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base64: string`}),` — Сырые данные base64 без префикса `,c.jsx(t.code,{children:`data:`}),` URL.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { parseAiDataUrl } from '@dxtmisha/ai'

parseAiDataUrl('data:image/png;base64,iVBORw0KGgo=')
// { mime: 'image/png', base64: 'iVBORw0KGgo=' }

parseAiDataUrl('data:text/plain;charset=utf-8;base64,SGVsbG8=')
// { mime: 'text/plain', base64: 'SGVsbG8=' }

parseAiDataUrl('data:;base64,SGVsbG8=')
// { base64: 'SGVsbG8=' }

parseAiDataUrl('https://example.com/image.png')
// undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};