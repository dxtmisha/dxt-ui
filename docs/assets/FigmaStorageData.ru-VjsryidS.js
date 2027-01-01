import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/figma-code/Classes/FigmaStorageData - Контейнер данных хранилища`}),`
`,c.jsxs(n.h1,{id:`класс-figmastoragedata`,children:[`Класс `,c.jsx(n.code,{children:`FigmaStorageData`})]}),`
`,c.jsx(n.p,{children:`Низкоуровневый контейнер для управления отдельными записями данных в системах хранения Figma (Client Storage или Plugin Data). Он отслеживает значения вместе с временем их обновления (возрастом) и обрабатывает логику истечения срока действия кэша.`}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отслеживание кэша`}),` — Автоматически определяет, актуальны ли данные на основе настраиваемого времени жизни (TTL).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Мониторинг обновлений`}),` — Сохраняет метку времени последнего обновления для облегчения проверки свежести данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Готовность к сериализации`}),` — Предоставляет методы для преобразования данных в стандартный формат хранения (`,c.jsx(n.code,{children:`FigmaStorageDataValue`}),`) и обратно.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Инициализируется именем ключа и опциональным временем кэширования в секундах.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaStorageData } from '@dxtmisha/figma-code'

// Кэш на 1 час (3600 секунд)
const dataContainer = new FigmaStorageData<string>('user-name', 3600)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`проверка-состояния`,children:`Проверка состояния`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isNull(): boolean`}),` — Проверяет, является ли текущее значение null или undefined.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isCache(): boolean`}),` — Проверяет, находятся ли данные в пределах разрешенного времени жизни кэша.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isValue(): boolean`}),` — Возвращает true, если значение определено и кэш валиден.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`аксессоры`,children:`Аксессоры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): T | undefined`}),` — Возвращает текущее значение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAge(): number | undefined`}),` — Возвращает метку времени последнего обновления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(): string`}),` — Возвращает уникальное имя ключа хранилища (с префиксом).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCache(): number | undefined`}),` — Возвращает настроенное время кэширования.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`модификаторы`,children:`Модификаторы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(value?: T, age?: number): this`}),` — Вручную устанавливает значение и время.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setAge(age?: number): this`}),` — Устанавливает время обновления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setValue(value?: T): this`}),` — Устанавливает значение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setByObject(value?: FigmaStorageDataValue<T>): this`}),` — Устанавливает данные из объекта хранилища.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update(value?: T): this`}),` — Обновляет значение и устанавливает текущую метку времени.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(): this`}),` — Очищает значение и время.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`преобразование`,children:`Преобразование`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toValue(): FigmaStorageDataValue<T>`}),` — Преобразует текущее состояние в объект, совместимый с хранилищем.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы-данных`,children:`Типы данных`}),`
`,c.jsx(n.h4,{id:`figmastoragedatavaluet`,children:c.jsx(n.code,{children:`FigmaStorageDataValue<T>`})}),`
`,c.jsx(n.p,{children:`Структура, используемая для постоянного хранения.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — Фактические данные.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`age: number`}),` — Метка времени (мс) момента сохранения данных.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};