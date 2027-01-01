import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Браузер и Web API/getClipboardData - Получение данных из буфера обмена`}),`
`,c.jsx(t.h1,{id:`getclipboarddata`,children:c.jsx(t.code,{children:`getClipboardData`})}),`
`,c.jsx(t.p,{children:`Асинхронно извлекает текст из буфера обмена.`}),`
`,c.jsxs(t.p,{children:[`Эта функция в первую очередь пытается получить текстовые данные из переданного события `,c.jsx(t.code,{children:`ClipboardEvent`}),` (например, при обработке события `,c.jsx(t.code,{children:`paste`}),`). Она читает системный буфер через `,c.jsx(t.code,{children:`navigator.clipboard.readText()`}),` только если результат извлечения текста события равен `,c.jsx(t.code,{children:`null`}),` или `,c.jsx(t.code,{children:`undefined`}),`, в том числе при отсутствии события или его `,c.jsx(t.code,{children:`clipboardData`}),`. Пустая строка из `,c.jsx(t.code,{children:`getData('text')`}),` возвращается без изменений, без дополнительного чтения системного буфера.`]}),`
`,c.jsxs(t.p,{children:[`Если при чтении буфера обмена возникает ошибка, она регистрируется через `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'clipboard'`}),`, `,c.jsx(t.code,{children:`code: 'error'`}),`), а функция безопасно возвращает пустую строку `,c.jsx(t.code,{children:`''`}),`. В средах без DOM (например, SSR) функция сразу возвращает `,c.jsx(t.code,{children:`''`}),`.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`Примечание: Использование `,c.jsx(t.code,{children:`navigator.clipboard.readText()`}),` требует безопасного (HTTPS) контекста и может потребовать от пользователя разрешения на чтение буфера обмена в некоторых браузерах.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: ClipboardEvent | null`}),` — Событие буфера обмена или `,c.jsx(t.code,{children:`null`}),` (опционально), возникающее при действиях cut (вырезать), copy (копировать), paste (вставить).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`Promise<string>`}),` — Возвращает промис со строкой текста из буфера обмена, либо пустую строку в случае неудачи.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getClipboardData } from '@dxtmisha/functional-basic'

// Использование напрямую
document.querySelector('#paste-btn')?.addEventListener('click', async () => {
  const text = await getClipboardData()
  console.log('Текст из буфера:', text)
})

// Использование в обработчике события 'paste'
document.addEventListener('paste', async (event) => {
  const text = await getClipboardData(event)
  console.log('Вставлен текст:', text)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};