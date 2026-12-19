import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiCliProcess - Менеджер дочерних процессов CLI`}),`
`,c.jsx(n.h1,{id:`класс-aicliprocess`,children:`Класс AiCliProcess`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiCliProcess`}),` управляет полным жизненным циклом дочерних процессов CLI: ленивой загрузкой `,c.jsx(n.code,{children:`node:child_process`}),`, предварительной проверкой статуса отмены, запуском процессов без shell-интерполяции, взаимоисключающей обработкой `,c.jsx(n.code,{children:`AbortSignal`}),` и `,c.jsx(n.code,{children:`timeoutMs`}),`, корректной остановкой через `,c.jsx(n.code,{children:`SIGTERM`}),` и маршрутизацией ошибок через `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Ленивая и дедуплицированная загрузка `,c.jsx(n.code,{children:`node:child_process`})]}),` — `,c.jsx(n.code,{children:`ensureSpawn()`}),` загружает `,c.jsx(n.code,{children:`spawn`}),` по требованию, проверяет доступность функции и объединяет параллельные вызовы, сохраняя изоморфность модуля.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Взаимоисключающая очистка `,c.jsx(n.code,{children:`abort`}),` и `,c.jsx(n.code,{children:`timeout`})]}),` — срабатывание отмены или таймаута немедленно освобождает второй обработчик, а при заранее отменённом `,c.jsx(n.code,{children:`abortSignal`}),` таймер не создаётся.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Идемпотентное завершение`}),` — `,c.jsx(n.code,{children:`terminate()`}),` отправляет `,c.jsx(n.code,{children:`SIGTERM`}),` только если процесс ещё не остановлен и не имеет `,c.jsx(n.code,{children:`exitCode`}),` или `,c.jsx(n.code,{children:`signalCode`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованная телеметрия ошибок`}),` — отправляет события `,c.jsx(n.code,{children:`spawnNotInitialized`}),`, `,c.jsx(n.code,{children:`spawnUnavailable`}),`, `,c.jsx(n.code,{children:`aborted`}),`, `,c.jsx(n.code,{children:`timeout`}),`, `,c.jsx(n.code,{children:`processError`}),` и `,c.jsx(n.code,{children:`exit`}),` в `,c.jsx(n.code,{children:`ErrorCenter`}),` с группой `,c.jsx(n.code,{children:`descriptor.providerId`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiCliProcess(config: AiCliConfig)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiCliConfig`}),` — менеджер конфигурации CLI с командой, аргументами, рабочей директорией, переменными окружения, таймаутом и дескриптором.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`assertnotaborted`,children:c.jsx(n.code,{children:`assertNotAborted`})}),`
`,c.jsxs(n.p,{children:[`Выбрасывает ошибку отмены и регистрирует событие `,c.jsx(n.code,{children:`aborted`}),` в `,c.jsx(n.code,{children:`ErrorCenter`}),`, если `,c.jsx(n.code,{children:`abortSignal`}),` уже находится в прерванном состоянии.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — опциональный сигнал отмены для проверки до запуска процесса.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`processManager.assertNotAborted(callOptions.abortSignal)
`})}),`
`,c.jsx(n.h3,{id:`createexiterror`,children:c.jsx(n.code,{children:`createExitError`})}),`
`,c.jsxs(n.p,{children:[`Создаёт информативный объект `,c.jsx(n.code,{children:`Error`}),` и регистрирует событие `,c.jsx(n.code,{children:`exit`}),` в `,c.jsx(n.code,{children:`ErrorCenter`}),` при завершении процесса с ненулевым кодом (предпочитая очищенный `,c.jsx(n.code,{children:`stderr`}),`, затем `,c.jsx(n.code,{children:`stdout`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitCode?: number | null`}),` — код завершения процесса (`,c.jsx(n.code,{children:`'unknown'`}),` при `,c.jsx(n.code,{children:`null`}),` или `,c.jsx(n.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stderrText?: string`}),` — собранный вывод stderr (по умолчанию `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stdoutText?: string`}),` — собранный вывод stdout (по умолчанию `,c.jsx(n.code,{children:`''`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Error`}),` — экземпляр ошибки.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const error = processManager.createExitError(1, 'Authentication failed', '')
`})}),`
`,c.jsx(n.h3,{id:`ensurespawn`,children:c.jsx(n.code,{children:`ensureSpawn`})}),`
`,c.jsxs(n.p,{children:[`Лениво импортирует, проверяет и кэширует `,c.jsx(n.code,{children:`spawn`}),` из `,c.jsx(n.code,{children:`node:child_process`}),`, объединяя параллельные вызовы и сбрасывая промис после завершения для возможности повторной попытки.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<typeof nodeSpawn>`}),` — кэшированная функция `,c.jsx(n.code,{children:`spawn`}),` из Node.js.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await processManager.ensureSpawn()
`})}),`
`,c.jsx(n.h3,{id:`reportprocesserror`,children:c.jsx(n.code,{children:`reportProcessError`})}),`
`,c.jsxs(n.p,{children:[`Регистрирует ошибку запуска или выполнения дочернего процесса в `,c.jsx(n.code,{children:`ErrorCenter`}),` с кодом `,c.jsx(n.code,{children:`processError`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error: unknown`}),` — экземпляр ошибки дочернего процесса или произвольное значение ошибки.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`childProcess.on('error', (error) => {
  processManager.reportProcessError(error)
})
`})}),`
`,c.jsx(n.h3,{id:`spawn`,children:c.jsx(n.code,{children:`spawn`})}),`
`,c.jsxs(n.p,{children:[`Запускает дочерний процесс CLI с аргументами из `,c.jsx(n.code,{children:`config.toArgs(...)`}),` и подключает взаимоисключающие обработчики `,c.jsx(n.code,{children:`abortSignal`}),` и `,c.jsx(n.code,{children:`timeoutMs`}),`. Требует предварительного вызова `,c.jsx(n.code,{children:`ensureSpawn()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputFormat: AiCliOutputFormat`}),` — формат вывода CLI (`,c.jsx(n.code,{children:`'json'`}),` или `,c.jsx(n.code,{children:`'stream-json'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId: string`}),` — итоговый идентификатор модели.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`promptText: string`}),` — сериализованный текст prompt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — опциональный сигнал отмены.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onCancel?: (error: unknown) => void`}),` — опциональный колбэк отмены или таймаута.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AiCliSpawnedProcess`}),` — объект с полями `,c.jsx(n.code,{children:`childProcess`}),` и `,c.jsx(n.code,{children:`cleanup()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCliConfig, AiCliProcess } from '@dxtmisha/ai'

const config = new AiCliConfig(descriptor, { customCli: { timeoutMs: 30000 } })
const processManager = new AiCliProcess(config)
await processManager.ensureSpawn()

const { childProcess, cleanup } = processManager.spawn('json', 'model-1', 'Ping', undefined, (error) => {
  processManager.reportProcessError(error)
})
childProcess.on('close', () => cleanup())
`})}),`
`,c.jsx(n.h3,{id:`terminate`,children:c.jsx(n.code,{children:`terminate`})}),`
`,c.jsxs(n.p,{children:[`Корректно завершает работающий дочерний процесс сигналом `,c.jsx(n.code,{children:`SIGTERM`}),`, если он ещё не был остановлен и не завершился ранее.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`childProcess: ChildProcess`}),` — запущенный дочерний процесс.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`processManager.terminate(childProcess)
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aiclioutputformat`,children:`AiCliOutputFormat`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'json' | 'stream-json'`}),` — формат вывода, поддерживаемый CLI-провайдерами.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiclispawnedprocess`,children:`AiCliSpawnedProcess`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`childProcess: ChildProcess`}),` — экземпляр дочернего процесса Node.js.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cleanup: () => void`}),` — функция очистки, удаляющая обработчики отмены и сбрасывающая таймеры таймаута.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};