import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiCli - Абстрактный оркестратор CLI-провайдера`}),`
`,c.jsx(n.h1,{id:`класс-aicli`,children:`Класс AiCli`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiCli`}),` — это `,c.jsx(n.strong,{children:`абстрактный оркестратор провайдера`}),`, интегрирующий CLI-инструменты AI (`,c.jsx(n.code,{children:`agy`}),`, `,c.jsx(n.code,{children:`claude`}),`, `,c.jsx(n.code,{children:`codex`}),`, `,c.jsx(n.code,{children:`copilot`}),`, `,c.jsx(n.code,{children:`agent`}),`, `,c.jsx(n.code,{children:`gemini`}),`, `,c.jsx(n.code,{children:`opencode`}),`, `,c.jsx(n.code,{children:`qwen`}),`) с Vercel AI SDK v4 (`,c.jsx(n.code,{children:`LanguageModel`}),`). Он лениво объединяет `,c.jsx(n.code,{children:`AiCliConfig`}),`, `,c.jsx(n.code,{children:`AiCliPrompt`}),`, `,c.jsx(n.code,{children:`AiCliProcess`}),`, `,c.jsx(n.code,{children:`AiCliParser`}),`, `,c.jsx(n.code,{children:`AiCliGenerate`}),` и `,c.jsx(n.code,{children:`AiCliStream`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивая композиция подменеджеров`}),` — создаёт `,c.jsx(n.code,{children:`AiCliPrompt`}),`, `,c.jsx(n.code,{children:`AiCliProcess`}),`, `,c.jsx(n.code,{children:`TParser`}),`, `,c.jsx(n.code,{children:`AiCliGenerate`}),` и `,c.jsx(n.code,{children:`AiCliStream`}),` только при первом обращении.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нативный контракт Vercel AI SDK v4`}),` — формирует объекты `,c.jsx(n.code,{children:`LanguageModel`}),` (`,c.jsx(n.code,{children:`specificationVersion: 'v4'`}),`) и функции-фабрики `,c.jsx(n.code,{children:`AiProviderFactory`}),`, совместимые с `,c.jsx(n.code,{children:`AiSingle`}),`, `,c.jsx(n.code,{children:`AiProviders`}),`, `,c.jsx(n.code,{children:`generateText()`}),` и `,c.jsx(n.code,{children:`streamText()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Прямая передача HTTP(S) ссылок`}),` — задаёт `,c.jsx(n.code,{children:`supportedUrls: { '*/*': [/^https?:\\/\\//i] }`}),`, передавая URL-вложения напрямую в сериализатор prompt без предварительного скачивания SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Расширение через шаблонный метод`}),` — конкретные оркестраторы передают экземпляр `,c.jsx(n.code,{children:`TConfig`}),` в `,c.jsx(n.code,{children:`super(config)`}),` и реализуют `,c.jsx(n.code,{children:`protected abstract createParser(): TParser`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new ConcreteCli(config: TConfig)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: TConfig`}),` — менеджер конфигурации провайдера, наследующий `,c.jsx(n.code,{children:`AiCliConfig`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`доступ-к-менеджерам`,children:`Доступ к менеджерам`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getConfig(): TConfig`}),` — Возвращает экземпляр менеджера конфигурации CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getGenerator(): AiCliGenerate`}),` — Лениво инициализирует и возвращает непотоковый исполнитель `,c.jsx(n.code,{children:`AiCliGenerate`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParser(): TParser`}),` — Лениво инициализирует и возвращает парсер вывода, созданный через `,c.jsx(n.code,{children:`createParser()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProcessManager(): AiCliProcess`}),` — Лениво инициализирует и возвращает менеджер процессов `,c.jsx(n.code,{children:`AiCliProcess`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPrompt(): AiCliPrompt`}),` — Лениво инициализирует и возвращает сериализатор `,c.jsx(n.code,{children:`AiCliPrompt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStreamer(): AiCliStream`}),` — Лениво инициализирует и возвращает потоковый исполнитель `,c.jsx(n.code,{children:`AiCliStream`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`создание-провайдера-и-модели`,children:`Создание провайдера и модели`}),`
`,c.jsx(n.h4,{id:`createfactory`,children:c.jsx(n.code,{children:`createFactory`})}),`
`,c.jsxs(n.p,{children:[`Лениво проверяет доступность `,c.jsx(n.code,{children:`node:child_process`}),` через `,c.jsx(n.code,{children:`ensureSpawn()`}),` и возвращает вызываемую фабрику `,c.jsx(n.code,{children:`AiProviderFactory`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — функция-фабрика `,c.jsx(n.code,{children:`(modelId: string) => AiCliLanguageModel`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const factory = await cli.createFactory()
const model = factory('model-name')
`})}),`
`,c.jsx(n.h4,{id:`createmodel`,children:c.jsx(n.code,{children:`createModel`})}),`
`,c.jsxs(n.p,{children:[`Создаёт объект `,c.jsx(n.code,{children:`LanguageModel`}),` стандарта Vercel AI SDK v4 для указанного идентификатора модели (с откатом к `,c.jsx(n.code,{children:`'default'`}),` при отсутствии значения, `,c.jsx(n.code,{children:`null`}),`, пустой или пробельной строке).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId?: string | null`}),` — опциональный идентификатор целевой модели CLI.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AiCliLanguageModel`}),` — экземпляр `,c.jsx(n.code,{children:`LanguageModel`}),` версии v4.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const model = cli.createModel('model-name')
const result = await model.doGenerate({
  prompt: [{ role: 'user', content: [{ type: 'text', text: 'Привет!' }] }]
})
`})}),`
`,c.jsx(n.h3,{id:`защищённый-хук-расширения`,children:`Защищённый хук расширения`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract createParser(): TParser`}),` — Создаёт и возвращает экземпляр парсера `,c.jsx(n.code,{children:`AiCliParser`}),` конкретного провайдера при первом обращении.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`расширение-aicli`,children:`Расширение AiCli`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCli, AiCliConfig, type AiCallOptions } from '@dxtmisha/ai'

class CustomCli extends AiCli<CustomCliConfig, CustomCliParser> {
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(new CustomCliConfig(providerOptions))
  }

  protected createParser(): CustomCliParser {
    return new CustomCliParser()
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};