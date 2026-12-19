import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiBase - Абстрактный базовый клиент`}),`
`,c.jsx(n.h1,{id:`класс-aibase`,children:`Класс AiBase`}),`
`,c.jsxs(n.p,{children:[`Абстрактный класс `,c.jsx(n.code,{children:`AiBase`}),` служит `,c.jsx(n.strong,{children:`общим базовым оркестратором`}),` для AI-клиентов в `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` (расширяется однозапросовым клиентом `,c.jsx(n.code,{children:`AiSingle`}),` и многоходовым чат-клиентом `,c.jsx(n.code,{children:`AiChat`}),`). Он лениво инициализирует и связывает менеджеры `,c.jsx(n.code,{children:`AiConfig`}),`, `,c.jsx(n.code,{children:`AiLogger`}),`, `,c.jsx(n.code,{children:`AiModel`}),`, `,c.jsx(n.code,{children:`AiRunner`}),`, `,c.jsx(n.code,{children:`AiTools`}),`, `,c.jsx(n.code,{children:`AiPrompt`}),`, `,c.jsx(n.code,{children:`AiImages`}),`, `,c.jsx(n.code,{children:`AiFiles`}),` и `,c.jsx(n.code,{children:`AiContents`}),`, а также предоставляет защищённые методы сборки мультимодальных сообщений пользователя, условного сжатия изображений и сброса буферов ввода.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивая инициализация подсистем`}),` — создаёт вспомогательные менеджеры (`,c.jsx(n.code,{children:`logger`}),`, `,c.jsx(n.code,{children:`model`}),`, `,c.jsx(n.code,{children:`runner`}),`, `,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`images`}),`, `,c.jsx(n.code,{children:`files`}),`, `,c.jsx(n.code,{children:`prompt`}),`, `,c.jsx(n.code,{children:`contents`}),`) только при первом обращении, экономя память.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая инвалидация модели`}),` — связывает обновления `,c.jsx(n.code,{children:`AiConfig`}),` напрямую с `,c.jsx(n.code,{children:`AiModel.invalidate(resetClient)`}),`, сбрасывая клиент при смене ключа/провайдера и переиспользуя фабрику провайдера при переключении модели.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сборка мультимодальных сообщений`}),` — объединяет изображения, файлы, статический текстовый контекст и динамический ввод пользователя в корректный объект `,c.jsx(n.code,{children:`ModelMessage`}),` для Vercel AI SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Чтение статистики без лишних аллокаций`}),` — `,c.jsx(n.code,{children:`getTotalUsage()`}),` и `,c.jsx(n.code,{children:`getLastResult()`}),` безопасно возвращают нулевые значения / `,c.jsx(n.code,{children:`undefined`}),` без создания `,c.jsx(n.code,{children:`AiRunner`}),`, если запросы ещё не выполнялись.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiBase(config?: AiBaseConfigOptions) // через класс-наследник
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiBaseConfigOptions = {}`}),` — начальные опции конфигурации клиента (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`provider`}),`, `,c.jsx(n.code,{children:`key`}),`, `,c.jsx(n.code,{children:`model`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, `,c.jsx(n.code,{children:`headers`}),`, `,c.jsx(n.code,{children:`compress`}),`, `,c.jsx(n.code,{children:`maxRetries`}),`, `,c.jsx(n.code,{children:`timeoutMs`}),`, `,c.jsx(n.code,{children:`logger`}),`, `,c.jsx(n.code,{children:`options`}),`, `,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`toolChoice`}),`, `,c.jsx(n.code,{children:`stopWhen`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`доступ-к-менеджерам-и-статистике`,children:`Доступ к менеджерам и статистике`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getConfig(): AiConfig`}),` — Возвращает менеджер конфигурации `,c.jsx(n.code,{children:`AiConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getContents(): AiContents`}),` — Лениво создаёт и возвращает менеджер статического текста `,c.jsx(n.code,{children:`AiContents`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFiles(): AiFiles`}),` — Лениво создаёт и возвращает менеджер файловых вложений `,c.jsx(n.code,{children:`AiFiles`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImages(): AiImages`}),` — Лениво создаёт и возвращает менеджер изображений и сжатия `,c.jsx(n.code,{children:`AiImages`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Возвращает защитную копию результата последней генерации или потока, если она выполнялась.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLogger(): AiLogger`}),` — Лениво создаёт и возвращает диагностический логгер `,c.jsx(n.code,{children:`AiLogger`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getModel(): AiModel`}),` — Лениво создаёт и возвращает менеджер языковой модели `,c.jsx(n.code,{children:`AiModel`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPrompt(): AiPrompt`}),` — Лениво создаёт и возвращает менеджер системного prompt `,c.jsx(n.code,{children:`AiPrompt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRunner(): AiRunner`}),` — Лениво создаёт и возвращает движок выполнения `,c.jsx(n.code,{children:`AiRunner`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTools(): AiTools`}),` — Лениво создаёт и возвращает менеджер инструментов `,c.jsx(n.code,{children:`AiTools`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Возвращает суммарную статистику расхода токенов по завершённым запросам данного клиента.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`жизненный-цикл-и-сброс`,children:`Жизненный цикл и сброс`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Очищает накопленные системный prompt, изображения, файлы и статическое содержимое, сохраняя зарегистрированные инструменты и конфигурацию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetTotalUsage(): this`}),` — Сбрасывает суммарную статистику расхода токенов в ноль.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`защищённые-методы-для-наследников`,children:`Защищённые методы для наследников`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getToolParams(): AiToolCallParams | undefined`}),` — Возвращает параметры вызова инструментов, если `,c.jsx(n.code,{children:`AiTools`}),` настроен, либо `,c.jsx(n.code,{children:`undefined`}),`, если инструменты не заданы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetInput(): this`}),` — Очищает накопленные вложения запроса (`,c.jsx(n.code,{children:`images`}),`, `,c.jsx(n.code,{children:`files`}),`, `,c.jsx(n.code,{children:`contents`}),`), не затрагивая `,c.jsx(n.code,{children:`prompt`}),` и `,c.jsx(n.code,{children:`tools`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compressImages(): Promise<void>`}),` — Сжимает накопленные изображения, если `,c.jsx(n.code,{children:`AiImages`}),` инициализирован и сжатие включено в `,c.jsx(n.code,{children:`AiConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createUserMessage(contents?: string): ModelMessage`}),` — Собирает пользовательское сообщение `,c.jsx(n.code,{children:`ModelMessage`}),` Vercel AI SDK из накопленных изображений, файлов, статического контента и динамического ввода.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-расширения-классом-наследником`,children:`Пример расширения классом-наследником`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiBase, type AiGenerateResult } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aibaseconfigoptions`,children:`AiBaseConfigOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`...AiConfigOptions`}),` — все параметры подключения, повторов, таймаутов, сжатия, логирования и генерации из `,c.jsx(n.code,{children:`AiConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tools?: ToolSet`}),` — начальный набор инструментов Vercel AI SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toolChoice?: ToolChoice<ToolSet>`}),` — начальная стратегия выбора инструмента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopWhen?: AiStopWhen`}),` — начальное условие остановки или лимит шагов цикла инструментов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aitotalusage`,children:`AiTotalUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputTokens: number`}),` — суммарное количество входных токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputTokens: number`}),` — суммарное количество выходных токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`totalTokens: number`}),` — общее суммарное количество токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`requests: number`}),` — количество завершённых запросов, вернувших статистику токенов.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};