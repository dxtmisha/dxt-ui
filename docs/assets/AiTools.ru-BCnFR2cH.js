import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiTools - Менеджер инструментов и шагов`}),`
`,c.jsx(n.h1,{id:`класс-aitools`,children:`Класс AiTools`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiTools`}),` управляет `,c.jsxs(n.strong,{children:[`инструментами Vercel AI SDK (`,c.jsx(n.code,{children:`ToolSet`}),`)`]}),`, стратегией `,c.jsx(n.strong,{children:c.jsx(n.code,{children:`toolChoice`})}),` и условиями остановки многошагового цикла `,c.jsx(n.strong,{children:c.jsx(n.code,{children:`stopWhen`})}),` для клиентов `,c.jsx(n.code,{children:`AiSingle`}),` и `,c.jsx(n.code,{children:`AiChat`}),`. Если инструменты зарегистрированы без явного `,c.jsx(n.code,{children:`stopWhen`}),`, `,c.jsx(n.code,{children:`AiTools`}),` автоматически применяет `,c.jsx(n.code,{children:`stepCountIs(5)`}),`, чтобы результаты выполнения инструментов возвращались модели для генерации финального текстового ответа.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматический многошаговый цикл`}),` — по умолчанию применяет `,c.jsx(n.code,{children:`stepCountIs(AI_DEFAULT_TOOL_MAX_STEPS)`}),` (`,c.jsx(n.code,{children:`5`}),` шагов) при наличии инструментов, предотвращая обрыв генерации сразу после первого вызова функции.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Гибкая настройка `,c.jsx(n.code,{children:`stopWhen`})]}),` — принимает положительное число шагов (преобразуется через `,c.jsx(n.code,{children:`stepCountIs`}),`), одиночный `,c.jsx(n.code,{children:`StopCondition`}),` или `,c.jsx(n.code,{children:`ReadonlyArray<StopCondition>`}),` (включая `,c.jsx(n.code,{children:`as const`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защитное копирование и фильтрация ключей`}),` — изолирует внутренний словарь инструментов, массивы `,c.jsx(n.code,{children:`stopWhen`}),` и объектную форму `,c.jsx(n.code,{children:`toolChoice`}),` от внешних мутаций и блокирует опасные ключи (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Чистая сериализация пустого состояния`}),` — `,c.jsx(n.code,{children:`toCallParams()`}),` возвращает `,c.jsx(n.code,{children:`{}`}),`, если инструменты и условия остановки не заданы.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiTools(
  tools?: ToolSet,
  stopWhen?: AiStopWhen,
  toolChoice?: ToolChoice<ToolSet>
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tools?: ToolSet`}),` — опциональный начальный словарь инструментов Vercel AI SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopWhen?: AiStopWhen`}),` — опциональное число шагов, `,c.jsx(n.code,{children:`StopCondition`}),` или `,c.jsx(n.code,{children:`StopCondition[]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toolChoice?: ToolChoice<ToolSet>`}),` — опциональная стратегия выбора инструмента (`,c.jsx(n.code,{children:`'auto'`}),`, `,c.jsx(n.code,{children:`'none'`}),`, `,c.jsx(n.code,{children:`'required'`}),` или `,c.jsx(n.code,{children:`{ type: 'tool', toolName }`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`проверки-состояния`,children:`Проверки состояния`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isEmpty(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если ни один инструмент не зарегистрирован.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(name: string): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если инструмент с именем `,c.jsx(n.code,{children:`name`}),` зарегистрирован.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`чтение-инструментов-и-настроек`,children:`Чтение инструментов и настроек`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): ToolSet`}),` — Возвращает поверхностную копию всех зарегистрированных инструментов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getNames(): string[]`}),` — Возвращает массив имён зарегистрированных инструментов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStopWhen(): AiStopWhen | undefined`}),` — Возвращает текущее значение `,c.jsx(n.code,{children:`stopWhen`}),` (копируя массив).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getToolChoice(): ToolChoice<ToolSet> | undefined`}),` — Возвращает стратегию `,c.jsx(n.code,{children:`toolChoice`}),` (копируя объектную форму).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`изменение-инструментов-и-настроек`,children:`Изменение инструментов и настроек`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(tools?: ToolSet): this`}),` — Заменяет все зарегистрированные инструменты копией `,c.jsx(n.code,{children:`tools`}),` (по умолчанию `,c.jsx(n.code,{children:`{}`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setStopWhen(stopWhen?: AiStopWhen): this`}),` — Устанавливает или сбрасывает условие остановки либо лимит шагов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setToolChoice(toolChoice?: ToolChoice<ToolSet>): this`}),` — Устанавливает или сбрасывает стратегию выбора инструмента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(name: string, definition: ToolSet[string]): this`}),` — Регистрирует или заменяет один инструмент по имени.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList(tools: ToolSet): this`}),` — Добавляет несколько инструментов в текущий реестр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(name: string): this`}),` — Удаляет инструмент по имени.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Очищает все зарегистрированные инструменты, `,c.jsx(n.code,{children:`stopWhen`}),` и `,c.jsx(n.code,{children:`toolChoice`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`сериализация-для-sdk`,children:`Сериализация для SDK`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toCallParams(): AiToolCallParams`}),` — Формирует объект `,c.jsx(n.code,{children:`{ tools?, toolChoice?, stopWhen? }`}),` для передачи в `,c.jsx(n.code,{children:`generateText()`}),` или `,c.jsx(n.code,{children:`streamText()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { jsonSchema, tool } from 'ai'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};