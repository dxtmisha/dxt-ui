import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/CookieBlockInstance - Экземпляр статуса доступа к куки`}),`
`,c.jsx(t.h1,{id:`класс-cookieblockinstance`,children:`Класс CookieBlockInstance`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CookieBlockInstance`}),` отвечает за управление статусом доступа к куки на уровне экземпляра. Предоставляет локализованное состояние для блокировки или разрешения операций с куки, что необходимо для изоляции запросов в Server-Side Rendering (SSR) или когда требуются несколько независимых контекстов.`]}),`
`,c.jsxs(t.p,{children:[`Включает тесную интеграцию с `,c.jsx(t.code,{children:`DataStorage`}),` для надежного сохранения статуса.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`На основе экземпляров`}),` — позволяет создавать отдельные экземпляры с их собственным статусом блокировки`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с DataStorage`}),` — автоматически сохраняет статус блокировки, используя класс `,c.jsx(t.code,{children:`DataStorage`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Совместимость с SSR`}),` — разработан для бесшовной работы в серверных средах, используя паттерн "один экземпляр на запрос" при использовании через обертку `,c.jsx(t.code,{children:`CookieBlock`})]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsxs(t.p,{children:[`Обновляет статус доступа к куки. При значении `,c.jsx(t.code,{children:`true`}),` блокирует все операции записи с куки в контексте этого экземпляра.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: boolean = true`}),` — новый статус для установки (по умолчанию `,c.jsx(t.code,{children:`true`}),`)`]}),`
`]}),`
`,c.jsx(t.h3,{id:`проверка`,children:`Проверка`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): boolean`}),` — Возвращает текущий статус доступа к куки. `,c.jsx(t.code,{children:`true`}),`, если куки заблокированы, иначе `,c.jsx(t.code,{children:`false`})]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieBlockInstance } from '@dxtmisha/functional-basic'

const cookieBlock = new CookieBlockInstance()

// Получить текущий статус
console.log(cookieBlock.get()) // false (по умолчанию)

// Заблокировать куки (по умолчанию true)
cookieBlock.set()

console.log(cookieBlock.get()) // true

// Разблокировать куки
cookieBlock.set(false)

console.log(cookieBlock.get()) // false
`})}),`
`,c.jsx(t.h3,{id:`использование-через-cookieblock`,children:`Использование через CookieBlock`}),`
`,c.jsxs(t.p,{children:[`Хотя `,c.jsx(t.code,{children:`CookieBlockInstance`}),` можно использовать напрямую, обычно к нему обращаются через статическую обертку `,c.jsx(t.code,{children:`CookieBlock`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieBlock } from '@dxtmisha/functional-basic'

// CookieBlock автоматически создает изолированный экземпляр для каждого запроса
CookieBlock.set(true)

// Статус доступен через статические методы
if (CookieBlock.get()) {
  console.log('Куки заблокированы в текущем контексте')
}
`})}),`
`,c.jsx(t.h3,{id:`синхронизация-между-экземплярами`,children:`Синхронизация между экземплярами`}),`
`,c.jsxs(t.p,{children:[`Все экземпляры `,c.jsx(t.code,{children:`CookieBlockInstance`}),` в рамках одного клиентского окружения обращаются к единому внутреннему хранилищу `,c.jsx(t.code,{children:`DataStorage`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieBlockInstance } from '@dxtmisha/functional-basic'

const block1 = new CookieBlockInstance()
const block2 = new CookieBlockInstance()

block1.set(true)

console.log(block1.get()) // true
console.log(block2.get()) // true (синхронизировано через DataStorage)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};