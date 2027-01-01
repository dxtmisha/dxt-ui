import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiCli - Абстрактный оркестратор CLI-провайдера`}),`
`,c.jsx(t.h1,{id:`класс-aicli`,children:`Класс AiCli`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiCli`}),` — это `,c.jsx(t.strong,{children:`абстрактный оркестратор провайдера`}),`, интегрирующий CLI-инструменты AI (`,c.jsx(t.code,{children:`agy`}),`, `,c.jsx(t.code,{children:`claude`}),`, `,c.jsx(t.code,{children:`codex`}),`, `,c.jsx(t.code,{children:`copilot`}),`, `,c.jsx(t.code,{children:`agent`}),`, `,c.jsx(t.code,{children:`gemini`}),`, `,c.jsx(t.code,{children:`opencode`}),`, `,c.jsx(t.code,{children:`qwen`}),`) с Vercel AI SDK v4 (`,c.jsx(t.code,{children:`LanguageModel`}),`). Он лениво объединяет `,c.jsx(t.code,{children:`AiCliConfig`}),`, `,c.jsx(t.code,{children:`AiCliPrompt`}),`, `,c.jsx(t.code,{children:`AiCliProcess`}),`, `,c.jsx(t.code,{children:`AiCliParser`}),`, `,c.jsx(t.code,{children:`AiCliGenerate`}),` и `,c.jsx(t.code,{children:`AiCliStream`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивая композиция подменеджеров`}),` — создаёт `,c.jsx(t.code,{children:`AiCliPrompt`}),`, `,c.jsx(t.code,{children:`AiCliProcess`}),`, `,c.jsx(t.code,{children:`TParser`}),`, `,c.jsx(t.code,{children:`AiCliGenerate`}),` и `,c.jsx(t.code,{children:`AiCliStream`}),` только при первом обращении.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нативный контракт Vercel AI SDK v4`}),` — формирует объекты `,c.jsx(t.code,{children:`LanguageModel`}),` (`,c.jsx(t.code,{children:`specificationVersion: 'v4'`}),`) и функции-фабрики `,c.jsx(t.code,{children:`AiProviderFactory`}),`, совместимые с `,c.jsx(t.code,{children:`AiSingle`}),`, `,c.jsx(t.code,{children:`AiProviders`}),`, `,c.jsx(t.code,{children:`generateText()`}),` и `,c.jsx(t.code,{children:`streamText()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Прямая передача HTTP(S) ссылок`}),` — задаёт `,c.jsx(t.code,{children:`supportedUrls: { '*/*': [/^https?:\\/\\//i] }`}),`, передавая URL-вложения напрямую в сериализатор prompt без предварительного скачивания SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Расширение через шаблонный метод`}),` — конкретные оркестраторы передают экземпляр `,c.jsx(t.code,{children:`TConfig`}),` в `,c.jsx(t.code,{children:`super(config)`}),` и реализуют `,c.jsx(t.code,{children:`protected abstract createParser(): TParser`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new ConcreteCli(config: TConfig)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: TConfig`}),` — менеджер конфигурации провайдера, наследующий `,c.jsx(t.code,{children:`AiCliConfig`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`доступ-к-менеджерам`,children:`Доступ к менеджерам`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getConfig(): TConfig`}),` — Возвращает экземпляр менеджера конфигурации CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getGenerator(): AiCliGenerate`}),` — Лениво инициализирует и возвращает непотоковый исполнитель `,c.jsx(t.code,{children:`AiCliGenerate`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParser(): TParser`}),` — Лениво инициализирует и возвращает парсер вывода, созданный через `,c.jsx(t.code,{children:`createParser()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getProcessManager(): AiCliProcess`}),` — Лениво инициализирует и возвращает менеджер процессов `,c.jsx(t.code,{children:`AiCliProcess`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPrompt(): AiCliPrompt`}),` — Лениво инициализирует и возвращает сериализатор `,c.jsx(t.code,{children:`AiCliPrompt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStreamer(): AiCliStream`}),` — Лениво инициализирует и возвращает потоковый исполнитель `,c.jsx(t.code,{children:`AiCliStream`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`создание-провайдера-и-модели`,children:`Создание провайдера и модели`}),`
`,c.jsx(t.h4,{id:`createfactory`,children:c.jsx(t.code,{children:`createFactory`})}),`
`,c.jsxs(t.p,{children:[`Лениво проверяет доступность `,c.jsx(t.code,{children:`node:child_process`}),` через `,c.jsx(t.code,{children:`ensureSpawn()`}),` и возвращает вызываемую фабрику `,c.jsx(t.code,{children:`AiProviderFactory`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — функция-фабрика `,c.jsx(t.code,{children:`(modelId: string) => AiCliLanguageModel`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const factory = await cli.createFactory()
const model = factory('model-name')
`})}),`
`,c.jsx(t.h4,{id:`createmodel`,children:c.jsx(t.code,{children:`createModel`})}),`
`,c.jsxs(t.p,{children:[`Создаёт объект `,c.jsx(t.code,{children:`LanguageModel`}),` стандарта Vercel AI SDK v4 для указанного идентификатора модели (с откатом к `,c.jsx(t.code,{children:`'default'`}),` при отсутствии значения, `,c.jsx(t.code,{children:`null`}),`, пустой или пробельной строке).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId?: string | null`}),` — опциональный идентификатор целевой модели CLI.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AiCliLanguageModel`}),` — экземпляр `,c.jsx(t.code,{children:`LanguageModel`}),` версии v4.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const model = cli.createModel('model-name')
const result = await model.doGenerate({
  prompt: [{ role: 'user', content: [{ type: 'text', text: 'Привет!' }] }]
})
`})}),`
`,c.jsx(t.h3,{id:`защищённый-хук-расширения`,children:`Защищённый хук расширения`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract createParser(): TParser`}),` — Создаёт и возвращает экземпляр парсера `,c.jsx(t.code,{children:`AiCliParser`}),` конкретного провайдера при первом обращении.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`расширение-aicli`,children:`Расширение AiCli`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCli, AiCliConfig, type AiCallOptions } from '@dxtmisha/ai'

class CustomCli extends AiCli<CustomCliConfig, CustomCliParser> {
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(new CustomCliConfig(providerOptions))
  }

  protected createParser(): CustomCliParser {
    return new CustomCliParser()
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};