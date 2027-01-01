import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesKeys - Семантический трансформер ключей`}),`
`,c.jsx(n.h1,{id:`класс-propertieskeys`,children:`Класс PropertiesKeys`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesKeys`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesKeys`}),` — это специализированная статическая утилита, предназначенная для парсинга и трансформации семантического значения ключей токенов дизайна. Он выступает в роли «грамматического движка» для имен свойств, различая ключи функциональных данных и ключи архитектурных метаданных. Предоставляя механизмы нормализации, типизированного добавления префиксов и обнаружения специальных символов, он гарантирует, что ключи токенов остаются последовательными и предсказуемыми независимо от их исходного формата (JSON, SCSS или внутреннее состояние).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Идентификация метаданных`}),` — обнаруживает защищенные системные ключи, такие как `,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`type`}),`, и внутренние свойства, начинающиеся с подчеркивания.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация префиксов`}),` — автоматически удаляет архитектурные символы (такие как `,c.jsx(n.code,{children:`=`}),` или `,c.jsx(n.code,{children:`|`}),`) для извлечения чистого семантического имени.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Оркестрация регистра`}),` — интегрируется с `,c.jsx(n.code,{children:`toCamelCase`}),` для поддержания единых соглашений об именовании во всем дереве токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Типизированное переименование (Re-keying)`}),` — динамически преобразует ключи на основе их категории (например, добавляя `,c.jsx(n.code,{children:`media-`}),` к токенам медиа или `,c.jsx(n.code,{children:`container-`}),` к контейнерным запросам).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Совместимость с SCSS`}),` — обрабатывает специальное форматирование для ключей, совместимых с SCSS, включая ведущие амперсанды.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Являясь статическим сервисным классом, `,c.jsx(n.code,{children:`PropertiesKeys`}),` не требует создания экземпляра и готов к использованию сразу после импорта.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Проверка, является ли ключ полем метаданных
const isReserved = PropertiesKeys.isSpecialKey('type')

// Получение чистого семантического имени
const cleanName = PropertiesKeys.getName('=primary-color')
// Возвращает: "primaryColor"
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSeparator(name): boolean`}),` — проверяет, является ли имя разделителем структуры токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSpecialKey(key): boolean`}),` — проверяет, является ли ключ зарезервированным системным полем метаданных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFull(name): boolean`}),` — определяет, является ли имя абсолютным/полным определением.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(name, camelCase?): string`}),` — нормализует ключ, удаляя префиксы и опционально применяя camelCase.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reKey(key, type?): string`}),` — преобразует ключ на основе его архитектурного типа (media, container, scss и т.д.).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`конвейер-трансформации-ключей`,children:`Конвейер трансформации ключей`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesKeys`}),` управляет логикой перевода между необработанными входными форматами и стандартизированными внутренними токенами:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Семантическое извлечение`}),`: При вызове `,c.jsx(n.code,{children:`getName()`}),` класс использует регулярные выражения `,c.jsx(n.code,{children:`PropertiesTypes`}),` для идентификации и удаления управляющих символов (таких как `,c.jsx(n.code,{children:`=`}),`, означающий неизменяемое значение).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Контекстное добавление префиксов`}),`: В потоке `,c.jsx(n.code,{children:`reKey()`}),` класс проверяет `,c.jsx(n.code,{children:`_type`}),` токена. Если идентифицирован тип `,c.jsx(n.code,{children:`media`}),`, он интеллектуально гарантирует, что ключ отражает эту роль (например, `,c.jsx(n.code,{children:`desktop`}),` становится `,c.jsx(n.code,{children:`mediaDesktop`}),`), избегая избыточных префиксов, если они уже существуют.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита внутреннего состояния`}),`: Проверка `,c.jsx(n.code,{children:`isSpecialKey()`}),` критически важна для движков обхода; она предотвращает обработку внутренних механизмов (ключи, начинающиеся с `,c.jsx(n.code,{children:`_`}),`) как если бы они были реальными токенами дизайна, определенными пользователем.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Адаптация под платформы`}),`: Для генерации SCSS класс специально обрабатывает добавление префикса `,c.jsx(n.code,{children:`&`}),`, позволяя использовать токены дизайна напрямую во вложенных объявлениях стилей.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};