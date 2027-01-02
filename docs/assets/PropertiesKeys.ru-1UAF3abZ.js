import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesKeys - Семантический трансформер ключей`}),`
`,c.jsx(t.h1,{id:`класс-propertieskeys`,children:`Класс PropertiesKeys`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesKeys`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesKeys`}),` — это специализированная статическая утилита, предназначенная для парсинга и трансформации семантического значения ключей токенов дизайна. Он выступает в роли «грамматического движка» для имен свойств, различая ключи функциональных данных и ключи архитектурных метаданных. Предоставляя механизмы нормализации, типизированного добавления префиксов и обнаружения специальных символов, он гарантирует, что ключи токенов остаются последовательными и предсказуемыми независимо от их исходного формата (JSON, SCSS или внутреннее состояние).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Идентификация метаданных`}),` — обнаруживает защищенные системные ключи, такие как `,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`type`}),`, и внутренние свойства, начинающиеся с подчеркивания.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация префиксов`}),` — автоматически удаляет архитектурные символы (такие как `,c.jsx(t.code,{children:`=`}),` или `,c.jsx(t.code,{children:`|`}),`) для извлечения чистого семантического имени.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Оркестрация регистра`}),` — интегрируется с `,c.jsx(t.code,{children:`toCamelCase`}),` для поддержания единых соглашений об именовании во всем дереве токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Типизированное переименование (Re-keying)`}),` — динамически преобразует ключи на основе их категории (например, добавляя `,c.jsx(t.code,{children:`media-`}),` к токенам медиа или `,c.jsx(t.code,{children:`container-`}),` к контейнерным запросам).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Совместимость с SCSS`}),` — обрабатывает специальное форматирование для ключей, совместимых с SCSS, включая ведущие амперсанды.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Являясь статическим сервисным классом, `,c.jsx(t.code,{children:`PropertiesKeys`}),` не требует создания экземпляра и готов к использованию сразу после импорта.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Проверка, является ли ключ полем метаданных
const isReserved = PropertiesKeys.isSpecialKey('type')

// Получение чистого семантического имени
const cleanName = PropertiesKeys.getName('=primary-color')
// Возвращает: "primaryColor"
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSeparator(name): boolean`}),` — проверяет, является ли имя разделителем структуры токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSpecialKey(key): boolean`}),` — проверяет, является ли ключ зарезервированным системным полем метаданных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFull(name): boolean`}),` — определяет, является ли имя абсолютным/полным определением.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(name, camelCase?): string`}),` — нормализует ключ, удаляя префиксы и опционально применяя camelCase.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reKey(key, type?): string`}),` — преобразует ключ на основе его архитектурного типа (media, container, scss и т.д.).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`конвейер-трансформации-ключей`,children:`Конвейер трансформации ключей`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesKeys`}),` управляет логикой перевода между необработанными входными форматами и стандартизированными внутренними токенами:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Семантическое извлечение`}),`: При вызове `,c.jsx(t.code,{children:`getName()`}),` класс использует регулярные выражения `,c.jsx(t.code,{children:`PropertiesTypes`}),` для идентификации и удаления управляющих символов (таких как `,c.jsx(t.code,{children:`=`}),`, означающий неизменяемое значение).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Контекстное добавление префиксов`}),`: В потоке `,c.jsx(t.code,{children:`reKey()`}),` класс проверяет `,c.jsx(t.code,{children:`_type`}),` токена. Если идентифицирован тип `,c.jsx(t.code,{children:`media`}),`, он интеллектуально гарантирует, что ключ отражает эту роль (например, `,c.jsx(t.code,{children:`desktop`}),` становится `,c.jsx(t.code,{children:`mediaDesktop`}),`), избегая избыточных префиксов, если они уже существуют.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита внутреннего состояния`}),`: Проверка `,c.jsx(t.code,{children:`isSpecialKey()`}),` критически важна для движков обхода; она предотвращает обработку внутренних механизмов (ключи, начинающиеся с `,c.jsx(t.code,{children:`_`}),`) как если бы они были реальными токенами дизайна, определенными пользователем.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Адаптация под платформы`}),`: Для генерации SCSS класс специально обрабатывает добавление префикса `,c.jsx(t.code,{children:`&`}),`, позволяя использовать токены дизайна напрямую во вложенных объявлениях стилей.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};