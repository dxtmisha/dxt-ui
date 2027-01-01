import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ApiResponseEmulator - Эмуляция ответов API для тестов`}),`
`,c.jsx(n.h1,{id:`класс-apiresponseemulator`,children:`Класс ApiResponseEmulator`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`ApiResponseEmulator`}),` — `,c.jsx(n.strong,{children:`статический реестр эмуляторов ответов API`}),`, предназначенный только для тестирования. Каждый эмулятор описывает эндпоинт и несколько именованных ответов, активный из них можно переключать во время работы. Реестр намеренно общий для всех SSR-запросов, поэтому не используйте его в продакшене.`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`регистрация`,children:`Регистрация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(item: ApiResponseEmulatorItem | ApiResponseEmulatorList): void`}),` — добавляет эмуляторы; эмулятор с тем же id заменяется.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addResponse(id: string, code: string, response): boolean`}),` — добавляет или переопределяет один именованный ответ и делает его активным.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addResponses(id: string, responses: ApiResponseEmulatorResponses): boolean`}),` — добавляет или переопределяет несколько именованных ответов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(id: string): boolean`}),` — удаляет эмулятор и его активный выбор.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — очищает все эмуляторы и выбранные ответы.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`активный-ответ`,children:`Активный ответ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setResponse(id: string, code?: string): boolean`}),` — выбирает активный ответ; `,c.jsx(n.code,{children:`undefined`}),` сбрасывает выбор. Возвращает `,c.jsx(n.code,{children:`false`}),`, если эмулятора или кода нет.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setResponses(responses: ApiResponseEmulatorActiveMap): boolean`}),` — выбирает ответы сразу для нескольких эмуляторов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetActive(): void`}),` — сбрасывает выбор, сохраняя эмуляторы.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`чтение`,children:`Чтение`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isActive(): boolean`}),` — зарегистрирован ли хотя бы один эмулятор.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(id: string): boolean`}),` — существует ли эмулятор.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(id: string): ApiResponseEmulatorItem | undefined`}),` — эмулятор по id.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): ApiResponseEmulatorList`}),` — все эмуляторы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getInfo(id: string): ApiResponseEmulatorInfo | undefined`}),` — сериализуемая в JSON сводка об одном эмуляторе.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getInfoList(): ApiResponseEmulatorInfo[]`}),` — сводки по всем эмуляторам.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getResponse(id: string): ApiResponseItem | undefined`}),` — элемент ответа с ленивой функцией ответа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getResponseList(): ApiResponseItem[]`}),` — все элементы ответов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`управление-из-браузера`,children:`Управление из браузера`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`registerWindow(key?: string): void`}),` — выставляет методы управления в `,c.jsx(n.code,{children:`window`}),` в DOM-окружении.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ApiMethodItem, ApiResponseEmulator } from '@dxtmisha/functional-basic'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};