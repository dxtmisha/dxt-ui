import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Браузер и Web API/handleShare - Обмен данными через Web Share API`}),`
`,c.jsx(t.h1,{id:`handleshare`,children:c.jsx(t.code,{children:`handleShare`})}),`
`,c.jsxs(t.p,{children:[`Вызывает встроенный механизм обмена данными мобильного устройства или операционной системы через Web Share API (`,c.jsx(t.code,{children:`navigator.share`}),`).
Внутри автоматически проверяет поддержку через `,c.jsx(t.code,{children:`isShare()`}),` и `,c.jsx(t.code,{children:`navigator.canShare(data)`}),` перед вызовом `,c.jsx(t.code,{children:`navigator.share(data)`}),`. При возникновении ошибки событие передается в `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'share'`}),`, `,c.jsx(t.code,{children:`code: 'error'`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Требуются оба метода: `,c.jsx(t.code,{children:`share`}),` и `,c.jsx(t.code,{children:`canShare`}),`. Отсутствующие данные, неподдерживаемые API или отклонение данных через `,c.jsx(t.code,{children:`canShare`}),` дают `,c.jsx(t.code,{children:`false`}),` без вызова `,c.jsx(t.code,{children:`share`}),`. Отклонённый вызов `,c.jsx(t.code,{children:`share`}),`, включая отмену пользователем, передаётся в `,c.jsx(t.code,{children:`ErrorCenter`}),` и возвращает `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: ShareData | null`}),` — Объект, содержащий данные для обмена (`,c.jsx(t.code,{children:`title`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`url`}),`, `,c.jsx(t.code,{children:`files`}),`). Безопасно обрабатывает `,c.jsx(t.code,{children:`null`}),` и `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, если данные были успешно переданы, иначе `,c.jsx(t.code,{children:`false`}),` (если API не поддерживается, данные невалидны или отправка отменена/завершилась ошибкой).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { handleShare, isShare } from '@dxtmisha/functional-basic'

const shareData = {
  title: 'Посмотрите этот сайт!',
  text: 'Я нашел здесь кое-что интересное.',
  url: 'https://example.com'
}

if (isShare()) {
  const success = await handleShare(shareData)
  
  if (success) {
    console.log('Данные успешно переданы!')
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};