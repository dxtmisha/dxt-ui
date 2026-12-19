import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Classes/RouterItemRef - Управление Vue Router`}),`
`,c.jsx(n.h1,{id:`класс-routeritemref`,children:`Класс RouterItemRef`}),`
`,c.jsxs(n.p,{children:[`Статический фасад установленного Vue Router, сохранённого через `,c.jsx(n.code,{children:`ServerStorage`}),`. Разрешает именованные маршруты в свойства href и запускает навигацию.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Именованные ссылки`}),` — сохраняет параметры, query, hash и базу истории.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Регистрация`}),` — `,c.jsx(n.code,{children:`set()`}),` заменяет, `,c.jsx(n.code,{children:`setOneTime()`}),` устанавливает только при отсутствии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Необязательный роутер`}),` — без регистрации возвращает undefined для ссылки либо пустые href-свойства.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`rawToHref()`}),` обрабатывает только объекты со строковым `,c.jsx(n.code,{children:`name`}),`; объекты path и URL-строки возвращают `,c.jsx(n.code,{children:`{}`}),`. Неизвестное имя маршрута может вызвать ошибку Vue Router. `,c.jsx(n.code,{children:`push()`}),` возвращает `,c.jsx(n.code,{children:`void`}),`, не предоставляя Promise навигации; для ожидания и обработки ошибок используйте роутер напрямую. Перед SSR инициализируйте хранилище запроса.`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { RouterItemRef } from '@dxtmisha/functional'
import { createMemoryHistory, createRouter } from 'vue-router'

const router = /*#__PURE__*/ createRouter({
  history: createMemoryHistory('/app/'),
  routes: [{ path: '/users/:id', name: 'user', component: { render: () => null } }]
})
RouterItemRef.set(router)
const href = /*#__PURE__*/ RouterItemRef.getHref('user', { id: 0 }, { page: 1 }, '#details')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`регистрация`,children:`Регистрация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`get(): Router | undefined`}),` — Возвращает зарегистрированный роутер; фактически он может отсутствовать.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`set(router: Router): void`}),` — Сохраняет или заменяет роутер текущего контекста.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setOneTime(router: Router): void`}),` — Регистрирует роутер только при отсутствии сохранённого.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ссылки-и-навигация`,children:`Ссылки и навигация`}),`
`,c.jsx(n.h4,{id:`getlink`,children:c.jsx(n.code,{children:`getLink`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getLink( name: string, params?: RouteParamsRawGeneric, query?: LocationQueryRaw, hash?: string ): string | undefined`})}),`
`,c.jsxs(n.p,{children:[`Разрешает именованное местоположение в `,c.jsx(n.code,{children:`router.resolve(...).href`}),`; без роутера возвращает `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Имя зарегистрированного маршрута.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`params?: RouteParamsRawGeneric`}),` — Параметры именованного маршрута.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`query?: LocationQueryRaw`}),` — Параметры строки запроса маршрута.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hash?: string`}),` — Фрагмент маршрута с начальным #.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Запрошенная строка либо undefined при отсутствии.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const link = /*#__PURE__*/ RouterItemRef.getLink('user', { id: 0 }, { page: 1 }, '#details')
`})}),`
`,c.jsx(n.h4,{id:`gethref`,children:c.jsx(n.code,{children:`getHref`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getHref( name?: string, params?: RouteParamsRawGeneric, query?: LocationQueryRaw, hash?: string ): ConstrHrefProps`})}),`
`,c.jsxs(n.p,{children:[`Возвращает `,c.jsx(n.code,{children:`{ href }`}),` для непустой разрешённой ссылки, иначе `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string`}),` — Имя зарегистрированного маршрута.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`params?: RouteParamsRawGeneric`}),` — Параметры именованного маршрута.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`query?: LocationQueryRaw`}),` — Параметры строки запроса маршрута.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hash?: string`}),` — Фрагмент маршрута с начальным #.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ConstrHrefProps`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const props = /*#__PURE__*/ RouterItemRef.getHref('user', { id: 0 })
`})}),`
`,c.jsx(n.h4,{id:`rawtohref`,children:c.jsx(n.code,{children:`rawToHref`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`rawToHref( to?: string | RouteLocationRaw ): ConstrHrefProps`})}),`
`,c.jsx(n.p,{children:`Преобразует именованное местоположение в href-свойства, сохраняя параметры, query и hash.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to?: string | RouteLocationRaw`}),` — Необработанное местоположение маршрута.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ConstrHrefProps`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const props = /*#__PURE__*/ RouterItemRef.rawToHref({ name: 'user', params: { id: 0 }, hash: '#details' })
`})}),`
`,c.jsx(n.h4,{id:`push`,children:c.jsx(n.code,{children:`push`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`push(to: string | RouteLocationRaw): void`})}),`
`,c.jsx(n.p,{children:`Запускает навигацию при наличии зарегистрированного роутера.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to: string | RouteLocationRaw`}),` — Необработанное местоположение маршрута.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`}),` — Нет возвращаемого значения.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`RouterItemRef.push({ name: 'user', params: { id: 0 } })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};