import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Браузер и Web API/getClipboardData - Получение данных из буфера обмена`}),`
`,c.jsx(n.h1,{id:`getclipboarddata`,children:c.jsx(n.code,{children:`getClipboardData`})}),`
`,c.jsx(n.p,{children:`Асинхронно извлекает текст из буфера обмена.`}),`
`,c.jsxs(n.p,{children:[`Эта функция в первую очередь пытается получить текстовые данные из переданного события `,c.jsx(n.code,{children:`ClipboardEvent`}),` (например, при обработке события `,c.jsx(n.code,{children:`paste`}),`). Она читает системный буфер через `,c.jsx(n.code,{children:`navigator.clipboard.readText()`}),` только если результат извлечения текста события равен `,c.jsx(n.code,{children:`null`}),` или `,c.jsx(n.code,{children:`undefined`}),`, в том числе при отсутствии события или его `,c.jsx(n.code,{children:`clipboardData`}),`. Пустая строка из `,c.jsx(n.code,{children:`getData('text')`}),` возвращается без изменений, без дополнительного чтения системного буфера.`]}),`
`,c.jsxs(n.p,{children:[`Если при чтении буфера обмена возникает ошибка, она регистрируется через `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'clipboard'`}),`, `,c.jsx(n.code,{children:`code: 'error'`}),`), а функция безопасно возвращает пустую строку `,c.jsx(n.code,{children:`''`}),`. В средах без DOM (например, SSR) функция сразу возвращает `,c.jsx(n.code,{children:`''`}),`.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`Примечание: Использование `,c.jsx(n.code,{children:`navigator.clipboard.readText()`}),` требует безопасного (HTTPS) контекста и может потребовать от пользователя разрешения на чтение буфера обмена в некоторых браузерах.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: ClipboardEvent | null`}),` — Событие буфера обмена или `,c.jsx(n.code,{children:`null`}),` (опционально), возникающее при действиях cut (вырезать), copy (копировать), paste (вставить).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`Promise<string>`}),` — Возвращает промис со строкой текста из буфера обмена, либо пустую строку в случае неудачи.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getClipboardData } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};