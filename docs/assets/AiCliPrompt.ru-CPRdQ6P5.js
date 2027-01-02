import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiCliPrompt - Сериализатор prompt для CLI`}),`
`,c.jsx(t.h1,{id:`класс-aicliprompt`,children:`Класс AiCliPrompt`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiCliPrompt`}),` сериализует массив сообщений prompt стандарта Vercel AI SDK v4 (`,c.jsx(t.code,{children:`readonly AiCliPromptMessage[]`}),`) в плоскую текстовую строку, готовую для передачи CLI-провайдерам.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Развёртывание одиночного `,c.jsx(t.code,{children:`User`})]}),` — если в prompt присутствует только одно сообщение пользователя, возвращает чистый текст без заголовка роли.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Мультиролевое форматирование`}),` — разделяет секции `,c.jsx(t.code,{children:`System`}),`, `,c.jsx(t.code,{children:`User`}),`, `,c.jsx(t.code,{children:`Assistant`}),` и `,c.jsx(t.code,{children:`Tool`}),` пустой строкой, пропуская пустые и пробельные системные сообщения (при этом сохраняя валидные строки вроде `,c.jsx(t.code,{children:`'0'`}),` и `,c.jsx(t.code,{children:`'false'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка всех частей v4`}),` — обрабатывает `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`reasoning`}),`, `,c.jsx(t.code,{children:`file`}),`, `,c.jsx(t.code,{children:`reasoning-file`}),` (`,c.jsx(t.code,{children:`URL`}),` и тегированный `,c.jsx(t.code,{children:`SharedV4FileData`}),`), `,c.jsx(t.code,{children:`tool-call`}),` и `,c.jsx(t.code,{children:`tool-result`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отказоустойчивая сериализация`}),` — безопасно обрабатывает циклические ссылки, `,c.jsx(t.code,{children:`BigInt`}),`, `,c.jsx(t.code,{children:`undefined`}),` и объекты без прототипа, не изменяя исходные массивы вызывающего кода.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`totext`,children:c.jsx(t.code,{children:`toText`})}),`
`,c.jsx(t.p,{children:`Преобразует массив сообщений prompt Vercel AI SDK v4 в отформатированную строку для CLI.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prompt: readonly AiCliPromptMessage[]`}),` — упорядоченный список сообщений prompt (`,c.jsx(t.code,{children:`system`}),`, `,c.jsx(t.code,{children:`user`}),`, `,c.jsx(t.code,{children:`assistant`}),`, `,c.jsx(t.code,{children:`tool`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — сериализованный текст prompt (либо `,c.jsx(t.code,{children:`''`}),`, если непустых секций нет).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCliPrompt } from '@dxtmisha/ai'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};