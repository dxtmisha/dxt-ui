import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignFigma - Класс интеграции макетов Figma`}),`
`,c.jsx(t.h1,{id:`класс-designfigma`,children:`Класс DesignFigma`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignFigma`}),` обеспечивает базовое поведение контроллера для подключения к Figma REST API и извлечения координат макетов и структур векторных изображений. Он абстрагирует авторизацию токенов и упрощает пакетные запросы изображений узлов в чистые асинхронные рабочие процессы.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внимание`}),`: Для использования этого класса и взаимодействия с целевыми эндпоинтами Figma строго требуется наличие корпоративной подписки Figma (Figma Enterprise или Organization).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Развязанная авторизация API`}),` — автоматически использует системные свойства для получения активного токена Figma.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Опции генерации SVG`}),` — запрашивает узлы с сохранением тегов исходных идентификаторов и параметров обводки текста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасное сетевое выполнение`}),` — корректно обрабатывает сетевые ошибки и ограничения API, возвращая безопасные значения `,c.jsx(t.code,{children:`undefined`}),` в качестве альтернативы.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Инициализируйте новый экземпляр `,c.jsx(t.code,{children:`DesignFigma`}),` с необходимыми учетными данными целевого файла Figma.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fileKey: string`}),` — Уникальный идентификатор целевого файла Figma.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nodeId?: string`}),` — Конкретный идентификатор узла внутри файла для нацеливания.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`token?: string`}),` — Необязательный токен Figma API. По умолчанию используется значение `,c.jsx(t.code,{children:`PropertiesConfig.getFigmaToken()`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignFigma } from '@dxtmisha/scripts/figma'

const integrator = new DesignFigma('abc123xyz456', '1-24')
await integrator.make()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsx(t.p,{children:`Основной оркестрирующий метод, который запускает получение векторных ресурсов и выводит результирующее сопоставление в консоль.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<void>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await integrator.make()
`})}),`
`,c.jsx(t.h3,{id:`initimage`,children:c.jsx(t.code,{children:`initImage`})}),`
`,c.jsx(t.p,{children:`Запрашивает URL-адреса изображений векторных макетов из Figma API для указанных идентификаторов узлов в формате SVG.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<Record<string, string> | undefined>`}),` — Промис, разрешающийся в объект, сопоставляющий идентификаторы узлов с соответствующими URL-адресами SVG, или `,c.jsx(t.code,{children:`undefined`}),` в случае ошибки.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const images = await integrator.initImage()
console.log(images) // { "1-24": "https://..." }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};