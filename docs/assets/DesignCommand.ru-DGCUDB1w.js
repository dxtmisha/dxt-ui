import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignCommand - Базовый класс команд дизайна`}),`
`,c.jsx(t.h1,{id:`класс-designcommand`,children:`Класс DesignCommand`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`DesignCommand`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignCommand`}),` является базовым абстрактным классом, предназначенным для стандартизации генерации файлов и компонентов внутри дизайн-системы. Он предоставляет общую основу для чтения шаблонов, выполнения замен и записи результирующего кода в структуру проекта.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандартизированное выполнение`}),` — обеспечивает единую точку входа `,c.jsx(t.code,{children:`make()`}),` для всех задач генерации, связанных с дизайном.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление шаблонами`}),` — включает встроенные методы для чтения образцов и применения трансформаций с использованием специализированных объектов замены.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Соглашения об именовании`}),` — автоматически обрабатывает различные форматы имен (CamelCase, kebab-case и т.д.) как для компонентов, так и для проектов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Структурная целостность`}),` — использует `,c.jsx(t.code,{children:`DesignStructure`}),` для обеспечения соответствия сгенерированных файлов установленной иерархии дизайн-системы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с пакетами`}),` — предоставляет утилиты для обновления `,c.jsx(t.code,{children:`package.json`}),` новыми конфигурационными данными.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Являясь абстрактным классом, `,c.jsx(t.code,{children:`DesignCommand`}),` не инициализируется напрямую, а наследуется конкретными реализациями команд.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры (для наследников):`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`command: string`}),` — идентификатор компонента или действия.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: Record<string, string>`}),` — дополнительные параметры конфигурации.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Пример конструктора наследника
class MyDesignCommand extends DesignCommand {
  constructor(command: string, options: Record<string, string>) {
    super(command, options)
  }
}
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — запускает выполнение команды и основную логику инициализации.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`защищенный-api-для-наследников`,children:`Защищенный API (для наследников)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFile(name): boolean`}),` — проверяет наличие файла в целевой директории.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read(name): string`}),` — читает содержимое файла из целевой директории.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readSample(name): string`}),` — читает файл шаблона из директории образцов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readDefinable(name, callback?): DesignReplace`}),` — читает файл, если он существует, в противном случае использует его шаблон.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`write(name, value): void`}),` — записывает или перезаписывает файл с указанным содержимым.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatePackage(path, value): this`}),` — обновляет конкретный ключ в `,c.jsx(t.code,{children:`package.json`}),` проекта.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`рабочий-процесс-выполнения-команды`,children:`Рабочий процесс выполнения команды`}),`
`,c.jsxs(t.p,{children:[`Метод `,c.jsx(t.code,{children:`make()`}),` следует строгому паттерну выполнения:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Валидация`}),`: проверяет, предоставлен ли идентификатор команды.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инициализация`}),`: вызывает абстрактный метод `,c.jsx(t.code,{children:`initMain()`}),` (реализуется дочерними классами) для выполнения специфических файловых операций.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Логирование`}),`: обеспечивает вывод в консоль информации о начале и завершении команды.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`разрешение-имен`,children:`Разрешение имен`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`DesignCommand`}),` предоставляет несколько помощников для согласованного именования:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName()`}),`: возвращает имя команды в CamelCase.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCode()`}),`: возвращает имя команды в kebab-case.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFullName()`}),`: комбинирует префикс дизайна с именем команды.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getProjectName()`}),`: возвращает стандартизированный идентификатор проекта.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};