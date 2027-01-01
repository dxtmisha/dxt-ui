import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsFile - Работа с файлами (Static)`}),`
`,c.jsx(t.h1,{id:`класс-cmsfile`,children:`Класс CmsFile`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsFile`}),` — это `,c.jsx(t.strong,{children:`статический вспомогательный класс`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` для работы с файлами (`,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`remove`}),`) с возможностью подключения внешних провайдеров хранения (например, S3, Cloudflare R2 или локального диска). В отличие от `,c.jsx(t.code,{children:`CmsPassword`}),`, он не имеет встроенного хранилища: если обработчики не заданы через `,c.jsx(t.code,{children:`CmsFile.init()`}),`, методы не выполняют никаких действий и безопасно возвращают пустые значения (`,c.jsx(t.code,{children:`undefined`}),` или `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасное поведение по умолчанию (no-op)`}),` — возвращает `,c.jsx(t.code,{children:`undefined`}),` (`,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`get`}),`) или `,c.jsx(t.code,{children:`false`}),` (`,c.jsx(t.code,{children:`remove`}),`) без ошибок, если внешние обработчики не настроены.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Подключаемые внешние обработчики (`,c.jsx(t.code,{children:`init`}),` / `,c.jsx(t.code,{children:`reset`}),`)`]}),` — позволяет независимо задавать функции загрузки, удаления и получения ссылки через `,c.jsx(t.code,{children:`CmsFile.init(addListener, removeListener, getListener)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Необязательная логическая группа`}),` — нормализует необязательный идентификатор группы (например, `,c.jsx(t.code,{children:`'user:avatar'`}),`), удаляя пробелы по краям и преобразуя пустые/`,c.jsx(t.code,{children:`null`}),` значения в `,c.jsx(t.code,{children:`undefined`}),` перед передачей в обработчик.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от пустых входных и выходных значений`}),` — не вызывает обработчики при `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` или `,c.jsx(t.code,{children:`''`}),`, сохраняя `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`Blob`}),`, `,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`ArrayBuffer`}),`, `,c.jsx(t.code,{children:`ArrayBufferView`}),` и объекты-дескрипторы, а пустые/`,c.jsx(t.code,{children:`null`}),` строки результата приводит к `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsx(t.h4,{id:`cmsfileinit`,children:c.jsx(t.code,{children:`CmsFile.init`})}),`
`,c.jsxs(t.p,{children:[`Регистрирует необязательные внешние обработчики для добавления, удаления и получения файлов. Передача `,c.jsx(t.code,{children:`undefined`}),` для любого из параметров оставляет соответствующую операцию неактивной (no-op).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addListener?: CmsFileAddListener`}),` — пользовательский синхронный или асинхронный обработчик добавления/загрузки файлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeListener?: CmsFileRemoveListener`}),` — пользовательский синхронный или асинхронный обработчик удаления файлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListener?: CmsFileGetListener`}),` — пользовательский синхронный или асинхронный обработчик получения ссылок или данных файла.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`typeof CmsFile`}),` — ссылку на класс `,c.jsx(t.code,{children:`CmsFile`}),` для удобной цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

CmsFile.init(
  async (file, group) => storage.upload(file, { group }),
  async (file, group) => storage.delete(file, { group }),
  async (file, group) => storage.getPublicUrl(file, { group })
)
`})}),`
`,c.jsx(t.h4,{id:`cmsfilereset`,children:c.jsx(t.code,{children:`CmsFile.reset`})}),`
`,c.jsx(t.p,{children:`Сбрасывает все пользовательские обработчики файлов в неактивное состояние.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

CmsFile.reset()
`})}),`
`,c.jsx(t.h3,{id:`операции-с-файлами`,children:`Операции с файлами`}),`
`,c.jsx(t.h4,{id:`cmsfileget`,children:c.jsx(t.code,{children:`CmsFile.get`})}),`
`,c.jsxs(t.p,{children:[`Получает ссылку или идентификатор файла через подключённый `,c.jsx(t.code,{children:`getListener`}),`. Возвращает `,c.jsx(t.code,{children:`undefined`}),`, если обработчик не задан или аргумент `,c.jsx(t.code,{children:`file`}),` пуст (`,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` или `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file?: unknown`}),` — идентификатор, путь или дескриптор файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — необязательная логическая группа файла (например, `,c.jsx(t.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<string | undefined>`}),` — непустая ссылка или идентификатор файла, либо `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

const avatarUrl = await CmsFile.get('avatars/user-1.png', 'user:avatar')
`})}),`
`,c.jsx(t.h4,{id:`cmsfileadd`,children:c.jsx(t.code,{children:`CmsFile.add`})}),`
`,c.jsxs(t.p,{children:[`Добавляет или загружает файл через подключённый `,c.jsx(t.code,{children:`addListener`}),` с необязательным идентификатором группы (например, `,c.jsx(t.code,{children:`'user:avatar'`}),`). Если обработчик не задан или входной файл пуст (`,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` или `,c.jsx(t.code,{children:`''`}),`), ничего не делает и возвращает `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file?: CmsFileValue | null`}),` — данные файла (`,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`Blob`}),`, бинарный буфер, путь/строка или объект-дескриптор).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — необязательная логическая группа файла (например, `,c.jsx(t.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<string | undefined>`}),` — сохранённый непустой URL или идентификатор файла, либо `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

const storedPath = await CmsFile.add(avatarBlob, 'user:avatar')
`})}),`
`,c.jsx(t.h4,{id:`cmsfileremove`,children:c.jsx(t.code,{children:`CmsFile.remove`})}),`
`,c.jsxs(t.p,{children:[`Удаляет сохранённый файл через подключённый `,c.jsx(t.code,{children:`removeListener`}),`. Если обработчик не задан или ссылка на файл пуста (`,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` или `,c.jsx(t.code,{children:`''`}),`), ничего не делает и возвращает `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file?: unknown`}),` — идентификатор, путь или дескриптор файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — необязательная логическая группа файла (например, `,c.jsx(t.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, если файл удалён (или `,c.jsx(t.code,{children:`removeListener`}),` вернул `,c.jsx(t.code,{children:`undefined`}),` / `,c.jsx(t.code,{children:`void`}),`), иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

const isRemoved = await CmsFile.remove('avatars/user-1.png', 'user:avatar')
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsfilevalue`,children:c.jsx(t.code,{children:`CmsFileValue`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Blob | File | ArrayBuffer | ArrayBufferView | string | Record<string, unknown>`}),` — поддерживаемый тип входных данных файла для `,c.jsx(t.code,{children:`CmsFile.add`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsfileaddlistener`,children:c.jsx(t.code,{children:`CmsFileAddListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(file: CmsFileValue, group?: string) => Promise<string | null | undefined> | string | null | undefined`}),` — сигнатура пользовательской функции добавления или загрузки файла.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsfilegetlistener`,children:c.jsx(t.code,{children:`CmsFileGetListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(file: unknown, group?: string) => Promise<string | null | undefined> | string | null | undefined`}),` — сигнатура пользовательской функции получения ссылки или пути к файлу.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsfileremovelistener`,children:c.jsx(t.code,{children:`CmsFileRemoveListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(file: unknown, group?: string) => Promise<boolean | null | void> | boolean | null | void`}),` — сигнатура пользовательской функции удаления файла.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};