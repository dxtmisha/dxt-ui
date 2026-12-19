import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-package - Инициализация структуры пакетов`}),`
`,c.jsx(n.h1,{id:`dxt-package`,children:`dxt-package`}),`
`,c.jsxs(n.p,{children:[`Команда `,c.jsx(n.code,{children:`dxt-package`}),` автоматизирует инициализацию структуры нового пакета и среды разработки на основе предопределенных шаблонов. Под капотом она использует классы `,c.jsx(n.code,{children:`PackageInit`}),` и `,c.jsx(n.code,{children:`PackageInitItem`}),` для обработки пустых директорий пакетов и их соответствующего заполнения.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое сканирование директорий`}),`: Автоматически сканирует настроенную базовую директорию (по умолчанию `,c.jsx(n.code,{children:`packages/`}),`) и выявляет пустые папки пакетов, требующие инициализации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация на основе шаблонов`}),`: Поддерживает применение конкретных шаблонов для настройки процесса генерации, адаптируя создаваемую структуру в зависимости от указанного `,c.jsx(n.code,{children:`type`}),` пакета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкая настройка`}),`: Позволяет переопределять тип пакета по умолчанию, шаблоны и целевую базовую директорию через опции командной строки.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsx(n.p,{children:`Процесс инициализации пакета упрощает создание новых пакетов:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Скрипт считывает переданные опции для определения типа пакета `,c.jsx(n.code,{children:`type`}),` (по умолчанию `,c.jsx(n.code,{children:`library`}),`), шаблонов `,c.jsx(n.code,{children:`templates`}),` и целевой директории `,c.jsx(n.code,{children:`dir`}),`.`]}),`
`,c.jsx(n.li,{children:`Он сканирует целевую директорию, чтобы найти любые пустые папки (директории без дочерних элементов).`}),`
`,c.jsxs(n.li,{children:[`Для каждой найденной пустой директории инициализируется экземпляр `,c.jsx(n.code,{children:`PackageInitItem`}),`, в который передаются путь пакета, тип и шаблоны.`]}),`
`,c.jsx(n.li,{children:`Затем система обрабатывает эти конфигурации для генерации необходимых файлов и структуры среды для пакета, подготавливая его к разработке.`}),`
`]}),`
`,c.jsx(n.h2,{id:`настройка-и-запуск`,children:`Настройка и запуск`}),`
`,c.jsxs(n.p,{children:[`Чтобы инициализировать недавно созданные пустые папки пакетов со стандартным типом `,c.jsx(n.code,{children:`library`}),`, выполните:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package
`})}),`
`,c.jsxs(n.p,{children:[`Чтобы указать пользовательский тип пакета (например, `,c.jsx(n.code,{children:`vue`}),`), выполните:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package --type vue
`})}),`
`,c.jsx(n.p,{children:`Чтобы применить конкретные шаблоны, объедините их с типом:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package --type vue --templates "template1,template2"
`})}),`
`,c.jsx(n.p,{children:`Вы также можете указать пользовательскую базовую директорию:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package --type vue --templates "template1" --dir packages/custom-dir
`})}),`
`,c.jsxs(n.p,{children:[`Выполните `,c.jsx(n.code,{children:`npx dxt-package --help`}),`, чтобы вывести полный список доступных опций.`]}),`
`,c.jsx(n.h2,{id:`генерируемая-структура`,children:`Генерируемая структура`}),`
`,c.jsx(n.p,{children:`Когда команда обрабатывает пустую директорию, она создает базовые файлы, необходимые для заданного типа пакета и шаблонов. Обычно это включает структурные файлы, базовые конфигурации и точки входа, превращая пустую папку в полнофункциональную среду пакета внутри рабочего пространства.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};