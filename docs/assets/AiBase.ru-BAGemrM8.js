import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiBase - Абстрактный базовый клиент`}),`
`,c.jsx(t.h1,{id:`класс-aibase`,children:`Класс AiBase`}),`
`,c.jsxs(t.p,{children:[`Абстрактный класс `,c.jsx(t.code,{children:`AiBase`}),` служит `,c.jsx(t.strong,{children:`общим базовым оркестратором`}),` для AI-клиентов в `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` (расширяется однозапросовым клиентом `,c.jsx(t.code,{children:`AiSingle`}),` и многоходовым чат-клиентом `,c.jsx(t.code,{children:`AiChat`}),`). Он лениво инициализирует и связывает менеджеры `,c.jsx(t.code,{children:`AiConfig`}),`, `,c.jsx(t.code,{children:`AiLogger`}),`, `,c.jsx(t.code,{children:`AiModel`}),`, `,c.jsx(t.code,{children:`AiRunner`}),`, `,c.jsx(t.code,{children:`AiTools`}),`, `,c.jsx(t.code,{children:`AiPrompt`}),`, `,c.jsx(t.code,{children:`AiImages`}),`, `,c.jsx(t.code,{children:`AiFiles`}),` и `,c.jsx(t.code,{children:`AiContents`}),`, а также предоставляет защищённые методы сборки мультимодальных сообщений пользователя, условного сжатия изображений и сброса буферов ввода.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивая инициализация подсистем`}),` — создаёт вспомогательные менеджеры (`,c.jsx(t.code,{children:`logger`}),`, `,c.jsx(t.code,{children:`model`}),`, `,c.jsx(t.code,{children:`runner`}),`, `,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`images`}),`, `,c.jsx(t.code,{children:`files`}),`, `,c.jsx(t.code,{children:`prompt`}),`, `,c.jsx(t.code,{children:`contents`}),`) только при первом обращении, экономя память.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая инвалидация модели`}),` — связывает обновления `,c.jsx(t.code,{children:`AiConfig`}),` напрямую с `,c.jsx(t.code,{children:`AiModel.invalidate(resetClient)`}),`, сбрасывая клиент при смене ключа/провайдера и переиспользуя фабрику провайдера при переключении модели.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сборка мультимодальных сообщений`}),` — объединяет изображения, файлы, статический текстовый контекст и динамический ввод пользователя в корректный объект `,c.jsx(t.code,{children:`ModelMessage`}),` для Vercel AI SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Чтение статистики без лишних аллокаций`}),` — `,c.jsx(t.code,{children:`getTotalUsage()`}),` и `,c.jsx(t.code,{children:`getLastResult()`}),` безопасно возвращают нулевые значения / `,c.jsx(t.code,{children:`undefined`}),` без создания `,c.jsx(t.code,{children:`AiRunner`}),`, если запросы ещё не выполнялись.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiBase(config?: AiBaseConfigOptions) // через класс-наследник
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiBaseConfigOptions = {}`}),` — начальные опции конфигурации клиента (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`provider`}),`, `,c.jsx(t.code,{children:`key`}),`, `,c.jsx(t.code,{children:`model`}),`, `,c.jsx(t.code,{children:`baseURL`}),`, `,c.jsx(t.code,{children:`headers`}),`, `,c.jsx(t.code,{children:`compress`}),`, `,c.jsx(t.code,{children:`maxRetries`}),`, `,c.jsx(t.code,{children:`timeoutMs`}),`, `,c.jsx(t.code,{children:`logger`}),`, `,c.jsx(t.code,{children:`options`}),`, `,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`toolChoice`}),`, `,c.jsx(t.code,{children:`stopWhen`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`доступ-к-менеджерам-и-статистике`,children:`Доступ к менеджерам и статистике`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getConfig(): AiConfig`}),` — Возвращает менеджер конфигурации `,c.jsx(t.code,{children:`AiConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getContents(): AiContents`}),` — Лениво создаёт и возвращает менеджер статического текста `,c.jsx(t.code,{children:`AiContents`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFiles(): AiFiles`}),` — Лениво создаёт и возвращает менеджер файловых вложений `,c.jsx(t.code,{children:`AiFiles`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImages(): AiImages`}),` — Лениво создаёт и возвращает менеджер изображений и сжатия `,c.jsx(t.code,{children:`AiImages`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Возвращает защитную копию результата последней генерации или потока, если она выполнялась.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLogger(): AiLogger`}),` — Лениво создаёт и возвращает диагностический логгер `,c.jsx(t.code,{children:`AiLogger`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getModel(): AiModel`}),` — Лениво создаёт и возвращает менеджер языковой модели `,c.jsx(t.code,{children:`AiModel`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPrompt(): AiPrompt`}),` — Лениво создаёт и возвращает менеджер системного prompt `,c.jsx(t.code,{children:`AiPrompt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRunner(): AiRunner`}),` — Лениво создаёт и возвращает движок выполнения `,c.jsx(t.code,{children:`AiRunner`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTools(): AiTools`}),` — Лениво создаёт и возвращает менеджер инструментов `,c.jsx(t.code,{children:`AiTools`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Возвращает суммарную статистику расхода токенов по завершённым запросам данного клиента.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`жизненный-цикл-и-сброс`,children:`Жизненный цикл и сброс`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Очищает накопленные системный prompt, изображения, файлы и статическое содержимое, сохраняя зарегистрированные инструменты и конфигурацию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetTotalUsage(): this`}),` — Сбрасывает суммарную статистику расхода токенов в ноль.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`защищённые-методы-для-наследников`,children:`Защищённые методы для наследников`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getToolParams(): AiToolCallParams | undefined`}),` — Возвращает параметры вызова инструментов, если `,c.jsx(t.code,{children:`AiTools`}),` настроен, либо `,c.jsx(t.code,{children:`undefined`}),`, если инструменты не заданы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetInput(): this`}),` — Очищает накопленные вложения запроса (`,c.jsx(t.code,{children:`images`}),`, `,c.jsx(t.code,{children:`files`}),`, `,c.jsx(t.code,{children:`contents`}),`), не затрагивая `,c.jsx(t.code,{children:`prompt`}),` и `,c.jsx(t.code,{children:`tools`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`compressImages(): Promise<void>`}),` — Сжимает накопленные изображения, если `,c.jsx(t.code,{children:`AiImages`}),` инициализирован и сжатие включено в `,c.jsx(t.code,{children:`AiConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createUserMessage(contents?: string): ModelMessage`}),` — Собирает пользовательское сообщение `,c.jsx(t.code,{children:`ModelMessage`}),` Vercel AI SDK из накопленных изображений, файлов, статического контента и динамического ввода.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-расширения-классом-наследником`,children:`Пример расширения классом-наследником`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiBase, type AiGenerateResult } from '@dxtmisha/ai'

class CustomSingleTurnClient extends AiBase {
  async run(input: string = ''): Promise<AiGenerateResult> {
    return this.getRunner().generate(
      () => [this.createUserMessage(input)],
      {
        system: this.prompt?.toSystem(),
        tools: this.getToolParams(),
        onBeforeRequest: () => this.compressImages()
      }
    )
  }
}
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aibaseconfigoptions`,children:`AiBaseConfigOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`...AiConfigOptions`}),` — все параметры подключения, повторов, таймаутов, сжатия, логирования и генерации из `,c.jsx(t.code,{children:`AiConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tools?: ToolSet`}),` — начальный набор инструментов Vercel AI SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toolChoice?: ToolChoice<ToolSet>`}),` — начальная стратегия выбора инструмента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopWhen?: AiStopWhen`}),` — начальное условие остановки или лимит шагов цикла инструментов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aitotalusage`,children:`AiTotalUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputTokens: number`}),` — суммарное количество входных токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputTokens: number`}),` — суммарное количество выходных токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`totalTokens: number`}),` — общее суммарное количество токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`requests: number`}),` — количество завершённых запросов, вернувших статистику токенов.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};