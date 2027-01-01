import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/13. Иконки`}),`
`,c.jsx(t.h1,{id:`иконки`,children:`Иконки`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`Icons`}),` — это централизованный реестр для регистрации, хранения и ленивой загрузки иконок. Он позволяет управлять путями к ассетам, поддерживает динамические импорты и синхронизирует состояние между различными частями приложения через глобальный объект.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Icons } from '@dxtmisha/functional-basic'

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
`,c.jsxs(t.p,{children:[`Асинхронный загрузчик может вернуть строку или модуль с `,c.jsx(t.code,{children:`default: string`}),`, в том числе результат `,c.jsx(t.code,{children:`import()`}),`. `,c.jsx(t.code,{children:`get()`}),` извлекает строку и кеширует её. При ошибке загрузчика или другом результате возвращается `,c.jsx(t.code,{children:`''`}),` с уведомлением `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`icons`}),` / `,c.jsx(t.code,{children:`error`}),` или `,c.jsx(t.code,{children:`icons`}),` / `,c.jsx(t.code,{children:`invalid`}),`).`]}),`
`,c.jsx(t.h2,{id:`ленивая-загрузка`,children:`Ленивая загрузка`}),`
`,c.jsxs(t.p,{children:[`Одной из ключевых особенностей является поддержка `,c.jsx(t.code,{children:`Promise`}),` и функций, что позволяет подгружать иконки только в момент их реального использования, снижая объем начальной загрузки приложения.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Регистрация через динамический импорт
Icons.add('user', () => import('./user.svg'))

// Автоматическое ожидание загрузки при вызове get
const iconData = await Icons.get('user')
`})}),`
`,c.jsx(t.h2,{id:`глобальная-синхронизация`,children:`Глобальная синхронизация`}),`
`,c.jsxs(t.p,{children:[`Иконки хранятся в статическом реестре класса `,c.jsx(t.code,{children:`Icons`}),`. Регистрация доступна всем потребителям этого класса в приложении; браузерный объект `,c.jsx(t.code,{children:`window`}),` для хранения не используется.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Добавление иконки относительно глобального пути
Icons.addGlobal('logo', 'logo.svg')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};