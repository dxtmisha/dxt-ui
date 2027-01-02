import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/figma-code/Classes/FigmaStorageData - Контейнер данных хранилища`}),`
`,c.jsxs(t.h1,{id:`класс-figmastoragedata`,children:[`Класс `,c.jsx(t.code,{children:`FigmaStorageData`})]}),`
`,c.jsx(t.p,{children:`Низкоуровневый контейнер для управления отдельными записями данных в системах хранения Figma (Client Storage или Plugin Data). Он отслеживает значения вместе с временем их обновления (возрастом) и обрабатывает логику истечения срока действия кэша.`}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отслеживание кэша`}),` — Автоматически определяет, актуальны ли данные на основе настраиваемого времени жизни (TTL).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Мониторинг обновлений`}),` — Сохраняет метку времени последнего обновления для облегчения проверки свежести данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Готовность к сериализации`}),` — Предоставляет методы для преобразования данных в стандартный формат хранения (`,c.jsx(t.code,{children:`FigmaStorageDataValue`}),`) и обратно.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Инициализируется именем ключа и опциональным временем кэширования в секундах.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaStorageData } from '@dxtmisha/figma-code'

// Кэш на 1 час (3600 секунд)
const dataContainer = new FigmaStorageData<string>('user-name', 3600)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`проверка-состояния`,children:`Проверка состояния`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isNull(): boolean`}),` — Проверяет, является ли текущее значение null или undefined.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isCache(): boolean`}),` — Проверяет, находятся ли данные в пределах разрешенного времени жизни кэша.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isValue(): boolean`}),` — Возвращает true, если значение определено и кэш валиден.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`аксессоры`,children:`Аксессоры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): T | undefined`}),` — Возвращает текущее значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAge(): number | undefined`}),` — Возвращает метку времени последнего обновления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(): string`}),` — Возвращает уникальное имя ключа хранилища (с префиксом).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCache(): number | undefined`}),` — Возвращает настроенное время кэширования.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`модификаторы`,children:`Модификаторы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(value?: T, age?: number): this`}),` — Вручную устанавливает значение и время.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setAge(age?: number): this`}),` — Устанавливает время обновления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setValue(value?: T): this`}),` — Устанавливает значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setByObject(value?: FigmaStorageDataValue<T>): this`}),` — Устанавливает данные из объекта хранилища.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update(value?: T): this`}),` — Обновляет значение и устанавливает текущую метку времени.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(): this`}),` — Очищает значение и время.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`преобразование`,children:`Преобразование`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toValue(): FigmaStorageDataValue<T>`}),` — Преобразует текущее состояние в объект, совместимый с хранилищем.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы-данных`,children:`Типы данных`}),`
`,c.jsx(t.h4,{id:`figmastoragedatavaluet`,children:c.jsx(t.code,{children:`FigmaStorageDataValue<T>`})}),`
`,c.jsx(t.p,{children:`Структура, используемая для постоянного хранения.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — Фактические данные.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`age: number`}),` — Метка времени (мс) момента сохранения данных.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};