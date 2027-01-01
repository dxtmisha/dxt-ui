import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-package - Инициализация структуры пакетов`}),`
`,c.jsx(t.h1,{id:`dxt-package`,children:`dxt-package`}),`
`,c.jsxs(t.p,{children:[`Команда `,c.jsx(t.code,{children:`dxt-package`}),` автоматизирует инициализацию структуры нового пакета и среды разработки на основе предопределенных шаблонов. Под капотом она использует классы `,c.jsx(t.code,{children:`PackageInit`}),` и `,c.jsx(t.code,{children:`PackageInitItem`}),` для обработки пустых директорий пакетов и их соответствующего заполнения.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое сканирование директорий`}),`: Автоматически сканирует настроенную базовую директорию (по умолчанию `,c.jsx(t.code,{children:`packages/`}),`) и выявляет пустые папки пакетов, требующие инициализации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация на основе шаблонов`}),`: Поддерживает применение конкретных шаблонов для настройки процесса генерации, адаптируя создаваемую структуру в зависимости от указанного `,c.jsx(t.code,{children:`type`}),` пакета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкая настройка`}),`: Позволяет переопределять тип пакета по умолчанию, шаблоны и целевую базовую директорию через опции командной строки.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsx(t.p,{children:`Процесс инициализации пакета упрощает создание новых пакетов:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Скрипт считывает переданные опции для определения типа пакета `,c.jsx(t.code,{children:`type`}),` (по умолчанию `,c.jsx(t.code,{children:`library`}),`), шаблонов `,c.jsx(t.code,{children:`templates`}),` и целевой директории `,c.jsx(t.code,{children:`dir`}),`.`]}),`
`,c.jsx(t.li,{children:`Он сканирует целевую директорию, чтобы найти любые пустые папки (директории без дочерних элементов).`}),`
`,c.jsxs(t.li,{children:[`Для каждой найденной пустой директории инициализируется экземпляр `,c.jsx(t.code,{children:`PackageInitItem`}),`, в который передаются путь пакета, тип и шаблоны.`]}),`
`,c.jsx(t.li,{children:`Затем система обрабатывает эти конфигурации для генерации необходимых файлов и структуры среды для пакета, подготавливая его к разработке.`}),`
`]}),`
`,c.jsx(t.h2,{id:`настройка-и-запуск`,children:`Настройка и запуск`}),`
`,c.jsxs(t.p,{children:[`Чтобы инициализировать недавно созданные пустые папки пакетов со стандартным типом `,c.jsx(t.code,{children:`library`}),`, выполните:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-package
`})}),`
`,c.jsxs(t.p,{children:[`Чтобы указать пользовательский тип пакета (например, `,c.jsx(t.code,{children:`vue`}),`), выполните:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-package --type vue
`})}),`
`,c.jsx(t.p,{children:`Чтобы применить конкретные шаблоны, объедините их с типом:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-package --type vue --templates "template1,template2"
`})}),`
`,c.jsx(t.p,{children:`Вы также можете указать пользовательскую базовую директорию:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-package --type vue --templates "template1" --dir packages/custom-dir
`})}),`
`,c.jsxs(t.p,{children:[`Выполните `,c.jsx(t.code,{children:`npx dxt-package --help`}),`, чтобы вывести полный список доступных опций.`]}),`
`,c.jsx(t.h2,{id:`генерируемая-структура`,children:`Генерируемая структура`}),`
`,c.jsx(t.p,{children:`Когда команда обрабатывает пустую директорию, она создает базовые файлы, необходимые для заданного типа пакета и шаблонов. Обычно это включает структурные файлы, базовые конфигурации и точки входа, превращая пустую папку в полнофункциональную среду пакета внутри рабочего пространства.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};