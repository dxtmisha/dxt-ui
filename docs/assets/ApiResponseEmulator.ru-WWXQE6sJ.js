import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ApiResponseEmulator - Эмуляция ответов API для тестов`}),`
`,c.jsx(t.h1,{id:`класс-apiresponseemulator`,children:`Класс ApiResponseEmulator`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`ApiResponseEmulator`}),` — `,c.jsx(t.strong,{children:`статический реестр эмуляторов ответов API`}),`, предназначенный только для тестирования. Каждый эмулятор описывает эндпоинт и несколько именованных ответов, активный из них можно переключать во время работы. Реестр намеренно общий для всех SSR-запросов, поэтому не используйте его в продакшене.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`регистрация`,children:`Регистрация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(item: ApiResponseEmulatorItem | ApiResponseEmulatorList): void`}),` — добавляет эмуляторы; эмулятор с тем же id заменяется.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addResponse(id: string, code: string, response): boolean`}),` — добавляет или переопределяет один именованный ответ и делает его активным.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addResponses(id: string, responses: ApiResponseEmulatorResponses): boolean`}),` — добавляет или переопределяет несколько именованных ответов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(id: string): boolean`}),` — удаляет эмулятор и его активный выбор.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — очищает все эмуляторы и выбранные ответы.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`активный-ответ`,children:`Активный ответ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setResponse(id: string, code?: string): boolean`}),` — выбирает активный ответ; `,c.jsx(t.code,{children:`undefined`}),` сбрасывает выбор. Возвращает `,c.jsx(t.code,{children:`false`}),`, если эмулятора или кода нет.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setResponses(responses: ApiResponseEmulatorActiveMap): boolean`}),` — выбирает ответы сразу для нескольких эмуляторов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetActive(): void`}),` — сбрасывает выбор, сохраняя эмуляторы.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`чтение`,children:`Чтение`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isActive(): boolean`}),` — зарегистрирован ли хотя бы один эмулятор.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(id: string): boolean`}),` — существует ли эмулятор.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(id: string): ApiResponseEmulatorItem | undefined`}),` — эмулятор по id.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): ApiResponseEmulatorList`}),` — все эмуляторы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getInfo(id: string): ApiResponseEmulatorInfo | undefined`}),` — сериализуемая в JSON сводка об одном эмуляторе.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getInfoList(): ApiResponseEmulatorInfo[]`}),` — сводки по всем эмуляторам.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getResponse(id: string): ApiResponseItem | undefined`}),` — элемент ответа с ленивой функцией ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getResponseList(): ApiResponseItem[]`}),` — все элементы ответов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`управление-из-браузера`,children:`Управление из браузера`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`registerWindow(key?: string): void`}),` — выставляет методы управления в `,c.jsx(t.code,{children:`window`}),` в DOM-окружении.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ApiMethodItem, ApiResponseEmulator } from '@dxtmisha/functional-basic'

ApiResponseEmulator.add({
  id: 'user',
  emulator: { path: '/api/user', method: ApiMethodItem.get },
  responses: {
    default: { name: 'John' },
    empty: {}
  }
})

// переключаем сценарий
ApiResponseEmulator.setResponse('user', 'empty')

ApiResponseEmulator.resetActive()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};