import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiCliPrompt - Сериализатор prompt для CLI`}),`
`,c.jsx(n.h1,{id:`класс-aicliprompt`,children:`Класс AiCliPrompt`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiCliPrompt`}),` сериализует массив сообщений prompt стандарта Vercel AI SDK v4 (`,c.jsx(n.code,{children:`readonly AiCliPromptMessage[]`}),`) в плоскую текстовую строку, готовую для передачи CLI-провайдерам.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Развёртывание одиночного `,c.jsx(n.code,{children:`User`})]}),` — если в prompt присутствует только одно сообщение пользователя, возвращает чистый текст без заголовка роли.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Мультиролевое форматирование`}),` — разделяет секции `,c.jsx(n.code,{children:`System`}),`, `,c.jsx(n.code,{children:`User`}),`, `,c.jsx(n.code,{children:`Assistant`}),` и `,c.jsx(n.code,{children:`Tool`}),` пустой строкой, пропуская пустые и пробельные системные сообщения (при этом сохраняя валидные строки вроде `,c.jsx(n.code,{children:`'0'`}),` и `,c.jsx(n.code,{children:`'false'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка всех частей v4`}),` — обрабатывает `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`reasoning`}),`, `,c.jsx(n.code,{children:`file`}),`, `,c.jsx(n.code,{children:`reasoning-file`}),` (`,c.jsx(n.code,{children:`URL`}),` и тегированный `,c.jsx(n.code,{children:`SharedV4FileData`}),`), `,c.jsx(n.code,{children:`tool-call`}),` и `,c.jsx(n.code,{children:`tool-result`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отказоустойчивая сериализация`}),` — безопасно обрабатывает циклические ссылки, `,c.jsx(n.code,{children:`BigInt`}),`, `,c.jsx(n.code,{children:`undefined`}),` и объекты без прототипа, не изменяя исходные массивы вызывающего кода.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`totext`,children:c.jsx(n.code,{children:`toText`})}),`
`,c.jsx(n.p,{children:`Преобразует массив сообщений prompt Vercel AI SDK v4 в отформатированную строку для CLI.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prompt: readonly AiCliPromptMessage[]`}),` — упорядоченный список сообщений prompt (`,c.jsx(n.code,{children:`system`}),`, `,c.jsx(n.code,{children:`user`}),`, `,c.jsx(n.code,{children:`assistant`}),`, `,c.jsx(n.code,{children:`tool`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — сериализованный текст prompt (либо `,c.jsx(n.code,{children:`''`}),`, если непустых секций нет).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCliPrompt } from '@dxtmisha/ai'

const serializer = new AiCliPrompt()

const text = serializer.toText([
  { role: 'system', content: 'Отвечай кратко.' },
  {
    role: 'user',
    content: [
      {
        type: 'file',
        mediaType: 'application/pdf',
        filename: 'spec.pdf',
        data: { type: 'url', url: new URL('https://example.com/spec.pdf') }
      },
      { type: 'text', text: 'Подготовь краткое резюме спецификации.' }
    ]
  }
])
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};