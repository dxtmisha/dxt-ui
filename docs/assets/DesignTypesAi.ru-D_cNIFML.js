import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/DesignTypesAi - Низкоуровневый клиент ИИ для генерации типов`}),`
`,c.jsx(n.h1,{id:`класс-designtypesai`,children:`Класс DesignTypesAi`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignTypesAi`}),` предназначен для низкоуровневого взаимодействия с ИИ-моделями в процессе генерации и оптимизации TypeScript-типов, управления путями директорий и выполнения изолированных промптов.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изолированный контекст промптов`}),` — формирует строгие директивы для ИИ, предотвращая влияние истории диалога на результат генерации типов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка вспомогательного контекста кода`}),` — передает исходный JavaScript-код как справочный материал без включения лишних сущностей в финальный вывод.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Парсинг JSON-ответов`}),` — метод `,c.jsx(n.code,{children:`toAiJson`}),` автоматически очищает markdown-блоки кода и парсит структурированные JSON-ответы от LLM.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Определение контекста проекта`}),` — извлекает и кэширует имя проекта из `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — `,c.jsxs(n.em,{children:[`(опционально, по умолчанию `,c.jsx(n.code,{children:`'ai-types-temp'`}),`)`]}),` путь к директории с декларациями типов.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesAi } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('ai-types-temp')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`isfilefile-string-boolean`,children:c.jsx(n.code,{children:`isFile(file: string): boolean`})}),`
`,c.jsx(n.p,{children:`Проверяет, является ли файл валидным файлом декларации (.d.ts).`}),`
`,c.jsx(n.h3,{id:`isfilejsfile-string-boolean`,children:c.jsx(n.code,{children:`isFileJs(file: string): boolean`})}),`
`,c.jsx(n.p,{children:`Проверяет, является ли файл валидным JavaScript файлом (.js).`}),`
`,c.jsx(n.h3,{id:`getmd5content-string-string`,children:c.jsx(n.code,{children:`getMd5(content: string): string`})}),`
`,c.jsx(n.p,{children:`Генерирует MD5 хэш для переданного текстового содержимого.`}),`
`,c.jsx(n.h3,{id:`getdirarray-string`,children:c.jsx(n.code,{children:`getDirArray(): string[]`})}),`
`,c.jsx(n.p,{children:`Возвращает массив сегментов пути к целевой директории.`}),`
`,c.jsx(n.h3,{id:`getprojectname-string`,children:c.jsx(n.code,{children:`getProjectName(): string`})}),`
`,c.jsxs(n.p,{children:[`Возвращает название текущего проекта из `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsx(n.h3,{id:`toaicontent-string-prompt-string-code-string-promisestring--undefined`,children:c.jsx(n.code,{children:`toAi(content: string, prompt: string, code?: string): Promise<string | undefined>`})}),`
`,c.jsx(n.p,{children:`Отправляет контент и промпт в ИИ-провайдер и возвращает сгенерированный строковый ответ.`}),`
`,c.jsx(n.h3,{id:`toaicodecontent-string-prompt-string-code-string-promisestring--undefined`,children:c.jsx(n.code,{children:`toAiCode(content: string, prompt: string, code?: string): Promise<string | undefined>`})}),`
`,c.jsxs(n.p,{children:[`Отправляет запрос ИИ через `,c.jsx(n.code,{children:`toAi`}),` и очищает результат от разметки markdown-блоков кода (`,c.jsx(n.code,{children:`typescript, `}),`ts и др.).`]}),`
`,c.jsx(n.h3,{id:`toaijsontcontent-string-prompt-string-code-string-promiset--undefined`,children:c.jsx(n.code,{children:`toAiJson<T>(content: string, prompt: string, code?: string): Promise<T | undefined>`})}),`
`,c.jsxs(n.p,{children:[`Отправляет запрос ИИ и парсит полученный ответ как строго типизированный объект `,c.jsx(n.code,{children:`T`}),`.`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesAi } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompt = 'Оптимизируй типы, удалив неэкспортируемые интерфейсы'
const result = await ai.toAi(dtsContent, prompt, jsCode)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};