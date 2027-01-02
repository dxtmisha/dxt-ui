import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesSettings - Настройки компонентов`}),`
`,c.jsx(t.h1,{id:`класс-propertiessettings`,children:`Класс PropertiesSettings`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesSettings`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesSettings`}),` отвечает за автоматический поиск и загрузку конфигурационных файлов компонентов (настроек) во всех активных дизайнах. Он сканирует специальные директории `,c.jsx(t.code,{children:`settings`}),` и объединяет найденные токены в единый реестр, который затем используется для генерации стилей и типизации.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое сканирование`}),` — самостоятельно находит все папки компонентов в путях `,c.jsx(t.code,{children:`components`}),` и `,c.jsx(t.code,{children:`constructor`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Мульти-дизайнерская поддержка`}),` — загружает настройки для каждого дизайна отдельно и объединяет их с учетом контекста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с конструктором`}),` — содержит специальную логику для сбора свойств конструктора компонентов (`,c.jsx(t.code,{children:`dxt.constructor`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандартизация`}),` — автоматически преобразует сырые данные из файлов настроек в стандартизированный формат свойств через `,c.jsx(t.code,{children:`PropertiesStandard`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации передайте экземпляр `,c.jsx(t.code,{children:`PropertiesPath`}),` в конструктор.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: PropertiesPath`}),` — объект для работы с путями дизайн-системы.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const pathHandler = new PropertiesPath()
const settings = new PropertiesSettings(pathHandler)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Возвращает объединенный список всех свойств настроек, найденных в системе. Сюда входят как индивидуальные настройки компонентов каждого дизайна, так и общие свойства конструктора компонентов.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`PropertyList`}),` — объект, содержащий все загруженные и стандартизированные настройки.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const allSettings = settings.get();
// Результат: { basic: { button: { ... } }, 'dxt.constructor': { ... } }
`})}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`процесс-сбора-настроек`,children:`Процесс сбора настроек`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesSettings`}),` выполняет поиск данных в несколько этапов:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Определение путей`}),`: Класс получает актуальные пути к директориям `,c.jsx(t.code,{children:`settings`}),` для каждого дизайна через менеджер путей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сканирование директорий`}),`: Для каждого найденного пути сканируются все поддиректории (имена компонентов).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Чтение файлов`}),`: Внутри каждой папки компонента ищется файл с токенами (настройками), который считывается через `,c.jsx(t.code,{children:`PropertiesFile`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация`}),`: Полученные данные проходят через `,c.jsx(t.code,{children:`PropertiesStandard`}),` для приведения их к единому формату (`,c.jsx(t.code,{children:`PropertyItem`}),`), включая преобразование имен в kebab-case.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация конструктора`}),`: Параллельно вызывается `,c.jsx(t.code,{children:`getConstructorProperties()`}),`, которая на основе списка найденных папок формирует мета-данные для конструктора компонентов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`сбор-всех-настроек-системы`,children:`Сбор всех настроек системы`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const settingsManager = new PropertiesSettings(new PropertiesPath())
const config = settingsManager.get()

// Теперь config содержит все переменные компонентов для всех тем
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};