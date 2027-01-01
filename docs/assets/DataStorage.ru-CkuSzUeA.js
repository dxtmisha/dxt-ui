import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/DataStorage - Обёртка Local и Session Storage`}),`
`,c.jsx(t.h1,{id:`класс-datastorage`,children:`Класс DataStorage`}),`
`,c.jsxs(t.p,{children:[`Универсальный класс для взаимодействия с `,c.jsx(t.code,{children:`localStorage`}),` и `,c.jsx(t.code,{children:`sessionStorage`}),` браузера. Включает в себя автоматическое создание префиксов, ограничение срока действия кэша (возраст), кэширование в памяти для активных экземпляров и автоматическую сериализацию JSON.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`DataStorage`}),` является `,c.jsx(t.strong,{children:`вспомогательным классом`}),`, предназначенным для низкоуровневого взаимодействия с хранилищем браузера. В большинстве случаев рекомендуется использовать специализированные классы, такие как `,c.jsx(t.code,{children:`Cookie`}),` или `,c.jsx(t.code,{children:`Api`}),`, для конкретных задач.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая сериализация`}),` — легко справляется с разбором и преобразованием в JSON-строку при хранении конфигураций и объектов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Хранение с учётом времени`}),` — позволяет сохранять объекты с временными метками и учитывать ограничения по возрасту значения во время его извлечения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление префиксами`}),` — использует общий префикс приложения для группировки ключей хранилища.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Эффективная память`}),` — создает паттерн singleton для идентичных ключей, чтобы избежать одновременного чтения непосредственно с диска.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка SSR`}),` — использует изоляцию на уровне запросов при серверном рендеринге, предотвращая утечку данных между параллельными сессиями.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`DataStorage(name, isSession)`}),`.`]}),`
`,c.jsx(t.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsx(t.p,{children:`Класс поддерживает следующий дженерик для обеспечения строгой типизации сохраняемого значения:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`T`}),` — Тип данных, хранящихся в хранилище.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — название ключа в хранилище.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSession: boolean = false`}),` — нужно ли использовать `,c.jsx(t.code,{children:`sessionStorage`}),` (по умолчанию `,c.jsx(t.code,{children:`localStorage`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DataStorage } from '@dxtmisha/functional-basic'

// 1. Создание экземпляра для localStorage
const settings = new DataStorage('settings')

// 2. Создание экземпляра для sessionStorage
const session = new DataStorage('user_session', true)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`доступ-к-хранилищу`,children:`Доступ к хранилищу`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(defaultValue?: D, cache?: number): DataStorageGet<T, D>`}),` — Возвращает актуальное сохранённое значение. Для отсутствующих или просроченных данных использует переданное значение по умолчанию либо возвращает `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(value?: T | (() => T)): T | undefined`}),` — Устанавливает или обновляет значение в хранилище. Передача `,c.jsx(t.code,{children:`null`}),` или `,c.jsx(t.code,{children:`undefined`}),` удаляет элемент.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getIndex(): string`}),` — Возвращает имя ключа в хранилище с учетом текущего префикса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(): this`}),` — Удаляет соответствующий ключ из хранилища и очищает экземпляр в памяти.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update(): this`}),` — Принудительно синхронизирует экземпляр памяти с актуальными данными из Storage API.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static setPrefix(newPrefix: string): void`}),` — Изменяет глобальный префикс, используемый при формировании ключей. Префикс по умолчанию — `,c.jsx(t.code,{children:`ui-storage`}),`. Должен вызываться один раз при старте приложения.`]}),`
`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Примечание по SSR`}),`: Префикс намеренно хранится на уровне модуля как глобальная настройка приложения для всего рантайма/процесса. В SSR-окружении он применяется глобально ко всему процессу Node.js, а не изолируется по отдельным запросам.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ssr-и-гидратация`,children:`SSR и Гидратация`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DataStorage`}),` полностью совместим с серверным рендерингом (SSR). Он использует специальный реестр для изоляции экземпляров между различными HTTP-запросами на сервере.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsx(t.p,{children:`На сервере значения хранятся в памяти текущего запроса. Если содержимое браузерного хранилища влияет на HTML, читайте его после монтирования.`}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`использование-значений-по-умолчанию-и-кэша`,children:`Использование значений по умолчанию и кэша`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const settings = new DataStorage('user_settings')

// Получение данных с откатом к пустому объекту, если они не найдены
const currentSettings = settings.get({})

// Получение данных, только если они были сохранены в течение последних 60 секунд
const cachedItem = settings.get(undefined, 60)
`})}),`
`,c.jsx(t.h3,{id:`ручная-синхронизация`,children:`Ручная синхронизация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const storage = new DataStorage('shared_data')

// ... данные могли быть изменены в другой вкладке или части приложения
storage.update() // Синхронизируем память с диском
console.log(storage.get())
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};