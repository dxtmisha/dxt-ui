import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignWikiStorm - Генератор метаданных для IDE`}),`
`,c.jsx(t.h1,{id:`класс-designwikistorm`,children:`Класс DesignWikiStorm`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignWikiStorm`}),` — это специализированная утилита, предназначенная для сокращения разрыва между кодом дизайн-системы и инструментами продуктивности разработчиков. Он автоматизирует генерацию `,c.jsx(t.code,{children:`web-types.json`}),` — стандартизированного формата метаданных, используемого IDE от JetBrains (WebStorm, IntelliJ IDEA) для обеспечения продвинутого IntelliSense, автодополнения и подсказок по документации для компонентов Vue.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Соответствие стандарту Web-Types`}),` — генерирует метаданные, строго соответствующие официальной JSON-схеме Web-Types.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Оптимизация IntelliSense`}),` — преобразует свойства компонентов, события и слоты в определения, удобные для IDE.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое обнаружение директорий`}),` — рекурсивно сканирует библиотеку для идентификации всех компонентов и их соответствующих метаданных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамическое управление версиями`}),` — автоматически синхронизирует версию сгенерированных метаданных с текущей версией в `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с фреймворком`}),` — специально настроен для Vue.js, что гарантирует правильное распознавание тегов и атрибутов компонентов в `,c.jsx(t.code,{children:`.vue`}),` файлах.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Инициализируйте генератор, указав целевую директорию, в которой должен быть сохранен файл `,c.jsx(t.code,{children:`web-types.json`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — путь к выходной директории (по умолчанию `,c.jsx(t.code,{children:`'dist'`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignWikiStorm } from '@dxtmisha/scripts/ui'

const generator = new DesignWikiStorm('dist')
await generator.make()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): Promise<void>`}),` — запускает основной процесс генерации.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`рабочий-процесс-генерации-web-types`,children:`Рабочий процесс генерации Web-Types`}),`
`,c.jsxs(t.p,{children:[`При вызове `,c.jsx(t.code,{children:`make()`}),` класс координирует многоэтапный синтез данных:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Получение контекста`}),`: загружает `,c.jsx(t.code,{children:`package.json`}),` для получения имени библиотеки и текущей версии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инициализация схемы`}),`: создает объект на основе схемы Web-Types, устанавливая фреймворк Vue и определяя разметку документации как Markdown.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Итерация компонентов`}),`: обходит каждый компонент, зарегистрированный в `,c.jsx(t.code,{children:`LibraryItems`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Анализ элементов`}),`: для каждого компонента создает экземпляр `,c.jsx(t.code,{children:`DesignWikiStormItem`}),`, который выполняет глубокий анализ исходных файлов компонента для извлечения:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tags`}),`: имена компонентов (например, `,c.jsx(t.code,{children:`d1-button`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Attributes`}),`: имена свойств, типы и значения по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Events`}),`: имена генерируемых событий и их полезная нагрузка.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Slots`}),`: доступные точки настройки и их переменные области видимости.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение`}),`: финальный консолидированный объект метаданных записывается в `,c.jsx(t.code,{children:`web-types.json`}),` в указанной директории.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`влияние-на-опыт-разработчика`,children:`Влияние на опыт разработчика`}),`
`,c.jsxs(t.p,{children:[`Благодаря генерации `,c.jsx(t.code,{children:`web-types.json`}),`, дизайн-система гарантирует, что разработчики, использующие инструменты JetBrains, получают тот же уровень поддержки, что и при работе с нативными HTML-элементами. Типы свойств проверяются в реальном времени внутри IDE, а комментарии к документации отображаются прямо в редакторе кода, что значительно снижает необходимость обращения к внешним страницам вики.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};