import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/DesignWikiStorm - Генератор метаданных для IDE`}),`
`,c.jsx(n.h1,{id:`класс-designwikistorm`,children:`Класс DesignWikiStorm`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignWikiStorm`}),` — это специализированная утилита, предназначенная для сокращения разрыва между кодом дизайн-системы и инструментами продуктивности разработчиков. Он автоматизирует генерацию `,c.jsx(n.code,{children:`web-types.json`}),` — стандартизированного формата метаданных, используемого IDE от JetBrains (WebStorm, IntelliJ IDEA) для обеспечения продвинутого IntelliSense, автодополнения и подсказок по документации для компонентов Vue.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Соответствие стандарту Web-Types`}),` — генерирует метаданные, строго соответствующие официальной JSON-схеме Web-Types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Оптимизация IntelliSense`}),` — преобразует свойства компонентов, события и слоты в определения, удобные для IDE.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое обнаружение директорий`}),` — рекурсивно сканирует библиотеку для идентификации всех компонентов и их соответствующих метаданных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамическое управление версиями`}),` — автоматически синхронизирует версию сгенерированных метаданных с текущей версией в `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с фреймворком`}),` — специально настроен для Vue.js, что гарантирует правильное распознавание тегов и атрибутов компонентов в `,c.jsx(n.code,{children:`.vue`}),` файлах.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Инициализируйте генератор, указав целевую директорию, в которой должен быть сохранен файл `,c.jsx(n.code,{children:`web-types.json`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — путь к выходной директории (по умолчанию `,c.jsx(n.code,{children:`'dist'`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignWikiStorm } from '@dxtmisha/scripts'

const generator = new DesignWikiStorm('dist')
await generator.make()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): Promise<void>`}),` — запускает основной процесс генерации.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`рабочий-процесс-генерации-web-types`,children:`Рабочий процесс генерации Web-Types`}),`
`,c.jsxs(n.p,{children:[`При вызове `,c.jsx(n.code,{children:`make()`}),` класс координирует многоэтапный синтез данных:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Получение контекста`}),`: загружает `,c.jsx(n.code,{children:`package.json`}),` для получения имени библиотеки и текущей версии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инициализация схемы`}),`: создает объект на основе схемы Web-Types, устанавливая фреймворк Vue и определяя разметку документации как Markdown.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Итерация компонентов`}),`: обходит каждый компонент, зарегистрированный в `,c.jsx(n.code,{children:`LibraryItems`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Анализ элементов`}),`: для каждого компонента создает экземпляр `,c.jsx(n.code,{children:`DesignWikiStormItem`}),`, который выполняет глубокий анализ исходных файлов компонента для извлечения:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tags`}),`: имена компонентов (например, `,c.jsx(n.code,{children:`d1-button`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Attributes`}),`: имена свойств, типы и значения по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Events`}),`: имена генерируемых событий и их полезная нагрузка.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Slots`}),`: доступные точки настройки и их переменные области видимости.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение`}),`: финальный консолидированный объект метаданных записывается в `,c.jsx(n.code,{children:`web-types.json`}),` в указанной директории.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`влияние-на-опыт-разработчика`,children:`Влияние на опыт разработчика`}),`
`,c.jsxs(n.p,{children:[`Благодаря генерации `,c.jsx(n.code,{children:`web-types.json`}),`, дизайн-система гарантирует, что разработчики, использующие инструменты JetBrains, получают тот же уровень поддержки, что и при работе с нативными HTML-элементами. Типы свойств проверяются в реальном времени внутри IDE, а комментарии к документации отображаются прямо в редакторе кода, что значительно снижает необходимость обращения к внешним страницам вики.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};