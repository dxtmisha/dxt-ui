import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignConstructors - Менеджер конструкторов дизайна`}),`
`,c.jsx(t.h1,{id:`класс-designconstructors`,children:`Класс DesignConstructors`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignConstructors`}),` выступает в роли высокоуровневого оркестратора для управления всеми конструкторами компонентов внутри дизайн-системы. Он обрабатывает массовые операции, такие как одновременное обновление всех существующих конструкторов, и управляет объединением стилей компонентов в глобальные экспорты библиотеки.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Массовое управление жизненным циклом`}),` — может запускать обновления для всех компонентов в директории `,c.jsx(t.code,{children:`constructors`}),` или целевое обновление для конкретного компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление кэшем`}),` — автоматически очищает кэш свойств перед началом процесса генерации для обеспечения актуальности данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое объединение стилей`}),` — сканирует все компоненты и генерирует централизованную точку входа SCSS для глобальной библиотеки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обнаружение директорий`}),` — автоматически идентифицирует все конструкторы компонентов, расположенные в исходном пути системы.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Для инициализации менеджера используйте конструктор. Если имя передано, операции будут ограничены этим конкретным компонентом.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string`}),` — необязательный уникальный идентификатор компонента для обработки.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignConstructors } from '@dxtmisha/scripts/ui'

// Менеджер для всех конструкторов
const manager = new DesignConstructors()
manager.make()

// Менеджер для конкретного компонента
const buttonManager = new DesignConstructors('button')
buttonManager.make()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — запускает процесс генерации или обновления для одного или всех идентифицированных конструкторов и обновляет глобальные стили.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`информация`,children:`Информация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponents(): string[]`}),` — возвращает список всех идентификаторов компонентов, найденных в директории конструкторов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponentsStyle(): string[]`}),` — возвращает массив инструкций SCSS `,c.jsx(t.code,{children:`@forward`}),` для всех зарегистрированных компонентов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`генерация-глобальных-стилей`,children:`Генерация глобальных стилей`}),`
`,c.jsxs(t.p,{children:[`Одной из основных обязанностей этого класса является поддержка файла `,c.jsx(t.code,{children:`style.scss`}),` в корне библиотеки. Метод `,c.jsx(t.code,{children:`makeStyle()`}),` выполняет следующее:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сканирование`}),`: получает список всех компонентов через `,c.jsx(t.code,{children:`getComponents()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Маппинг путей`}),`: конструирует правила `,c.jsx(t.code,{children:`@forward`}),`, указывающие на файл стилей каждого отдельного компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Запись`}),`: записывает эти правила в централизованный файл `,c.jsx(t.code,{children:`packages/library/style.scss`}),`, обеспечивая доступность стилей всей дизайн-системы через один импорт.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`рабочий-процесс-выполнения`,children:`Рабочий процесс выполнения`}),`
`,c.jsxs(t.p,{children:[`При вызове `,c.jsx(t.code,{children:`make()`}),` класс следует этой последовательности:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Очистка`}),`: очищает `,c.jsx(t.code,{children:`PropertiesCache`}),`, чтобы предотвратить влияние устаревших данных на результат.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Делегирование`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Если при инициализации было передано `,c.jsx(t.code,{children:`name`}),`, создается новый `,c.jsx(t.code,{children:`DesignConstructor`}),` для этого компонента и вызывается его метод `,c.jsx(t.code,{children:`make()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Если `,c.jsx(t.code,{children:`name`}),` не было передано, класс перебирает все обнаруженные компоненты, создавая `,c.jsx(t.code,{children:`DesignConstructor`}),` для каждого и запуская их обновление.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Объединение`}),`: в завершение вызывается `,c.jsx(t.code,{children:`makeStyle()`}),` для синхронизации глобальных экспортов стилей с актуальным списком компонентов.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};