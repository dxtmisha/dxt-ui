import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/CookieBlock - Глобальный контроль Cookie`}),`
`,c.jsx(n.h1,{id:`класс-cookieblock`,children:`Класс CookieBlock`}),`
`,c.jsxs(n.p,{children:[`Статический служебный класс, служащий глобальным "аварийным выключателем" для изменений куки в DOM. Предоставляет простое логическое состояние, которое другие классы, в частности `,c.jsx(n.code,{children:`Cookie`}),`, проверяют перед попыткой записи в `,c.jsx(n.code,{children:`document.cookie`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Включает тесную интеграцию с `,c.jsx(n.code,{children:`ServerStorage`}),` для изоляции состояния между запросами в SSR окружении.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Глобальная истина`}),` — единая точка конфигурации для остановки операций с куки в масштабах всего приложения`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Соответствие конфиденциальности`}),` — крайне полезно для реализации баннеров "Согласие на использование файлов cookie"`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-совместимость`}),` — использует `,c.jsx(n.code,{children:`ServerStorage`}),` для надежного поддержания заблокированного состояния в изолированном контексте каждого запроса`]}),`
`]}),`
`,c.jsx(n.h2,{id:`статические-методы`,children:`Статические методы`}),`
`,c.jsx(n.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsxs(n.p,{children:[`Включает или отключает возможности записи куки в DOM. При значении `,c.jsx(n.code,{children:`true`}),` все операции записи будут сохранять данные только в памяти, не затрагивая `,c.jsx(n.code,{children:`document.cookie`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: boolean = true`}),` — `,c.jsx(n.code,{children:`true`}),` для блокировки записи куки (по умолчанию), `,c.jsx(n.code,{children:`false`}),` для разрешения`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h3,{id:`проверка`,children:`Проверка`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): boolean`}),` — Возвращает текущий статус блокировки. `,c.jsx(n.code,{children:`true`}),`, если запись куки заблокирована`]}),`
`]}),`
`,c.jsx(n.h3,{id:`экземпляр`,children:`Экземпляр`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): CookieBlockInstance`}),` — Возвращает изолированный для запроса экземпляр `,c.jsx(n.code,{children:`CookieBlockInstance`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieBlock } from '@dxtmisha/functional-basic'

// Блокировать все будущие записи куки в DOM
CookieBlock.set(true)

if (CookieBlock.get()) {
  console.log('Запись куки в настоящее время заблокирована')
}

// Разрешить записи куки в DOM
CookieBlock.set(false)
`})}),`
`,c.jsx(n.h3,{id:`реализация-баннера-согласия`,children:`Реализация баннера согласия`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieBlock, Cookie } from '@dxtmisha/functional-basic'

// При загрузке приложения блокируем cookie
CookieBlock.set(true)

// После принятия пользователем
function onCookieConsentAccepted() {
  CookieBlock.set(false)
  
  // Теперь можно устанавливать cookie
  const theme = new Cookie('theme')
  theme.set('dark')
}
`})}),`
`,c.jsxs(n.h2,{id:`как-это-взаимодействует-с-cookie`,children:[`Как это взаимодействует с `,c.jsx(n.code,{children:`Cookie`})]}),`
`,c.jsxs(n.p,{children:[`Базовый класс `,c.jsx(n.code,{children:`Cookie`}),` строго следит за этой блокировкой. Если `,c.jsx(n.code,{children:`CookieBlock.get()`}),` возвращает `,c.jsx(n.code,{children:`true`}),`:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Логика приложения может технически вызывать `,c.jsx(n.code,{children:`cookieInstance.set('value')`})]}),`
`,c.jsxs(n.li,{children:[`Экземпляр `,c.jsx(n.code,{children:`Cookie`}),` обновит свое `,c.jsx(n.em,{children:`внутреннее хранилище в памяти`}),` новым значением`]}),`
`,c.jsxs(n.li,{children:[`Экземпляр `,c.jsx(n.code,{children:`Cookie`}),` `,c.jsx(n.strong,{children:`молча откажется`}),` от фактической записи в DOM `,c.jsx(n.code,{children:`document.cookie = ...`})]}),`
`]}),`
`,c.jsx(n.p,{children:`Это гарантирует, что приложение не сломается от неопределенных чтений в памяти, при этом строго соблюдая настройки браузера по сохранению на диск.`})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};