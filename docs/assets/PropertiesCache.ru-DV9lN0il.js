import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesCache - Оркестратор постоянного кэша`}),`
`,c.jsx(n.h1,{id:`класс-propertiescache`,children:`Класс PropertiesCache`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesCache`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesCache`}),` — это высокопроизводительная статическая утилита, предназначенная для управления постоянным файловым кэшированием в инструментарии дизайн-системы. Он гарантирует, что сложные трансформации токенов выполняются только при необходимости, значительно сокращая время сборки для крупных проектов за счет отслеживания зависимостей файлов и поддержки структурированной иерархии кэша.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отслеживание зависимостей`}),` — автоматически отслеживает изменения исходных файлов и аннулирует кэш, если любая зависимость была изменена.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Иерархическое хранение`}),` — организует кэшированные данные в скрытой директории `,c.jsx(n.code,{children:`.cache`}),` со специализированными подпапками для различных этапов обработки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инкрементальные сборки`}),` — позволяет выполнять частичное перевычисление за счет хранения промежуточных результатов трансформации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Целостность системы`}),` — ведет реестр `,c.jsx(n.code,{children:`system.json`}),` для отслеживания временных меток кэша и метаданных файлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка Generic`}),` — обеспечивает полную поддержку TypeScript для типобезопасного извлечения кэшированных структур данных.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Являясь статическим классом, `,c.jsx(n.code,{children:`PropertiesCache`}),` не требует создания экземпляра. Доступ к его методам осуществляется напрямую.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Извлечение данных с автоматическим управлением кэшем
const data = PropertiesCache.get(
  ['tokens', 'color'], 
  'palette-cache', 
  () => transformPaletteLogic()
)

// Очистка всех кэшированных данных
PropertiesCache.clear()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`операции-с-кэшем`,children:`Операции с кэшем`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<T>(path, name, callback, extension): T`}),` — извлекает данные из кэша или регенерирует их через функцию обратного вызова.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read<R>(path): R | undefined`}),` — читает файл и регистрирует его как зависимость кэша.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`write<T>(name, value): void`}),` — сохраняет промежуточные результаты обработки во временный кэш.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear(): void`}),` — рекурсивно удаляет всю директорию кэша.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`поток-синхронизации-кэша`,children:`Поток синхронизации кэша`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesCache`}),` работает через сложный внутренний жизненный цикл для обеспечения согласованности данных:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Запрос (`,c.jsx(n.code,{children:`get`}),`)`]}),`: При запросе данных класс сначала проверяет наличие физического файла кэша.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Системная валидация`}),`: Он обращается к внутреннему реестру `,c.jsx(n.code,{children:`system`}),`, чтобы сравнить временную метку создания кэша с временем изменения всех зарегистрированных файлов зависимостей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Регенерация`}),`: Если файл отсутствует или устарел:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Класс помещает текущее имя кэша `,c.jsx(n.code,{children:`name`}),` во внутренний стек `,c.jsx(n.code,{children:`listenerName`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Любое последующее чтение файла через `,c.jsx(n.code,{children:`PropertiesCache.read()`}),` во время выполнения callback автоматически регистрируется как зависимость для этой конкретной записи кэша.`]}),`
`,c.jsx(n.li,{children:`Результат callback записывается на диск.`}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Завершение`}),`: После завершения callback обновляется `,c.jsx(n.code,{children:`system.json`}),` с новой временной меткой и списком зависимостей, гарантируя, что следующий запрос останется валидным, пока не изменится исходный файл.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};