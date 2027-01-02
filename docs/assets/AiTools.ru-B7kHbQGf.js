import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiTools - Менеджер инструментов и шагов`}),`
`,c.jsx(t.h1,{id:`класс-aitools`,children:`Класс AiTools`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiTools`}),` управляет `,c.jsxs(t.strong,{children:[`инструментами Vercel AI SDK (`,c.jsx(t.code,{children:`ToolSet`}),`)`]}),`, стратегией `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`toolChoice`})}),` и условиями остановки многошагового цикла `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`stopWhen`})}),` для клиентов `,c.jsx(t.code,{children:`AiSingle`}),` и `,c.jsx(t.code,{children:`AiChat`}),`. Если инструменты зарегистрированы без явного `,c.jsx(t.code,{children:`stopWhen`}),`, `,c.jsx(t.code,{children:`AiTools`}),` автоматически применяет `,c.jsx(t.code,{children:`stepCountIs(5)`}),`, чтобы результаты выполнения инструментов возвращались модели для генерации финального текстового ответа.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматический многошаговый цикл`}),` — по умолчанию применяет `,c.jsx(t.code,{children:`stepCountIs(AI_DEFAULT_TOOL_MAX_STEPS)`}),` (`,c.jsx(t.code,{children:`5`}),` шагов) при наличии инструментов, предотвращая обрыв генерации сразу после первого вызова функции.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Гибкая настройка `,c.jsx(t.code,{children:`stopWhen`})]}),` — принимает положительное число шагов (преобразуется через `,c.jsx(t.code,{children:`stepCountIs`}),`), одиночный `,c.jsx(t.code,{children:`StopCondition`}),` или `,c.jsx(t.code,{children:`ReadonlyArray<StopCondition>`}),` (включая `,c.jsx(t.code,{children:`as const`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защитное копирование и фильтрация ключей`}),` — изолирует внутренний словарь инструментов, массивы `,c.jsx(t.code,{children:`stopWhen`}),` и объектную форму `,c.jsx(t.code,{children:`toolChoice`}),` от внешних мутаций и блокирует опасные ключи (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Чистая сериализация пустого состояния`}),` — `,c.jsx(t.code,{children:`toCallParams()`}),` возвращает `,c.jsx(t.code,{children:`{}`}),`, если инструменты и условия остановки не заданы.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiTools(
  tools?: ToolSet,
  stopWhen?: AiStopWhen,
  toolChoice?: ToolChoice<ToolSet>
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tools?: ToolSet`}),` — опциональный начальный словарь инструментов Vercel AI SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopWhen?: AiStopWhen`}),` — опциональное число шагов, `,c.jsx(t.code,{children:`StopCondition`}),` или `,c.jsx(t.code,{children:`StopCondition[]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toolChoice?: ToolChoice<ToolSet>`}),` — опциональная стратегия выбора инструмента (`,c.jsx(t.code,{children:`'auto'`}),`, `,c.jsx(t.code,{children:`'none'`}),`, `,c.jsx(t.code,{children:`'required'`}),` или `,c.jsx(t.code,{children:`{ type: 'tool', toolName }`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`проверки-состояния`,children:`Проверки состояния`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isEmpty(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если ни один инструмент не зарегистрирован.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(name: string): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если инструмент с именем `,c.jsx(t.code,{children:`name`}),` зарегистрирован.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`чтение-инструментов-и-настроек`,children:`Чтение инструментов и настроек`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): ToolSet`}),` — Возвращает поверхностную копию всех зарегистрированных инструментов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getNames(): string[]`}),` — Возвращает массив имён зарегистрированных инструментов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStopWhen(): AiStopWhen | undefined`}),` — Возвращает текущее значение `,c.jsx(t.code,{children:`stopWhen`}),` (копируя массив).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getToolChoice(): ToolChoice<ToolSet> | undefined`}),` — Возвращает стратегию `,c.jsx(t.code,{children:`toolChoice`}),` (копируя объектную форму).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`изменение-инструментов-и-настроек`,children:`Изменение инструментов и настроек`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(tools?: ToolSet): this`}),` — Заменяет все зарегистрированные инструменты копией `,c.jsx(t.code,{children:`tools`}),` (по умолчанию `,c.jsx(t.code,{children:`{}`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setStopWhen(stopWhen?: AiStopWhen): this`}),` — Устанавливает или сбрасывает условие остановки либо лимит шагов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setToolChoice(toolChoice?: ToolChoice<ToolSet>): this`}),` — Устанавливает или сбрасывает стратегию выбора инструмента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(name: string, definition: ToolSet[string]): this`}),` — Регистрирует или заменяет один инструмент по имени.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(tools: ToolSet): this`}),` — Добавляет несколько инструментов в текущий реестр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(name: string): this`}),` — Удаляет инструмент по имени.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Очищает все зарегистрированные инструменты, `,c.jsx(t.code,{children:`stopWhen`}),` и `,c.jsx(t.code,{children:`toolChoice`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`сериализация-для-sdk`,children:`Сериализация для SDK`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toCallParams(): AiToolCallParams`}),` — Формирует объект `,c.jsx(t.code,{children:`{ tools?, toolChoice?, stopWhen? }`}),` для передачи в `,c.jsx(t.code,{children:`generateText()`}),` или `,c.jsx(t.code,{children:`streamText()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { jsonSchema, tool } from 'ai'
import { AiChat, AiProviders, aiProviderOpenAi } from '@dxtmisha/ai'

AiProviders.add('openai', aiProviderOpenAi)

const chat = new AiChat({
  provider: 'openai',
  key: process.env.OPENAI_API_KEY,
  model: 'gpt-4o'
})

chat.getTools()
  .add('checkOrder', tool({
    description: 'Проверка статуса заказа по номеру',
    inputSchema: jsonSchema<{ orderId: string }>({
      type: 'object',
      properties: { orderId: { type: 'string' } },
      required: ['orderId']
    }),
    execute: async ({ orderId }) => ({ orderId, status: 'shipped' })
  }))
  .setStopWhen(4)

const answer = await chat.send('Где заказ #1042?')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};