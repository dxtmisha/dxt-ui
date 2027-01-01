import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesScss - Генерация SCSS`}),`
`,c.jsx(n.h1,{id:`класс-propertiesscss`,children:`Класс PropertiesScss`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesScss`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesScss`}),` отвечает за преобразование токенов и свойств дизайн-системы в структурированный SCSS-код. Полученный код используется для интеграции переменных дизайна в стили библиотеки, обеспечивая синхронизацию между JSON-определениями и Sass-переменными.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая кодогенерация`}),` — создание полной SCSS-структуры для подключения в стили.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с миксинами`}),` — генерирует вызовы специальных миксинов (`,c.jsx(n.code,{children:`setDesignsDesigns`}),`, `,c.jsx(n.code,{children:`setDesignsRoot`}),` и др.) для автоматической настройки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка медиа-запросов`}),` — преобразует размеры устройств в SCSS-карту.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обработка палитры`}),` — генерирует списки используемых цветов и уровней насыщенности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Умное форматирование`}),` — корректно обрабатывает типы значений (цвета, размеры, ссылки) для соответствия синтаксису SCSS.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации генератора SCSS передайте экземпляр `,c.jsx(n.code,{children:`PropertiesItems`}),` в конструктор.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: PropertiesItems`}),` — объект управления всеми элементами свойств.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const manager = new PropertiesItems(tokenData)
const generator = new PropertiesScss(manager)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Возвращает полную отформатированную строку SCSS, готовую к записи в файл. Эта строка включает в себя импорт основных переменных стилей и последовательные вызовы миксинов для регистрации дизайнов, корневых свойств, медиа-запросов, классов и палитры.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — полный текст SCSS файла.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const scssContent = generator.get();
// Результат: "@use \\"@dxtmisha/styles\\" as variables; \\n @include variables.setDesignsDesigns(...)"
`})}),`
`,c.jsx(n.h3,{id:`getproperties`,children:c.jsx(n.code,{children:`getProperties`})}),`
`,c.jsx(n.p,{children:`Генерирует специализированную структуру карты SCSS для всех свойств, определенных в системе. Этот метод фокусируется на общих токенах (переменных), которые должны быть доступны в глобальной области видимости CSS/SCSS.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — фрагмент SCSS с вызовом миксина `,c.jsx(n.code,{children:`setDesignsProperties`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const propertyMap = generator.getProperties();
`})}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`процесс-генерации-scss`,children:`Процесс генерации SCSS`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesScss`}),` выполняет многоэтапную трансформацию данных:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сбор дизайнов`}),`: Идентифицирует все активные дизайны и формирует список для миксина `,c.jsx(n.code,{children:`setDesignsDesigns`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Анализ категорий`}),`: Распределяет свойства по категориям (root, class, theme) для генерации соответствующих блоков.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Разрешение палитры`}),`: Использует `,c.jsx(n.code,{children:`PropertiesPalette`}),` для получения списка реально используемых цветов и шагов насыщенности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синтаксический анализ значений`}),`: Метод `,c.jsx(n.code,{children:`getValueItem`}),` проверяет каждое значение на соответствие типам SCSS (строки оборачиваются в кавычки, HEX-коды и размеры с единицами измерения остаются без кавычек).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сборка структуры`}),`: Формирует вложенные карты (maps) SCSS, соблюдая правильные отступы и разделители для обеспечения валидности Sass-кода.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`полный-цикл-генерации`,children:`Полный цикл генерации`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const items = new PropertiesItems(data)
const scss = new PropertiesScss(items)

// Получаем готовый код для записи в variables.scss
const fileData = scss.get()
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};