import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesScss - Генерация SCSS`}),`
`,c.jsx(t.h1,{id:`класс-propertiesscss`,children:`Класс PropertiesScss`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesScss`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesScss`}),` отвечает за преобразование токенов и свойств дизайн-системы в структурированный SCSS-код. Полученный код используется для интеграции переменных дизайна в стили библиотеки, обеспечивая синхронизацию между JSON-определениями и Sass-переменными.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая кодогенерация`}),` — создание полной SCSS-структуры для подключения в стили.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с миксинами`}),` — генерирует вызовы специальных миксинов (`,c.jsx(t.code,{children:`setDesignsDesigns`}),`, `,c.jsx(t.code,{children:`setDesignsRoot`}),` и др.) для автоматической настройки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка медиа-запросов`}),` — преобразует размеры устройств в SCSS-карту.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обработка палитры`}),` — генерирует списки используемых цветов и уровней насыщенности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Умное форматирование`}),` — корректно обрабатывает типы значений (цвета, размеры, ссылки) для соответствия синтаксису SCSS.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации генератора SCSS передайте экземпляр `,c.jsx(t.code,{children:`PropertiesItems`}),` в конструктор.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: PropertiesItems`}),` — объект управления всеми элементами свойств.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const manager = new PropertiesItems(tokenData)
const generator = new PropertiesScss(manager)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Возвращает полную отформатированную строку SCSS, готовую к записи в файл. Эта строка включает в себя импорт основных переменных стилей и последовательные вызовы миксинов для регистрации дизайнов, корневых свойств, медиа-запросов, классов и палитры.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — полный текст SCSS файла.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const scssContent = generator.get();
// Результат: "@use \\"@dxtmisha/styles\\" as variables; \\n @include variables.setDesignsDesigns(...)"
`})}),`
`,c.jsx(t.h3,{id:`getproperties`,children:c.jsx(t.code,{children:`getProperties`})}),`
`,c.jsx(t.p,{children:`Генерирует специализированную структуру карты SCSS для всех свойств, определенных в системе. Этот метод фокусируется на общих токенах (переменных), которые должны быть доступны в глобальной области видимости CSS/SCSS.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — фрагмент SCSS с вызовом миксина `,c.jsx(t.code,{children:`setDesignsProperties`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const propertyMap = generator.getProperties();
`})}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`процесс-генерации-scss`,children:`Процесс генерации SCSS`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesScss`}),` выполняет многоэтапную трансформацию данных:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сбор дизайнов`}),`: Идентифицирует все активные дизайны и формирует список для миксина `,c.jsx(t.code,{children:`setDesignsDesigns`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Анализ категорий`}),`: Распределяет свойства по категориям (root, class, theme) для генерации соответствующих блоков.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Разрешение палитры`}),`: Использует `,c.jsx(t.code,{children:`PropertiesPalette`}),` для получения списка реально используемых цветов и шагов насыщенности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синтаксический анализ значений`}),`: Метод `,c.jsx(t.code,{children:`getValueItem`}),` проверяет каждое значение на соответствие типам SCSS (строки оборачиваются в кавычки, HEX-коды и размеры с единицами измерения остаются без кавычек).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сборка структуры`}),`: Формирует вложенные карты (maps) SCSS, соблюдая правильные отступы и разделители для обеспечения валидности Sass-кода.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`полный-цикл-генерации`,children:`Полный цикл генерации`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const items = new PropertiesItems(data)
const scss = new PropertiesScss(items)

// Получаем готовый код для записи в variables.scss
const fileData = scss.get()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};