import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesSettings - Настройки компонентов`}),`
`,c.jsx(n.h1,{id:`класс-propertiessettings`,children:`Класс PropertiesSettings`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesSettings`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesSettings`}),` отвечает за автоматический поиск и загрузку конфигурационных файлов компонентов (настроек) во всех активных дизайнах. Он сканирует специальные директории `,c.jsx(n.code,{children:`settings`}),` и объединяет найденные токены в единый реестр, который затем используется для генерации стилей и типизации.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое сканирование`}),` — самостоятельно находит все папки компонентов в путях `,c.jsx(n.code,{children:`components`}),` и `,c.jsx(n.code,{children:`constructor`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Мульти-дизайнерская поддержка`}),` — загружает настройки для каждого дизайна отдельно и объединяет их с учетом контекста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с конструктором`}),` — содержит специальную логику для сбора свойств конструктора компонентов (`,c.jsx(n.code,{children:`dxt.constructor`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандартизация`}),` — автоматически преобразует сырые данные из файлов настроек в стандартизированный формат свойств через `,c.jsx(n.code,{children:`PropertiesStandard`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации передайте экземпляр `,c.jsx(n.code,{children:`PropertiesPath`}),` в конструктор.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesPath`}),` — объект для работы с путями дизайн-системы.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const pathHandler = new PropertiesPath()
const settings = new PropertiesSettings(pathHandler)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Возвращает объединенный список всех свойств настроек, найденных в системе. Сюда входят как индивидуальные настройки компонентов каждого дизайна, так и общие свойства конструктора компонентов.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`PropertyList`}),` — объект, содержащий все загруженные и стандартизированные настройки.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const allSettings = settings.get();
// Результат: { basic: { button: { ... } }, 'dxt.constructor': { ... } }
`})}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`процесс-сбора-настроек`,children:`Процесс сбора настроек`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesSettings`}),` выполняет поиск данных в несколько этапов:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Определение путей`}),`: Класс получает актуальные пути к директориям `,c.jsx(n.code,{children:`settings`}),` для каждого дизайна через менеджер путей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сканирование директорий`}),`: Для каждого найденного пути сканируются все поддиректории (имена компонентов).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Чтение файлов`}),`: Внутри каждой папки компонента ищется файл с токенами (настройками), который считывается через `,c.jsx(n.code,{children:`PropertiesFile`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация`}),`: Полученные данные проходят через `,c.jsx(n.code,{children:`PropertiesStandard`}),` для приведения их к единому формату (`,c.jsx(n.code,{children:`PropertyItem`}),`), включая преобразование имен в kebab-case.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация конструктора`}),`: Параллельно вызывается `,c.jsx(n.code,{children:`getConstructorProperties()`}),`, которая на основе списка найденных папок формирует мета-данные для конструктора компонентов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`сбор-всех-настроек-системы`,children:`Сбор всех настроек системы`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const settingsManager = new PropertiesSettings(new PropertiesPath())
const config = settingsManager.get()

// Теперь config содержит все переменные компонентов для всех тем
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};