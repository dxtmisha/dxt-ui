import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Браузер и Web API/handleShare - Обмен данными через Web Share API`}),`
`,c.jsx(n.h1,{id:`handleshare`,children:c.jsx(n.code,{children:`handleShare`})}),`
`,c.jsxs(n.p,{children:[`Вызывает встроенный механизм обмена данными мобильного устройства или операционной системы через Web Share API (`,c.jsx(n.code,{children:`navigator.share`}),`).
Внутри автоматически проверяет поддержку через `,c.jsx(n.code,{children:`isShare()`}),` и `,c.jsx(n.code,{children:`navigator.canShare(data)`}),` перед вызовом `,c.jsx(n.code,{children:`navigator.share(data)`}),`. При возникновении ошибки событие передается в `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'share'`}),`, `,c.jsx(n.code,{children:`code: 'error'`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Требуются оба метода: `,c.jsx(n.code,{children:`share`}),` и `,c.jsx(n.code,{children:`canShare`}),`. Отсутствующие данные, неподдерживаемые API или отклонение данных через `,c.jsx(n.code,{children:`canShare`}),` дают `,c.jsx(n.code,{children:`false`}),` без вызова `,c.jsx(n.code,{children:`share`}),`. Отклонённый вызов `,c.jsx(n.code,{children:`share`}),`, включая отмену пользователем, передаётся в `,c.jsx(n.code,{children:`ErrorCenter`}),` и возвращает `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: ShareData | null`}),` — Объект, содержащий данные для обмена (`,c.jsx(n.code,{children:`title`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`url`}),`, `,c.jsx(n.code,{children:`files`}),`). Безопасно обрабатывает `,c.jsx(n.code,{children:`null`}),` и `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),`, если данные были успешно переданы, иначе `,c.jsx(n.code,{children:`false`}),` (если API не поддерживается, данные невалидны или отправка отменена/завершилась ошибкой).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { handleShare, isShare } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};