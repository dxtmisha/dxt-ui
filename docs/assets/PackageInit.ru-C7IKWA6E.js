import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/PackageInit - Инициализатор пакета`}),`
`,c.jsx(n.h1,{id:`класс-packageinit`,children:`Класс PackageInit`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PackageInit`}),` отвечает за базовую настройку структуры новых пакетов внутри дизайн-системы. Он управляет сканированием директорий и делегирует инициализацию отдельных файлов классу `,c.jsx(n.code,{children:`PackageInitItem`}),`, обеспечивая согласованную настройку окружения на основе предоставленных шаблонов и типов.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое развертывание структуры`}),` — автоматически создает необходимую иерархию папок для новых пакетов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инициализация на основе шаблонов`}),` — поддерживает различные типы пакетов и наборы шаблонов для гибкой настройки окружения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Рекурсивная работа с директориями`}),` — идентифицирует и обрабатывает пустые или новые директории в корне пакета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление жизненным циклом`}),` — предоставляет единую точку входа для запуска всей последовательности инициализации.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`PackageInit(type, templates, dir)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — идентификатор типа пакета (например, `,c.jsx(n.code,{children:`'functional'`}),`, `,c.jsx(n.code,{children:`'ui'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`templates?: string`}),` — необязательный список шаблонов (через запятую) для применения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — базовая директория, где расположены пакеты (по умолчанию `,c.jsx(n.code,{children:`UI_DIR_PACKAGES`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PackageInit } from '@dxtmisha/scripts'

// Инициализация для 'functional' пакета с набором шаблонов
const initializer = new PackageInit('functional', 'basic,test')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — запускает процесс инициализации для всех идентифицированных директорий по целевому пути.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`подробный-процесс-инициализации`,children:`Подробный процесс инициализации`}),`
`,c.jsxs(n.p,{children:[`Метод `,c.jsx(n.code,{children:`make()`}),` следует определенной последовательности для обеспечения чистой настройки пакета:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сканирование`}),`: сканирует целевую директорию `,c.jsx(n.code,{children:`dir`}),` для поиска подпапок, требующих инициализации (обычно пустых).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Делегирование`}),`: для каждой найденной директории создает экземпляр `,c.jsx(n.code,{children:`PackageInitItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Выполнение`}),`: запускает метод `,c.jsx(n.code,{children:`make()`}),` у каждого `,c.jsx(n.code,{children:`PackageInitItem`}),`, который отвечает за фактическое создание файлов и применение шаблонов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`поиск-целевых-директорий`,children:`Поиск целевых директорий`}),`
`,c.jsxs(n.p,{children:[`Класс использует внутренний метод `,c.jsx(n.code,{children:`getDirs()`}),` для поиска директорий, которые являются "пустыми" (не содержат подпапок), и которые затем обрабатываются как корни новых компонентов пакета.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected getDirs(): string[] {
  return PropertiesFile.readDir(this.dir)
    .filter(
      path => PropertiesFile.readDir([this.dir, path]).length === 0
    )
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};