import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/DesignTypesDescription - Генератор описания пакета для ИИ`}),`
`,c.jsx(n.h1,{id:`класс-designtypesdescription`,children:`Класс DesignTypesDescription`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignTypesDescription`}),` отвечает за автоматическую генерацию, форматирование и сохранение файла описания пакета (`,c.jsx(n.code,{children:`ai-description.md`}),`), содержащего ключевые возможности, триггеры изучения типов и правила для ИИ-ассистентов.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматический анализ API`}),` — отправляет скомпилированные типы и JavaScript-код ИИ для создания высокоточного резюме пакета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция промптов и правил`}),` — объединяет техническое описание пакета со списком специализированных промптов из `,c.jsx(n.code,{children:`DesignTypesPrompts`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Строгий формат вывода`}),` — генерирует сжатый обзор без шаблонного текста: назначение пакета, триггеры чтения `,c.jsx(n.code,{children:`ai-types.md`}),` и список ключевых возможностей (1–3 слова на пункт).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение артефакта`}),` — записывает результат в файл `,c.jsx(n.code,{children:`ai-description.md`}),` в корне пакета и кэширует копию в `,c.jsx(n.code,{children:`ai-types-list/ai-description.md`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ai: DesignTypesAi`}),` — экземпляр клиента ИИ для выполнения запросов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`makeTypes: DesignTypesMake`}),` — генератор определений типов для получения полного контента деклараций и JS-кода.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prompts: DesignTypesPrompts`}),` — менеджер промптов для интеграции правил и ресурсов.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
  DesignTypesAi,
  DesignTypesMake,
  DesignTypesPrompts,
  DesignTypesDescription
} from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const makeTypes = new DesignTypesMake(ai)
const prompts = new DesignTypesPrompts('ai-resources', ai)
const desc = new DesignTypesDescription(ai, makeTypes, prompts)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`is-boolean`,children:c.jsx(n.code,{children:`is(): boolean`})}),`
`,c.jsxs(n.p,{children:[`Проверяет наличие файла `,c.jsx(n.code,{children:`ai-description.md`}),` в проекте.`]}),`
`,c.jsx(n.h3,{id:`iscache-boolean`,children:c.jsx(n.code,{children:`isCache(): boolean`})}),`
`,c.jsxs(n.p,{children:[`Проверяет наличие кэшированного файла `,c.jsx(n.code,{children:`ai-description.md`}),` в директории `,c.jsx(n.code,{children:`ai-types-list`}),`.`]}),`
`,c.jsx(n.h3,{id:`getfulldescription-string`,children:c.jsx(n.code,{children:`getFullDescription(): string`})}),`
`,c.jsx(n.p,{children:`Возвращает сгенерированный текст полного описания.`}),`
`,c.jsx(n.h3,{id:`make-promisethis`,children:c.jsx(n.code,{children:`make(): Promise<this>`})}),`
`,c.jsxs(n.p,{children:[`Запускает процесс генерации описания через ИИ, сохраняет `,c.jsx(n.code,{children:`ai-description.md`}),` и обновляет кэш в `,c.jsx(n.code,{children:`ai-types-list/ai-description.md`}),`.`]}),`
`,c.jsx(n.h3,{id:`makesave-this`,children:c.jsx(n.code,{children:`makeSave(): this`})}),`
`,c.jsxs(n.p,{children:[`Восстанавливает `,c.jsx(n.code,{children:`ai-description.md`}),` из кэша `,c.jsx(n.code,{children:`ai-types-list/ai-description.md`}),` без вызова ИИ.`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const desc = new DesignTypesDescription(ai, makeTypes, prompts)
await desc.make()

console.log(desc.getFullDescription())
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};