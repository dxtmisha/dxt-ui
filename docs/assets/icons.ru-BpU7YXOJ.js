import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/13. Иконки`}),`
`,c.jsx(n.h1,{id:`иконки`,children:`Иконки`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`Icons`}),` — это централизованный реестр для регистрации, хранения и ленивой загрузки иконок. Он позволяет управлять путями к ассетам, поддерживает динамические импорты и синхронизирует состояние между различными частями приложения через глобальный объект.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Icons } from '@dxtmisha/functional-basic'

// 1. Настройка базового пути (по умолчанию /icons/)
Icons.setUrl('/assets/icons/')

// 2. Регистрация иконок
Icons.add('home', 'home-icon.svg')
Icons.addByList({
  'search': 'search.svg',
  'close': 'close.svg'
})

// 3. Проверка и получение
if (Icons.is('home')) {
  const path = await Icons.get('home')
}

// 4. Синхронное получение
const fastPath = Icons.getAsync('search') // возвращает строку или пустую строку
`})}),`
`,c.jsxs(n.p,{children:[`Асинхронный загрузчик может вернуть строку или модуль с `,c.jsx(n.code,{children:`default: string`}),`, в том числе результат `,c.jsx(n.code,{children:`import()`}),`. `,c.jsx(n.code,{children:`get()`}),` извлекает строку и кеширует её. При ошибке загрузчика или другом результате возвращается `,c.jsx(n.code,{children:`''`}),` с уведомлением `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`icons`}),` / `,c.jsx(n.code,{children:`error`}),` или `,c.jsx(n.code,{children:`icons`}),` / `,c.jsx(n.code,{children:`invalid`}),`).`]}),`
`,c.jsx(n.h2,{id:`ленивая-загрузка`,children:`Ленивая загрузка`}),`
`,c.jsxs(n.p,{children:[`Одной из ключевых особенностей является поддержка `,c.jsx(n.code,{children:`Promise`}),` и функций, что позволяет подгружать иконки только в момент их реального использования, снижая объем начальной загрузки приложения.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Регистрация через динамический импорт
Icons.add('user', () => import('./user.svg'))

// Автоматическое ожидание загрузки при вызове get
const iconData = await Icons.get('user')
`})}),`
`,c.jsx(n.h2,{id:`глобальная-синхронизация`,children:`Глобальная синхронизация`}),`
`,c.jsxs(n.p,{children:[`Иконки хранятся в статическом реестре класса `,c.jsx(n.code,{children:`Icons`}),`. Регистрация доступна всем потребителям этого класса в приложении; браузерный объект `,c.jsx(n.code,{children:`window`}),` для хранения не используется.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Добавление иконки относительно глобального пути
Icons.addGlobal('logo', 'logo.svg')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};