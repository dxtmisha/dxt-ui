import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiImages - Менеджер изображений и сжатия`}),`
`,c.jsx(n.h1,{id:`класс-aiimages`,children:`Класс AiImages`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiImages`}),` наследуется от `,c.jsx(n.code,{children:`AiFiles<AiImageItem>`}),` для управления накопленными изображениями (`,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`reset`}),`, `,c.jsx(n.code,{children:`toParts`}),`) и добавляет автоматическое сжатие изображений через `,c.jsx(n.code,{children:`resizeImage`}),` из `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),` с использованием настроек `,c.jsx(n.code,{children:`AiConfig`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Наследование от `,c.jsx(n.code,{children:`AiFiles<AiImageItem>`})]}),` — наследует защитное клонирование элементов, методы `,c.jsx(n.code,{children:`add()`}),`, `,c.jsx(n.code,{children:`get()`}),`, `,c.jsx(n.code,{children:`reset()`}),` и преобразование `,c.jsx(n.code,{children:`toParts()`}),` в `,c.jsx(n.code,{children:`FilePart[]`}),` Vercel AI SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пакетное сжатие изображений`}),` — `,c.jsx(n.code,{children:`compress()`}),` параллельно сжимает все накопленные изображения по параметрам `,c.jsx(n.code,{children:`maxSize`}),` и `,c.jsx(n.code,{children:`mime`}),` из `,c.jsx(n.code,{children:`AiConfig`}),`, безопасно отбрасывая устаревшие результаты при вызове `,c.jsx(n.code,{children:`reset()`}),` во время сжатия и сохраняя элементы, добавленные конкурентно.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Устойчивые откаты и маршрутизация ошибок`}),` — использует `,c.jsx(n.code,{children:`AI_IMAGE_COMPRESS_MAX_SIZE`}),` (`,c.jsx(n.code,{children:`1280`}),`) при некорректном `,c.jsx(n.code,{children:`maxSize`}),`, пропускает пустые и пробельные источники, откатывает пустой `,c.jsx(n.code,{children:`options.mime`}),` к `,c.jsx(n.code,{children:`image.mime`}),` и направляет сбои `,c.jsx(n.code,{children:`resizeImage`}),` в `,c.jsx(n.code,{children:`ErrorCenter`}),`, сохраняя исходный элемент.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка RFC 2397 Data URL и URL`}),` — работает с сырыми строками base64, регистронезависимыми `,c.jsx(n.code,{children:`data:`}),` URL (разбор через `,c.jsx(n.code,{children:`parseAiDataUrl`}),` с поддержкой параметров MIME и фолбэка при отсутствии MIME) и внешними HTTP(S) URL.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiImages(config: AiConfig)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiConfig`}),` — менеджер конфигурации AI-клиента, предоставляющий настройки сжатия (`,c.jsx(n.code,{children:`maxSize`}),`, `,c.jsx(n.code,{children:`mime`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`сжатие-изображений`,children:`Сжатие изображений`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compress(): Promise<this>`}),` — Параллельно сжимает все накопленные изображения с настройками из `,c.jsx(n.code,{children:`AiConfig.getCompress()`}),`, корректно обрабатывает конкурентные вызовы `,c.jsx(n.code,{children:`reset()`}),` и `,c.jsx(n.code,{children:`add()`}),` и возвращает текущий экземпляр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compressItem(image: AiImageItem, options?: AiImageCompressOptions): Promise<AiImageItem>`}),` — Сжимает отдельный элемент `,c.jsx(n.code,{children:`AiImageItem`}),` (по умолчанию используя `,c.jsx(n.code,{children:`config.getCompress()`}),`), разбирает `,c.jsx(n.code,{children:`data:`}),` URL через `,c.jsx(n.code,{children:`parseAiDataUrl`}),` и возвращает сжатый элемент либо исходный при пустом/пробельном результате или ошибке.`]}),`
`]}),`
`,c.jsxs(n.h3,{id:`унаследованы-от-aifilesaiimageitem`,children:[`Унаследованы от `,c.jsx(n.code,{children:`AiFiles<AiImageItem>`})]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): AiImageItem[]`}),` — Возвращает поверхностную копию списка изображений с клонированными элементами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(file: AiImageItem): this`}),` — Добавляет копию изображения в список и возвращает текущий экземпляр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Очищает список накопленных изображений и возвращает текущий экземпляр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toParts(): FilePart[]`}),` — Преобразует накопленные изображения в блоки `,c.jsx(n.code,{children:`FilePart[]`}),` Vercel AI SDK.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiConfig, AiImages } from '@dxtmisha/ai'

const config = new AiConfig({
  compress: { maxSize: 1024, mime: 'image/webp' }
})
const images = new AiImages(config)

images
  .add({ mime: 'image/png', base64: 'iVBORw0KGgo...' })
  .add({ mime: 'image/jpeg', url: 'https://example.com/photo.jpg' })

await images.compress()
const parts = images.toParts()
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aiimageitem`,children:`AiImageItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime: string`}),` — MIME-тип изображения (например, `,c.jsx(n.code,{children:`'image/png'`}),`, `,c.jsx(n.code,{children:`'image/jpeg'`}),`, `,c.jsx(n.code,{children:`'image/webp'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filename?: string`}),` — Опциональное имя файла изображения (сохраняется при сжатии в `,c.jsx(n.code,{children:`compress()`}),` и `,c.jsx(n.code,{children:`compressItem()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base64?: string`}),` — Base64-строка изображения или `,c.jsx(n.code,{children:`data:`}),` URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url?: string`}),` — Строка URL изображения.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiimagecompressoptions`,children:`AiImageCompressOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxSize?: number`}),` — Максимальная ширина или высота в пикселях (по умолчанию `,c.jsx(n.code,{children:`AI_IMAGE_COMPRESS_MAX_SIZE = 1280`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime?: string`}),` — Целевой MIME-тип результата (например, `,c.jsx(n.code,{children:`'image/jpeg'`}),`, `,c.jsx(n.code,{children:`'image/webp'`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};