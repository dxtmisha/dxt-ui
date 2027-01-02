import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiFiles - Менеджер файловых вложений`}),`
`,c.jsx(t.h1,{id:`класс-aifiles`,children:`Класс AiFiles`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiFiles<TItem extends AiFileItem = AiFileItem>`}),` управляет накопленными файловыми вложениями для запросов `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` (`,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`reset`}),`) и преобразует их в блоки `,c.jsx(t.code,{children:`FilePart[]`}),` Vercel AI SDK с помощью `,c.jsx(t.code,{children:`toAiFileParts`}),`. Также служит базовым классом для `,c.jsx(t.code,{children:`AiImages`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Дженерик-типизация элементов`}),` — параметризуется типом `,c.jsx(t.code,{children:`TItem extends AiFileItem = AiFileItem`}),`, сохраняя точные типы элементов в наследниках (например, `,c.jsx(t.code,{children:`AiImages`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защитная иммутабельность`}),` — клонирует объекты элементов при `,c.jsx(t.code,{children:`add()`}),` и возвращает копии элементов в новом массиве при `,c.jsx(t.code,{children:`get()`}),`, защищая внутреннее состояние от внешних мутаций.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с Vercel AI SDK`}),` — делегирует преобразование функции `,c.jsx(t.code,{children:`toAiFileParts`}),`, безопасно обрабатывая вложения по `,c.jsx(t.code,{children:`url`}),` и `,c.jsx(t.code,{children:`base64`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Цепочка вызовов и SSR-безопасность`}),` — `,c.jsx(t.code,{children:`add()`}),` и `,c.jsx(t.code,{children:`reset()`}),` возвращают `,c.jsx(t.code,{children:`this`}),`; класс полностью изоморфен и не зависит от браузерных API.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): TItem[]`}),` — Возвращает поверхностную копию накопленного списка файлов с клонированными элементами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(file: TItem): this`}),` — Добавляет копию элемента файла в накопленный список и возвращает текущий экземпляр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Очищает весь накопленный список файлов и возвращает текущий экземпляр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toParts(): FilePart[]`}),` — Преобразует накопленные файлы в блоки `,c.jsx(t.code,{children:`FilePart[]`}),` Vercel AI SDK с помощью `,c.jsx(t.code,{children:`toAiFileParts`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiFiles } from '@dxtmisha/ai'

const files = new AiFiles()

files
  .add({ mime: 'application/pdf', filename: 'spec.pdf', base64: 'JVBERi0xLjQ=' })
  .add({ mime: 'text/plain', url: 'https://example.com/notes.txt' })

console.log(files.get())
console.log(files.toParts())

files.reset()
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aifileitem`,children:`AiFileItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime: string`}),` — MIME-тип файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filename?: string`}),` — Опциональное имя файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base64?: string`}),` — Строка файла в кодировке base64.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url?: string`}),` — Строка URL файла.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};