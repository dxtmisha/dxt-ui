import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/figma/Classes/FigmaPostCode - Проверка сообщений`}),`
`,c.jsx(n.h1,{id:`класс-figmapostcode`,children:`Класс FigmaPostCode`}),`
`,c.jsx(n.p,{children:`Утилитарный класс для управления уникальным кодом верификации, используемым для обеспечения целостности сообщений между плагином Figma (backend) и его UI (frontend). Это гарантирует, что сообщения, полученные одной стороной, действительно были отправлены другой стороной той же сессии плагина.`}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасность`}),` — Предотвращает вмешательство сообщений от других плагинов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Блокировка сессии`}),` — Код может быть установлен только один раз за сессию, что обеспечивает согласованность.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автогенерация`}),` — По умолчанию генерируется случайный код (например, `,c.jsx(n.code,{children:`figma-123456`}),`), если он не установлен вручную.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`статические-методы`,children:`Статические методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(code?: string): boolean`}),` — Проверяет, совпадает ли предоставленный код с текущим кодом сообщения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): string`}),` — Возвращает текущий код сообщения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(code: string): void`}),` — Устанавливает новый код сообщения. Можно вызвать только один раз.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`рекомендации`,children:`Рекомендации`}),`
`,c.jsxs(n.p,{children:[`Для обеспечения стабильной и уникальной верификации рекомендуется использовать `,c.jsx(n.code,{children:`id`}),` из вашего файла `,c.jsx(n.code,{children:`manifest.json`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import manifest from '../manifest.json'
import { FigmaPostCode } from '@dxtmisha/figma'

// Установка кода верификации с использованием ID из манифеста
FigmaPostCode.set(manifest.id)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};