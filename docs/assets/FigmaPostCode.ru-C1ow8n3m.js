import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/figma/Classes/FigmaPostCode - Проверка сообщений`}),`
`,c.jsx(t.h1,{id:`класс-figmapostcode`,children:`Класс FigmaPostCode`}),`
`,c.jsx(t.p,{children:`Утилитарный класс для управления уникальным кодом верификации, используемым для обеспечения целостности сообщений между плагином Figma (backend) и его UI (frontend). Это гарантирует, что сообщения, полученные одной стороной, действительно были отправлены другой стороной той же сессии плагина.`}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасность`}),` — Предотвращает вмешательство сообщений от других плагинов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Блокировка сессии`}),` — Код может быть установлен только один раз за сессию, что обеспечивает согласованность.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автогенерация`}),` — По умолчанию генерируется случайный код (например, `,c.jsx(t.code,{children:`figma-123456`}),`), если он не установлен вручную.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`статические-методы`,children:`Статические методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(code?: string): boolean`}),` — Проверяет, совпадает ли предоставленный код с текущим кодом сообщения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): string`}),` — Возвращает текущий код сообщения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(code: string): void`}),` — Устанавливает новый код сообщения. Можно вызвать только один раз.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`рекомендации`,children:`Рекомендации`}),`
`,c.jsxs(t.p,{children:[`Для обеспечения стабильной и уникальной верификации рекомендуется использовать `,c.jsx(t.code,{children:`id`}),` из вашего файла `,c.jsx(t.code,{children:`manifest.json`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import manifest from '../manifest.json'
import { FigmaPostCode } from '@dxtmisha/figma'

// Установка кода верификации с использованием ID из манифеста
FigmaPostCode.set(manifest.id)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};