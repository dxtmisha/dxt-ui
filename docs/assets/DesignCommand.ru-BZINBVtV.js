import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignCommand - Базовый класс команд дизайна`}),`
`,c.jsx(n.h1,{id:`класс-designcommand`,children:`Класс DesignCommand`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`DesignCommand`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignCommand`}),` является базовым абстрактным классом, предназначенным для стандартизации генерации файлов и компонентов внутри дизайн-системы. Он предоставляет общую основу для чтения шаблонов, выполнения замен и записи результирующего кода в структуру проекта.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандартизированное выполнение`}),` — обеспечивает единую точку входа `,c.jsx(n.code,{children:`make()`}),` для всех задач генерации, связанных с дизайном.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление шаблонами`}),` — включает встроенные методы для чтения образцов и применения трансформаций с использованием специализированных объектов замены.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Соглашения об именовании`}),` — автоматически обрабатывает различные форматы имен (CamelCase, kebab-case и т.д.) как для компонентов, так и для проектов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Структурная целостность`}),` — использует `,c.jsx(n.code,{children:`DesignStructure`}),` для обеспечения соответствия сгенерированных файлов установленной иерархии дизайн-системы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с пакетами`}),` — предоставляет утилиты для обновления `,c.jsx(n.code,{children:`package.json`}),` новыми конфигурационными данными.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Являясь абстрактным классом, `,c.jsx(n.code,{children:`DesignCommand`}),` не инициализируется напрямую, а наследуется конкретными реализациями команд.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры (для наследников):`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`command: string`}),` — идентификатор компонента или действия.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: Record<string, string>`}),` — дополнительные параметры конфигурации.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Пример конструктора наследника
class MyDesignCommand extends DesignCommand {
  constructor(command: string, options: Record<string, string>) {
    super(command, options)
  }
}
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — запускает выполнение команды и основную логику инициализации.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`защищенный-api-для-наследников`,children:`Защищенный API (для наследников)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFile(name): boolean`}),` — проверяет наличие файла в целевой директории.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read(name): string`}),` — читает содержимое файла из целевой директории.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readSample(name): string`}),` — читает файл шаблона из директории образцов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDefinable(name, callback?): DesignReplace`}),` — читает файл, если он существует, в противном случае использует его шаблон.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`write(name, value): void`}),` — записывает или перезаписывает файл с указанным содержимым.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatePackage(path, value): this`}),` — обновляет конкретный ключ в `,c.jsx(n.code,{children:`package.json`}),` проекта.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`рабочий-процесс-выполнения-команды`,children:`Рабочий процесс выполнения команды`}),`
`,c.jsxs(n.p,{children:[`Метод `,c.jsx(n.code,{children:`make()`}),` следует строгому паттерну выполнения:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Валидация`}),`: проверяет, предоставлен ли идентификатор команды.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инициализация`}),`: вызывает абстрактный метод `,c.jsx(n.code,{children:`initMain()`}),` (реализуется дочерними классами) для выполнения специфических файловых операций.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Логирование`}),`: обеспечивает вывод в консоль информации о начале и завершении команды.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`разрешение-имен`,children:`Разрешение имен`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`DesignCommand`}),` предоставляет несколько помощников для согласованного именования:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName()`}),`: возвращает имя команды в CamelCase.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode()`}),`: возвращает имя команды в kebab-case.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFullName()`}),`: комбинирует префикс дизайна с именем команды.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProjectName()`}),`: возвращает стандартизированный идентификатор проекта.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};