import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesCache - Оркестратор постоянного кэша`}),`
`,c.jsx(t.h1,{id:`класс-propertiescache`,children:`Класс PropertiesCache`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesCache`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesCache`}),` — это высокопроизводительная статическая утилита, предназначенная для управления постоянным файловым кэшированием в инструментарии дизайн-системы. Он гарантирует, что сложные трансформации токенов выполняются только при необходимости, значительно сокращая время сборки для крупных проектов за счет отслеживания зависимостей файлов и поддержки структурированной иерархии кэша.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отслеживание зависимостей`}),` — автоматически отслеживает изменения исходных файлов и аннулирует кэш, если любая зависимость была изменена.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Иерархическое хранение`}),` — организует кэшированные данные в скрытой директории `,c.jsx(t.code,{children:`.cache`}),` со специализированными подпапками для различных этапов обработки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инкрементальные сборки`}),` — позволяет выполнять частичное перевычисление за счет хранения промежуточных результатов трансформации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Целостность системы`}),` — ведет реестр `,c.jsx(t.code,{children:`system.json`}),` для отслеживания временных меток кэша и метаданных файлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка Generic`}),` — обеспечивает полную поддержку TypeScript для типобезопасного извлечения кэшированных структур данных.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Являясь статическим классом, `,c.jsx(t.code,{children:`PropertiesCache`}),` не требует создания экземпляра. Доступ к его методам осуществляется напрямую.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Извлечение данных с автоматическим управлением кэшем
const data = PropertiesCache.get(
  ['tokens', 'color'], 
  'palette-cache', 
  () => transformPaletteLogic()
)

// Очистка всех кэшированных данных
PropertiesCache.clear()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`операции-с-кэшем`,children:`Операции с кэшем`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<T>(path, name, callback, extension): T`}),` — извлекает данные из кэша или регенерирует их через функцию обратного вызова.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read<R>(path): R | undefined`}),` — читает файл и регистрирует его как зависимость кэша.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`write<T>(name, value): void`}),` — сохраняет промежуточные результаты обработки во временный кэш.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear(): void`}),` — рекурсивно удаляет всю директорию кэша.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`поток-синхронизации-кэша`,children:`Поток синхронизации кэша`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesCache`}),` работает через сложный внутренний жизненный цикл для обеспечения согласованности данных:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Запрос (`,c.jsx(t.code,{children:`get`}),`)`]}),`: При запросе данных класс сначала проверяет наличие физического файла кэша.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Системная валидация`}),`: Он обращается к внутреннему реестру `,c.jsx(t.code,{children:`system`}),`, чтобы сравнить временную метку создания кэша с временем изменения всех зарегистрированных файлов зависимостей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Регенерация`}),`: Если файл отсутствует или устарел:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Класс помещает текущее имя кэша `,c.jsx(t.code,{children:`name`}),` во внутренний стек `,c.jsx(t.code,{children:`listenerName`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Любое последующее чтение файла через `,c.jsx(t.code,{children:`PropertiesCache.read()`}),` во время выполнения callback автоматически регистрируется как зависимость для этой конкретной записи кэша.`]}),`
`,c.jsx(t.li,{children:`Результат callback записывается на диск.`}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Завершение`}),`: После завершения callback обновляется `,c.jsx(t.code,{children:`system.json`}),` с новой временной меткой и списком зависимостей, гарантируя, что следующий запрос останется валидным, пока не изменится исходный файл.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};