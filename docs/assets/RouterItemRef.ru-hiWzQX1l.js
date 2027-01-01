import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/RouterItemRef - Управление Vue Router`}),`
`,c.jsx(t.h1,{id:`класс-routeritemref`,children:`Класс RouterItemRef`}),`
`,c.jsxs(t.p,{children:[`Статический фасад установленного Vue Router, сохранённого через `,c.jsx(t.code,{children:`ServerStorage`}),`. Разрешает именованные маршруты в свойства href и запускает навигацию.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Именованные ссылки`}),` — сохраняет параметры, query, hash и базу истории.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Регистрация`}),` — `,c.jsx(t.code,{children:`set()`}),` заменяет, `,c.jsx(t.code,{children:`setOneTime()`}),` устанавливает только при отсутствии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Необязательный роутер`}),` — без регистрации возвращает undefined для ссылки либо пустые href-свойства.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`rawToHref()`}),` обрабатывает только объекты со строковым `,c.jsx(t.code,{children:`name`}),`; объекты path и URL-строки возвращают `,c.jsx(t.code,{children:`{}`}),`. Неизвестное имя маршрута может вызвать ошибку Vue Router. `,c.jsx(t.code,{children:`push()`}),` возвращает `,c.jsx(t.code,{children:`void`}),`, не предоставляя Promise навигации; для ожидания и обработки ошибок используйте роутер напрямую. Перед SSR инициализируйте хранилище запроса.`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { RouterItemRef } from '@dxtmisha/functional'
import { createMemoryHistory, createRouter } from 'vue-router'

const router = /*#__PURE__*/ createRouter({
  history: createMemoryHistory('/app/'),
  routes: [{ path: '/users/:id', name: 'user', component: { render: () => null } }]
})
RouterItemRef.set(router)
const href = /*#__PURE__*/ RouterItemRef.getHref('user', { id: 0 }, { page: 1 }, '#details')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`регистрация`,children:`Регистрация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`get(): Router | undefined`}),` — Возвращает зарегистрированный роутер; фактически он может отсутствовать.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`set(router: Router): void`}),` — Сохраняет или заменяет роутер текущего контекста.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setOneTime(router: Router): void`}),` — Регистрирует роутер только при отсутствии сохранённого.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ссылки-и-навигация`,children:`Ссылки и навигация`}),`
`,c.jsx(t.h4,{id:`getlink`,children:c.jsx(t.code,{children:`getLink`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getLink( name: string, params?: RouteParamsRawGeneric, query?: LocationQueryRaw, hash?: string ): string | undefined`})}),`
`,c.jsxs(t.p,{children:[`Разрешает именованное местоположение в `,c.jsx(t.code,{children:`router.resolve(...).href`}),`; без роутера возвращает `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Имя зарегистрированного маршрута.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`params?: RouteParamsRawGeneric`}),` — Параметры именованного маршрута.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`query?: LocationQueryRaw`}),` — Параметры строки запроса маршрута.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hash?: string`}),` — Фрагмент маршрута с начальным #.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — Запрошенная строка либо undefined при отсутствии.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const link = /*#__PURE__*/ RouterItemRef.getLink('user', { id: 0 }, { page: 1 }, '#details')
`})}),`
`,c.jsx(t.h4,{id:`gethref`,children:c.jsx(t.code,{children:`getHref`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getHref( name?: string, params?: RouteParamsRawGeneric, query?: LocationQueryRaw, hash?: string ): ConstrHrefProps`})}),`
`,c.jsxs(t.p,{children:[`Возвращает `,c.jsx(t.code,{children:`{ href }`}),` для непустой разрешённой ссылки, иначе `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string`}),` — Имя зарегистрированного маршрута.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`params?: RouteParamsRawGeneric`}),` — Параметры именованного маршрута.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`query?: LocationQueryRaw`}),` — Параметры строки запроса маршрута.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hash?: string`}),` — Фрагмент маршрута с начальным #.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ConstrHrefProps`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const props = /*#__PURE__*/ RouterItemRef.getHref('user', { id: 0 })
`})}),`
`,c.jsx(t.h4,{id:`rawtohref`,children:c.jsx(t.code,{children:`rawToHref`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`rawToHref( to?: string | RouteLocationRaw ): ConstrHrefProps`})}),`
`,c.jsx(t.p,{children:`Преобразует именованное местоположение в href-свойства, сохраняя параметры, query и hash.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to?: string | RouteLocationRaw`}),` — Необработанное местоположение маршрута.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ConstrHrefProps`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const props = /*#__PURE__*/ RouterItemRef.rawToHref({ name: 'user', params: { id: 0 }, hash: '#details' })
`})}),`
`,c.jsx(t.h4,{id:`push`,children:c.jsx(t.code,{children:`push`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`push(to: string | RouteLocationRaw): void`})}),`
`,c.jsx(t.p,{children:`Запускает навигацию при наличии зарегистрированного роутера.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to: string | RouteLocationRaw`}),` — Необработанное местоположение маршрута.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`}),` — Нет возвращаемого значения.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`RouterItemRef.push({ name: 'user', params: { id: 0 } })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};