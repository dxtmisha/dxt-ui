import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PackageInit - Инициализатор пакета`}),`
`,c.jsx(t.h1,{id:`класс-packageinit`,children:`Класс PackageInit`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PackageInit`}),` отвечает за базовую настройку структуры новых пакетов внутри дизайн-системы. Он управляет сканированием директорий и делегирует инициализацию отдельных файлов классу `,c.jsx(t.code,{children:`PackageInitItem`}),`, обеспечивая согласованную настройку окружения на основе предоставленных шаблонов и типов.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое развертывание структуры`}),` — автоматически создает необходимую иерархию папок для новых пакетов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инициализация на основе шаблонов`}),` — поддерживает различные типы пакетов и наборы шаблонов для гибкой настройки окружения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Рекурсивная работа с директориями`}),` — идентифицирует и обрабатывает пустые или новые директории в корне пакета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление жизненным циклом`}),` — предоставляет единую точку входа для запуска всей последовательности инициализации.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`PackageInit(type, templates, dir)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — идентификатор типа пакета (например, `,c.jsx(t.code,{children:`'functional'`}),`, `,c.jsx(t.code,{children:`'ui'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`templates?: string`}),` — необязательный список шаблонов (через запятую) для применения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — базовая директория, где расположены пакеты (по умолчанию `,c.jsx(t.code,{children:`UI_DIR_PACKAGES`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PackageInit } from '@dxtmisha/scripts'

// Инициализация для 'functional' пакета с набором шаблонов
const initializer = new PackageInit('functional', 'basic,test')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — запускает процесс инициализации для всех идентифицированных директорий по целевому пути.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`подробный-процесс-инициализации`,children:`Подробный процесс инициализации`}),`
`,c.jsxs(t.p,{children:[`Метод `,c.jsx(t.code,{children:`make()`}),` следует определенной последовательности для обеспечения чистой настройки пакета:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сканирование`}),`: сканирует целевую директорию `,c.jsx(t.code,{children:`dir`}),` для поиска подпапок, требующих инициализации (обычно пустых).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Делегирование`}),`: для каждой найденной директории создает экземпляр `,c.jsx(t.code,{children:`PackageInitItem`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Выполнение`}),`: запускает метод `,c.jsx(t.code,{children:`make()`}),` у каждого `,c.jsx(t.code,{children:`PackageInitItem`}),`, который отвечает за фактическое создание файлов и применение шаблонов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`поиск-целевых-директорий`,children:`Поиск целевых директорий`}),`
`,c.jsxs(t.p,{children:[`Класс использует внутренний метод `,c.jsx(t.code,{children:`getDirs()`}),` для поиска директорий, которые являются "пустыми" (не содержат подпапок), и которые затем обрабатываются как корни новых компонентов пакета.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected getDirs(): string[] {
  return PropertiesFile.readDir(this.dir)
    .filter(
      path => PropertiesFile.readDir([this.dir, path]).length === 0
    )
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};