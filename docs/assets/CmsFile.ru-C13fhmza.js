import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsFile - Работа с файлами (Static)`}),`
`,c.jsx(n.h1,{id:`класс-cmsfile`,children:`Класс CmsFile`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsFile`}),` — это `,c.jsx(n.strong,{children:`статический вспомогательный класс`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` для работы с файлами (`,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`remove`}),`) с возможностью подключения внешних провайдеров хранения (например, S3, Cloudflare R2 или локального диска). В отличие от `,c.jsx(n.code,{children:`CmsPassword`}),`, он не имеет встроенного хранилища: если обработчики не заданы через `,c.jsx(n.code,{children:`CmsFile.init()`}),`, методы не выполняют никаких действий и безопасно возвращают пустые значения (`,c.jsx(n.code,{children:`undefined`}),` или `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасное поведение по умолчанию (no-op)`}),` — возвращает `,c.jsx(n.code,{children:`undefined`}),` (`,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`get`}),`) или `,c.jsx(n.code,{children:`false`}),` (`,c.jsx(n.code,{children:`remove`}),`) без ошибок, если внешние обработчики не настроены.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Подключаемые внешние обработчики (`,c.jsx(n.code,{children:`init`}),` / `,c.jsx(n.code,{children:`reset`}),`)`]}),` — позволяет независимо задавать функции загрузки, удаления и получения ссылки через `,c.jsx(n.code,{children:`CmsFile.init(addListener, removeListener, getListener)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Необязательная логическая группа`}),` — нормализует необязательный идентификатор группы (например, `,c.jsx(n.code,{children:`'user:avatar'`}),`), удаляя пробелы по краям и преобразуя пустые/`,c.jsx(n.code,{children:`null`}),` значения в `,c.jsx(n.code,{children:`undefined`}),` перед передачей в обработчик.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от пустых входных и выходных значений`}),` — не вызывает обработчики при `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` или `,c.jsx(n.code,{children:`''`}),`, сохраняя `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`Blob`}),`, `,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`ArrayBuffer`}),`, `,c.jsx(n.code,{children:`ArrayBufferView`}),` и объекты-дескрипторы, а пустые/`,c.jsx(n.code,{children:`null`}),` строки результата приводит к `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsx(n.h4,{id:`cmsfileinit`,children:c.jsx(n.code,{children:`CmsFile.init`})}),`
`,c.jsxs(n.p,{children:[`Регистрирует необязательные внешние обработчики для добавления, удаления и получения файлов. Передача `,c.jsx(n.code,{children:`undefined`}),` для любого из параметров оставляет соответствующую операцию неактивной (no-op).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addListener?: CmsFileAddListener`}),` — пользовательский синхронный или асинхронный обработчик добавления/загрузки файлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeListener?: CmsFileRemoveListener`}),` — пользовательский синхронный или асинхронный обработчик удаления файлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListener?: CmsFileGetListener`}),` — пользовательский синхронный или асинхронный обработчик получения ссылок или данных файла.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`typeof CmsFile`}),` — ссылку на класс `,c.jsx(n.code,{children:`CmsFile`}),` для удобной цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

CmsFile.init(
  async (file, group) => storage.upload(file, { group }),
  async (file, group) => storage.delete(file, { group }),
  async (file, group) => storage.getPublicUrl(file, { group })
)
`})}),`
`,c.jsx(n.h4,{id:`cmsfilereset`,children:c.jsx(n.code,{children:`CmsFile.reset`})}),`
`,c.jsx(n.p,{children:`Сбрасывает все пользовательские обработчики файлов в неактивное состояние.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

CmsFile.reset()
`})}),`
`,c.jsx(n.h3,{id:`операции-с-файлами`,children:`Операции с файлами`}),`
`,c.jsx(n.h4,{id:`cmsfileget`,children:c.jsx(n.code,{children:`CmsFile.get`})}),`
`,c.jsxs(n.p,{children:[`Получает ссылку или идентификатор файла через подключённый `,c.jsx(n.code,{children:`getListener`}),`. Возвращает `,c.jsx(n.code,{children:`undefined`}),`, если обработчик не задан или аргумент `,c.jsx(n.code,{children:`file`}),` пуст (`,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` или `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file?: unknown`}),` — идентификатор, путь или дескриптор файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — необязательная логическая группа файла (например, `,c.jsx(n.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<string | undefined>`}),` — непустая ссылка или идентификатор файла, либо `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

const avatarUrl = await CmsFile.get('avatars/user-1.png', 'user:avatar')
`})}),`
`,c.jsx(n.h4,{id:`cmsfileadd`,children:c.jsx(n.code,{children:`CmsFile.add`})}),`
`,c.jsxs(n.p,{children:[`Добавляет или загружает файл через подключённый `,c.jsx(n.code,{children:`addListener`}),` с необязательным идентификатором группы (например, `,c.jsx(n.code,{children:`'user:avatar'`}),`). Если обработчик не задан или входной файл пуст (`,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` или `,c.jsx(n.code,{children:`''`}),`), ничего не делает и возвращает `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file?: CmsFileValue | null`}),` — данные файла (`,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`Blob`}),`, бинарный буфер, путь/строка или объект-дескриптор).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — необязательная логическая группа файла (например, `,c.jsx(n.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<string | undefined>`}),` — сохранённый непустой URL или идентификатор файла, либо `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

const storedPath = await CmsFile.add(avatarBlob, 'user:avatar')
`})}),`
`,c.jsx(n.h4,{id:`cmsfileremove`,children:c.jsx(n.code,{children:`CmsFile.remove`})}),`
`,c.jsxs(n.p,{children:[`Удаляет сохранённый файл через подключённый `,c.jsx(n.code,{children:`removeListener`}),`. Если обработчик не задан или ссылка на файл пуста (`,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` или `,c.jsx(n.code,{children:`''`}),`), ничего не делает и возвращает `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file?: unknown`}),` — идентификатор, путь или дескриптор файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — необязательная логическая группа файла (например, `,c.jsx(n.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),`, если файл удалён (или `,c.jsx(n.code,{children:`removeListener`}),` вернул `,c.jsx(n.code,{children:`undefined`}),` / `,c.jsx(n.code,{children:`void`}),`), иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFile } from '@dxtmisha/cms-api'

const isRemoved = await CmsFile.remove('avatars/user-1.png', 'user:avatar')
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsfilevalue`,children:c.jsx(n.code,{children:`CmsFileValue`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Blob | File | ArrayBuffer | ArrayBufferView | string | Record<string, unknown>`}),` — поддерживаемый тип входных данных файла для `,c.jsx(n.code,{children:`CmsFile.add`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsfileaddlistener`,children:c.jsx(n.code,{children:`CmsFileAddListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(file: CmsFileValue, group?: string) => Promise<string | null | undefined> | string | null | undefined`}),` — сигнатура пользовательской функции добавления или загрузки файла.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsfilegetlistener`,children:c.jsx(n.code,{children:`CmsFileGetListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(file: unknown, group?: string) => Promise<string | null | undefined> | string | null | undefined`}),` — сигнатура пользовательской функции получения ссылки или пути к файлу.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsfileremovelistener`,children:c.jsx(n.code,{children:`CmsFileRemoveListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(file: unknown, group?: string) => Promise<boolean | null | void> | boolean | null | void`}),` — сигнатура пользовательской функции удаления файла.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};