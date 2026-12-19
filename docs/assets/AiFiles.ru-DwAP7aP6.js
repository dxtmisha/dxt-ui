import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiFiles - Менеджер файловых вложений`}),`
`,c.jsx(n.h1,{id:`класс-aifiles`,children:`Класс AiFiles`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiFiles<TItem extends AiFileItem = AiFileItem>`}),` управляет накопленными файловыми вложениями для запросов `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` (`,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`reset`}),`) и преобразует их в блоки `,c.jsx(n.code,{children:`FilePart[]`}),` Vercel AI SDK с помощью `,c.jsx(n.code,{children:`toAiFileParts`}),`. Также служит базовым классом для `,c.jsx(n.code,{children:`AiImages`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Дженерик-типизация элементов`}),` — параметризуется типом `,c.jsx(n.code,{children:`TItem extends AiFileItem = AiFileItem`}),`, сохраняя точные типы элементов в наследниках (например, `,c.jsx(n.code,{children:`AiImages`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защитная иммутабельность`}),` — клонирует объекты элементов при `,c.jsx(n.code,{children:`add()`}),` и возвращает копии элементов в новом массиве при `,c.jsx(n.code,{children:`get()`}),`, защищая внутреннее состояние от внешних мутаций.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с Vercel AI SDK`}),` — делегирует преобразование функции `,c.jsx(n.code,{children:`toAiFileParts`}),`, безопасно обрабатывая вложения по `,c.jsx(n.code,{children:`url`}),` и `,c.jsx(n.code,{children:`base64`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Цепочка вызовов и SSR-безопасность`}),` — `,c.jsx(n.code,{children:`add()`}),` и `,c.jsx(n.code,{children:`reset()`}),` возвращают `,c.jsx(n.code,{children:`this`}),`; класс полностью изоморфен и не зависит от браузерных API.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): TItem[]`}),` — Возвращает поверхностную копию накопленного списка файлов с клонированными элементами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(file: TItem): this`}),` — Добавляет копию элемента файла в накопленный список и возвращает текущий экземпляр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Очищает весь накопленный список файлов и возвращает текущий экземпляр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toParts(): FilePart[]`}),` — Преобразует накопленные файлы в блоки `,c.jsx(n.code,{children:`FilePart[]`}),` Vercel AI SDK с помощью `,c.jsx(n.code,{children:`toAiFileParts`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiFiles } from '@dxtmisha/ai'

const files = new AiFiles()

files
  .add({ mime: 'application/pdf', filename: 'spec.pdf', base64: 'JVBERi0xLjQ=' })
  .add({ mime: 'text/plain', url: 'https://example.com/notes.txt' })

console.log(files.get())
console.log(files.toParts())

files.reset()
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aifileitem`,children:`AiFileItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime: string`}),` — MIME-тип файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filename?: string`}),` — Опциональное имя файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base64?: string`}),` — Строка файла в кодировке base64.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url?: string`}),` — Строка URL файла.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};