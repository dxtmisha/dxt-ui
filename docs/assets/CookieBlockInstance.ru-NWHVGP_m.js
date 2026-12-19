import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/CookieBlockInstance - Экземпляр статуса доступа к куки`}),`
`,c.jsx(n.h1,{id:`класс-cookieblockinstance`,children:`Класс CookieBlockInstance`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CookieBlockInstance`}),` отвечает за управление статусом доступа к куки на уровне экземпляра. Предоставляет локализованное состояние для блокировки или разрешения операций с куки, что необходимо для изоляции запросов в Server-Side Rendering (SSR) или когда требуются несколько независимых контекстов.`]}),`
`,c.jsxs(n.p,{children:[`Включает тесную интеграцию с `,c.jsx(n.code,{children:`DataStorage`}),` для надежного сохранения статуса.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`На основе экземпляров`}),` — позволяет создавать отдельные экземпляры с их собственным статусом блокировки`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с DataStorage`}),` — автоматически сохраняет статус блокировки, используя класс `,c.jsx(n.code,{children:`DataStorage`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Совместимость с SSR`}),` — разработан для бесшовной работы в серверных средах, используя паттерн "один экземпляр на запрос" при использовании через обертку `,c.jsx(n.code,{children:`CookieBlock`})]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsxs(n.p,{children:[`Обновляет статус доступа к куки. При значении `,c.jsx(n.code,{children:`true`}),` блокирует все операции записи с куки в контексте этого экземпляра.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: boolean = true`}),` — новый статус для установки (по умолчанию `,c.jsx(n.code,{children:`true`}),`)`]}),`
`]}),`
`,c.jsx(n.h3,{id:`проверка`,children:`Проверка`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): boolean`}),` — Возвращает текущий статус доступа к куки. `,c.jsx(n.code,{children:`true`}),`, если куки заблокированы, иначе `,c.jsx(n.code,{children:`false`})]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieBlockInstance } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h3,{id:`использование-через-cookieblock`,children:`Использование через CookieBlock`}),`
`,c.jsxs(n.p,{children:[`Хотя `,c.jsx(n.code,{children:`CookieBlockInstance`}),` можно использовать напрямую, обычно к нему обращаются через статическую обертку `,c.jsx(n.code,{children:`CookieBlock`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieBlock } from '@dxtmisha/functional-basic'

// CookieBlock автоматически создает изолированный экземпляр для каждого запроса
CookieBlock.set(true)

// Статус доступен через статические методы
if (CookieBlock.get()) {
  console.log('Куки заблокированы в текущем контексте')
}
`})}),`
`,c.jsx(n.h3,{id:`синхронизация-между-экземплярами`,children:`Синхронизация между экземплярами`}),`
`,c.jsxs(n.p,{children:[`Все экземпляры `,c.jsx(n.code,{children:`CookieBlockInstance`}),` в рамках одного клиентского окружения обращаются к единому внутреннему хранилищу `,c.jsx(n.code,{children:`DataStorage`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieBlockInstance } from '@dxtmisha/functional-basic'

const block1 = new CookieBlockInstance()
const block2 = new CookieBlockInstance()

block1.set(true)

console.log(block1.get()) // true
console.log(block2.get()) // true (синхронизировано через DataStorage)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};