import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/DesignConstructors - Менеджер конструкторов дизайна`}),`
`,c.jsx(n.h1,{id:`класс-designconstructors`,children:`Класс DesignConstructors`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignConstructors`}),` выступает в роли высокоуровневого оркестратора для управления всеми конструкторами компонентов внутри дизайн-системы. Он обрабатывает массовые операции, такие как одновременное обновление всех существующих конструкторов, и управляет объединением стилей компонентов в глобальные экспорты библиотеки.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Массовое управление жизненным циклом`}),` — может запускать обновления для всех компонентов в директории `,c.jsx(n.code,{children:`constructors`}),` или целевое обновление для конкретного компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление кэшем`}),` — автоматически очищает кэш свойств перед началом процесса генерации для обеспечения актуальности данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое объединение стилей`}),` — сканирует все компоненты и генерирует централизованную точку входа SCSS для глобальной библиотеки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обнаружение директорий`}),` — автоматически идентифицирует все конструкторы компонентов, расположенные в исходном пути системы.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Для инициализации менеджера используйте конструктор. Если имя передано, операции будут ограничены этим конкретным компонентом.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string`}),` — необязательный уникальный идентификатор компонента для обработки.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignConstructors } from '@dxtmisha/scripts'

// Менеджер для всех конструкторов
const manager = new DesignConstructors()
manager.make()

// Менеджер для конкретного компонента
const buttonManager = new DesignConstructors('button')
buttonManager.make()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — запускает процесс генерации или обновления для одного или всех идентифицированных конструкторов и обновляет глобальные стили.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`информация`,children:`Информация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponents(): string[]`}),` — возвращает список всех идентификаторов компонентов, найденных в директории конструкторов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponentsStyle(): string[]`}),` — возвращает массив инструкций SCSS `,c.jsx(n.code,{children:`@forward`}),` для всех зарегистрированных компонентов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`генерация-глобальных-стилей`,children:`Генерация глобальных стилей`}),`
`,c.jsxs(n.p,{children:[`Одной из основных обязанностей этого класса является поддержка файла `,c.jsx(n.code,{children:`style.scss`}),` в корне библиотеки. Метод `,c.jsx(n.code,{children:`makeStyle()`}),` выполняет следующее:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сканирование`}),`: получает список всех компонентов через `,c.jsx(n.code,{children:`getComponents()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Маппинг путей`}),`: конструирует правила `,c.jsx(n.code,{children:`@forward`}),`, указывающие на файл стилей каждого отдельного компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Запись`}),`: записывает эти правила в централизованный файл `,c.jsx(n.code,{children:`packages/library/style.scss`}),`, обеспечивая доступность стилей всей дизайн-системы через один импорт.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`рабочий-процесс-выполнения`,children:`Рабочий процесс выполнения`}),`
`,c.jsxs(n.p,{children:[`При вызове `,c.jsx(n.code,{children:`make()`}),` класс следует этой последовательности:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Очистка`}),`: очищает `,c.jsx(n.code,{children:`PropertiesCache`}),`, чтобы предотвратить влияние устаревших данных на результат.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Делегирование`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Если при инициализации было передано `,c.jsx(n.code,{children:`name`}),`, создается новый `,c.jsx(n.code,{children:`DesignConstructor`}),` для этого компонента и вызывается его метод `,c.jsx(n.code,{children:`make()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Если `,c.jsx(n.code,{children:`name`}),` не было передано, класс перебирает все обнаруженные компоненты, создавая `,c.jsx(n.code,{children:`DesignConstructor`}),` для каждого и запуская их обновление.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Объединение`}),`: в завершение вызывается `,c.jsx(n.code,{children:`makeStyle()`}),` для синхронизации глобальных экспортов стилей с актуальным списком компонентов.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};