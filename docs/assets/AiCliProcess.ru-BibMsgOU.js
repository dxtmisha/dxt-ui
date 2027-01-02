import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiCliProcess - Менеджер дочерних процессов CLI`}),`
`,c.jsx(t.h1,{id:`класс-aicliprocess`,children:`Класс AiCliProcess`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiCliProcess`}),` управляет полным жизненным циклом дочерних процессов CLI: ленивой загрузкой `,c.jsx(t.code,{children:`node:child_process`}),`, предварительной проверкой статуса отмены, запуском процессов без shell-интерполяции, взаимоисключающей обработкой `,c.jsx(t.code,{children:`AbortSignal`}),` и `,c.jsx(t.code,{children:`timeoutMs`}),`, корректной остановкой через `,c.jsx(t.code,{children:`SIGTERM`}),` и маршрутизацией ошибок через `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Ленивая и дедуплицированная загрузка `,c.jsx(t.code,{children:`node:child_process`})]}),` — `,c.jsx(t.code,{children:`ensureSpawn()`}),` загружает `,c.jsx(t.code,{children:`spawn`}),` по требованию, проверяет доступность функции и объединяет параллельные вызовы, сохраняя изоморфность модуля.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Взаимоисключающая очистка `,c.jsx(t.code,{children:`abort`}),` и `,c.jsx(t.code,{children:`timeout`})]}),` — срабатывание отмены или таймаута немедленно освобождает второй обработчик, а при заранее отменённом `,c.jsx(t.code,{children:`abortSignal`}),` таймер не создаётся.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Идемпотентное завершение`}),` — `,c.jsx(t.code,{children:`terminate()`}),` отправляет `,c.jsx(t.code,{children:`SIGTERM`}),` только если процесс ещё не остановлен и не имеет `,c.jsx(t.code,{children:`exitCode`}),` или `,c.jsx(t.code,{children:`signalCode`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованная телеметрия ошибок`}),` — отправляет события `,c.jsx(t.code,{children:`spawnNotInitialized`}),`, `,c.jsx(t.code,{children:`spawnUnavailable`}),`, `,c.jsx(t.code,{children:`aborted`}),`, `,c.jsx(t.code,{children:`timeout`}),`, `,c.jsx(t.code,{children:`processError`}),` и `,c.jsx(t.code,{children:`exit`}),` в `,c.jsx(t.code,{children:`ErrorCenter`}),` с группой `,c.jsx(t.code,{children:`descriptor.providerId`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiCliProcess(config: AiCliConfig)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiCliConfig`}),` — менеджер конфигурации CLI с командой, аргументами, рабочей директорией, переменными окружения, таймаутом и дескриптором.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`assertnotaborted`,children:c.jsx(t.code,{children:`assertNotAborted`})}),`
`,c.jsxs(t.p,{children:[`Выбрасывает ошибку отмены и регистрирует событие `,c.jsx(t.code,{children:`aborted`}),` в `,c.jsx(t.code,{children:`ErrorCenter`}),`, если `,c.jsx(t.code,{children:`abortSignal`}),` уже находится в прерванном состоянии.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — опциональный сигнал отмены для проверки до запуска процесса.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`processManager.assertNotAborted(callOptions.abortSignal)
`})}),`
`,c.jsx(t.h3,{id:`createexiterror`,children:c.jsx(t.code,{children:`createExitError`})}),`
`,c.jsxs(t.p,{children:[`Создаёт информативный объект `,c.jsx(t.code,{children:`Error`}),` и регистрирует событие `,c.jsx(t.code,{children:`exit`}),` в `,c.jsx(t.code,{children:`ErrorCenter`}),` при завершении процесса с ненулевым кодом (предпочитая очищенный `,c.jsx(t.code,{children:`stderr`}),`, затем `,c.jsx(t.code,{children:`stdout`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitCode?: number | null`}),` — код завершения процесса (`,c.jsx(t.code,{children:`'unknown'`}),` при `,c.jsx(t.code,{children:`null`}),` или `,c.jsx(t.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stderrText?: string`}),` — собранный вывод stderr (по умолчанию `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stdoutText?: string`}),` — собранный вывод stdout (по умолчанию `,c.jsx(t.code,{children:`''`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Error`}),` — экземпляр ошибки.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const error = processManager.createExitError(1, 'Authentication failed', '')
`})}),`
`,c.jsx(t.h3,{id:`ensurespawn`,children:c.jsx(t.code,{children:`ensureSpawn`})}),`
`,c.jsxs(t.p,{children:[`Лениво импортирует, проверяет и кэширует `,c.jsx(t.code,{children:`spawn`}),` из `,c.jsx(t.code,{children:`node:child_process`}),`, объединяя параллельные вызовы и сбрасывая промис после завершения для возможности повторной попытки.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<typeof nodeSpawn>`}),` — кэшированная функция `,c.jsx(t.code,{children:`spawn`}),` из Node.js.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await processManager.ensureSpawn()
`})}),`
`,c.jsx(t.h3,{id:`reportprocesserror`,children:c.jsx(t.code,{children:`reportProcessError`})}),`
`,c.jsxs(t.p,{children:[`Регистрирует ошибку запуска или выполнения дочернего процесса в `,c.jsx(t.code,{children:`ErrorCenter`}),` с кодом `,c.jsx(t.code,{children:`processError`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error: unknown`}),` — экземпляр ошибки дочернего процесса или произвольное значение ошибки.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`childProcess.on('error', (error) => {
  processManager.reportProcessError(error)
})
`})}),`
`,c.jsx(t.h3,{id:`spawn`,children:c.jsx(t.code,{children:`spawn`})}),`
`,c.jsxs(t.p,{children:[`Запускает дочерний процесс CLI с аргументами из `,c.jsx(t.code,{children:`config.toArgs(...)`}),` и подключает взаимоисключающие обработчики `,c.jsx(t.code,{children:`abortSignal`}),` и `,c.jsx(t.code,{children:`timeoutMs`}),`. Требует предварительного вызова `,c.jsx(t.code,{children:`ensureSpawn()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputFormat: AiCliOutputFormat`}),` — формат вывода CLI (`,c.jsx(t.code,{children:`'json'`}),` или `,c.jsx(t.code,{children:`'stream-json'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId: string`}),` — итоговый идентификатор модели.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`promptText: string`}),` — сериализованный текст prompt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — опциональный сигнал отмены.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onCancel?: (error: unknown) => void`}),` — опциональный колбэк отмены или таймаута.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AiCliSpawnedProcess`}),` — объект с полями `,c.jsx(t.code,{children:`childProcess`}),` и `,c.jsx(t.code,{children:`cleanup()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCliConfig, AiCliProcess } from '@dxtmisha/ai'

const config = new AiCliConfig(descriptor, { customCli: { timeoutMs: 30000 } })
const processManager = new AiCliProcess(config)
await processManager.ensureSpawn()

const { childProcess, cleanup } = processManager.spawn('json', 'model-1', 'Ping', undefined, (error) => {
  processManager.reportProcessError(error)
})
childProcess.on('close', () => cleanup())
`})}),`
`,c.jsx(t.h3,{id:`terminate`,children:c.jsx(t.code,{children:`terminate`})}),`
`,c.jsxs(t.p,{children:[`Корректно завершает работающий дочерний процесс сигналом `,c.jsx(t.code,{children:`SIGTERM`}),`, если он ещё не был остановлен и не завершился ранее.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`childProcess: ChildProcess`}),` — запущенный дочерний процесс.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`processManager.terminate(childProcess)
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aiclioutputformat`,children:`AiCliOutputFormat`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'json' | 'stream-json'`}),` — формат вывода, поддерживаемый CLI-провайдерами.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiclispawnedprocess`,children:`AiCliSpawnedProcess`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`childProcess: ChildProcess`}),` — экземпляр дочернего процесса Node.js.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cleanup: () => void`}),` — функция очистки, удаляющая обработчики отмены и сбрасывающая таймеры таймаута.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};