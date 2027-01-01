import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignTypesAi - Низкоуровневый клиент ИИ для генерации типов`}),`
`,c.jsx(t.h1,{id:`класс-designtypesai`,children:`Класс DesignTypesAi`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignTypesAi`}),` предназначен для низкоуровневого взаимодействия с ИИ-моделями в процессе генерации и оптимизации TypeScript-типов, управления путями директорий и выполнения изолированных промптов.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изолированный контекст промптов`}),` — формирует строгие директивы для ИИ, предотвращая влияние истории диалога на результат генерации типов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка вспомогательного контекста кода`}),` — передает исходный JavaScript-код как справочный материал без включения лишних сущностей в финальный вывод.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Парсинг JSON-ответов`}),` — метод `,c.jsx(t.code,{children:`toAiJson`}),` автоматически очищает markdown-блоки кода и парсит структурированные JSON-ответы от LLM.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Определение контекста проекта`}),` — извлекает и кэширует имя проекта из `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — `,c.jsxs(t.em,{children:[`(опционально, по умолчанию `,c.jsx(t.code,{children:`'ai-types-temp'`}),`)`]}),` путь к директории с декларациями типов.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesAi } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('ai-types-temp')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`isfilefile-string-boolean`,children:c.jsx(t.code,{children:`isFile(file: string): boolean`})}),`
`,c.jsx(t.p,{children:`Проверяет, является ли файл валидным файлом декларации (.d.ts).`}),`
`,c.jsx(t.h3,{id:`isfilejsfile-string-boolean`,children:c.jsx(t.code,{children:`isFileJs(file: string): boolean`})}),`
`,c.jsx(t.p,{children:`Проверяет, является ли файл валидным JavaScript файлом (.js).`}),`
`,c.jsx(t.h3,{id:`getmd5content-string-string`,children:c.jsx(t.code,{children:`getMd5(content: string): string`})}),`
`,c.jsx(t.p,{children:`Генерирует MD5 хэш для переданного текстового содержимого.`}),`
`,c.jsx(t.h3,{id:`getdirarray-string`,children:c.jsx(t.code,{children:`getDirArray(): string[]`})}),`
`,c.jsx(t.p,{children:`Возвращает массив сегментов пути к целевой директории.`}),`
`,c.jsx(t.h3,{id:`getprojectname-string`,children:c.jsx(t.code,{children:`getProjectName(): string`})}),`
`,c.jsxs(t.p,{children:[`Возвращает название текущего проекта из `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsx(t.h3,{id:`toaicontent-string-prompt-string-code-string-promisestring--undefined`,children:c.jsx(t.code,{children:`toAi(content: string, prompt: string, code?: string): Promise<string | undefined>`})}),`
`,c.jsx(t.p,{children:`Отправляет контент и промпт в ИИ-провайдер и возвращает сгенерированный строковый ответ.`}),`
`,c.jsx(t.h3,{id:`toaicodecontent-string-prompt-string-code-string-promisestring--undefined`,children:c.jsx(t.code,{children:`toAiCode(content: string, prompt: string, code?: string): Promise<string | undefined>`})}),`
`,c.jsxs(t.p,{children:[`Отправляет запрос ИИ через `,c.jsx(t.code,{children:`toAi`}),` и очищает результат от разметки markdown-блоков кода (`,c.jsx(t.code,{children:`typescript, `}),`ts и др.).`]}),`
`,c.jsx(t.h3,{id:`toaijsontcontent-string-prompt-string-code-string-promiset--undefined`,children:c.jsx(t.code,{children:`toAiJson<T>(content: string, prompt: string, code?: string): Promise<T | undefined>`})}),`
`,c.jsxs(t.p,{children:[`Отправляет запрос ИИ и парсит полученный ответ как строго типизированный объект `,c.jsx(t.code,{children:`T`}),`.`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesAi } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompt = 'Оптимизируй типы, удалив неэкспортируемые интерфейсы'
const result = await ai.toAi(dtsContent, prompt, jsCode)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};