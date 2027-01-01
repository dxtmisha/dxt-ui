import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/CookieBlock - Глобальный контроль Cookie`}),`
`,c.jsx(t.h1,{id:`класс-cookieblock`,children:`Класс CookieBlock`}),`
`,c.jsxs(t.p,{children:[`Статический служебный класс, служащий глобальным "аварийным выключателем" для изменений куки в DOM. Предоставляет простое логическое состояние, которое другие классы, в частности `,c.jsx(t.code,{children:`Cookie`}),`, проверяют перед попыткой записи в `,c.jsx(t.code,{children:`document.cookie`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Включает тесную интеграцию с `,c.jsx(t.code,{children:`ServerStorage`}),` для изоляции состояния между запросами в SSR окружении.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Глобальная истина`}),` — единая точка конфигурации для остановки операций с куки в масштабах всего приложения`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Соответствие конфиденциальности`}),` — крайне полезно для реализации баннеров "Согласие на использование файлов cookie"`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-совместимость`}),` — использует `,c.jsx(t.code,{children:`ServerStorage`}),` для надежного поддержания заблокированного состояния в изолированном контексте каждого запроса`]}),`
`]}),`
`,c.jsx(t.h2,{id:`статические-методы`,children:`Статические методы`}),`
`,c.jsx(t.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsxs(t.p,{children:[`Включает или отключает возможности записи куки в DOM. При значении `,c.jsx(t.code,{children:`true`}),` все операции записи будут сохранять данные только в памяти, не затрагивая `,c.jsx(t.code,{children:`document.cookie`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: boolean = true`}),` — `,c.jsx(t.code,{children:`true`}),` для блокировки записи куки (по умолчанию), `,c.jsx(t.code,{children:`false`}),` для разрешения`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h3,{id:`проверка`,children:`Проверка`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): boolean`}),` — Возвращает текущий статус блокировки. `,c.jsx(t.code,{children:`true`}),`, если запись куки заблокирована`]}),`
`]}),`
`,c.jsx(t.h3,{id:`экземпляр`,children:`Экземпляр`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): CookieBlockInstance`}),` — Возвращает изолированный для запроса экземпляр `,c.jsx(t.code,{children:`CookieBlockInstance`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieBlock } from '@dxtmisha/functional-basic'

// Блокировать все будущие записи куки в DOM
CookieBlock.set(true)

if (CookieBlock.get()) {
  console.log('Запись куки в настоящее время заблокирована')
}

// Разрешить записи куки в DOM
CookieBlock.set(false)
`})}),`
`,c.jsx(t.h3,{id:`реализация-баннера-согласия`,children:`Реализация баннера согласия`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieBlock, Cookie } from '@dxtmisha/functional-basic'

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
`,c.jsxs(t.h2,{id:`как-это-взаимодействует-с-cookie`,children:[`Как это взаимодействует с `,c.jsx(t.code,{children:`Cookie`})]}),`
`,c.jsxs(t.p,{children:[`Базовый класс `,c.jsx(t.code,{children:`Cookie`}),` строго следит за этой блокировкой. Если `,c.jsx(t.code,{children:`CookieBlock.get()`}),` возвращает `,c.jsx(t.code,{children:`true`}),`:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Логика приложения может технически вызывать `,c.jsx(t.code,{children:`cookieInstance.set('value')`})]}),`
`,c.jsxs(t.li,{children:[`Экземпляр `,c.jsx(t.code,{children:`Cookie`}),` обновит свое `,c.jsx(t.em,{children:`внутреннее хранилище в памяти`}),` новым значением`]}),`
`,c.jsxs(t.li,{children:[`Экземпляр `,c.jsx(t.code,{children:`Cookie`}),` `,c.jsx(t.strong,{children:`молча откажется`}),` от фактической записи в DOM `,c.jsx(t.code,{children:`document.cookie = ...`})]}),`
`]}),`
`,c.jsx(t.p,{children:`Это гарантирует, что приложение не сломается от неопределенных чтений в памяти, при этом строго соблюдая настройки браузера по сохранению на диск.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};