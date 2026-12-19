import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/DesignFigma - Класс интеграции макетов Figma`}),`
`,c.jsx(n.h1,{id:`класс-designfigma`,children:`Класс DesignFigma`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignFigma`}),` обеспечивает базовое поведение контроллера для подключения к Figma REST API и извлечения координат макетов и структур векторных изображений. Он абстрагирует авторизацию токенов и упрощает пакетные запросы изображений узлов в чистые асинхронные рабочие процессы.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внимание`}),`: Для использования этого класса и взаимодействия с целевыми эндпоинтами Figma строго требуется наличие корпоративной подписки Figma (Figma Enterprise или Organization).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Развязанная авторизация API`}),` — автоматически использует системные свойства для получения активного токена Figma.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Опции генерации SVG`}),` — запрашивает узлы с сохранением тегов исходных идентификаторов и параметров обводки текста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасное сетевое выполнение`}),` — корректно обрабатывает сетевые ошибки и ограничения API, возвращая безопасные значения `,c.jsx(n.code,{children:`undefined`}),` в качестве альтернативы.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Инициализируйте новый экземпляр `,c.jsx(n.code,{children:`DesignFigma`}),` с необходимыми учетными данными целевого файла Figma.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fileKey: string`}),` — Уникальный идентификатор целевого файла Figma.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nodeId?: string`}),` — Конкретный идентификатор узла внутри файла для нацеливания.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`token?: string`}),` — Необязательный токен Figma API. По умолчанию используется значение `,c.jsx(n.code,{children:`PropertiesConfig.getFigmaToken()`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignFigma } from '@dxtmisha/scripts'

const integrator = new DesignFigma('abc123xyz456', '1-24')
await integrator.make()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`make`,children:c.jsx(n.code,{children:`make`})}),`
`,c.jsx(n.p,{children:`Основной оркестрирующий метод, который запускает получение векторных ресурсов и выводит результирующее сопоставление в консоль.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<void>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await integrator.make()
`})}),`
`,c.jsx(n.h3,{id:`initimage`,children:c.jsx(n.code,{children:`initImage`})}),`
`,c.jsx(n.p,{children:`Запрашивает URL-адреса изображений векторных макетов из Figma API для указанных идентификаторов узлов в формате SVG.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<Record<string, string> | undefined>`}),` — Промис, разрешающийся в объект, сопоставляющий идентификаторы узлов с соответствующими URL-адресами SVG, или `,c.jsx(n.code,{children:`undefined`}),` в случае ошибки.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const images = await integrator.initImage()
console.log(images) // { "1-24": "https://..." }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};