import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiImages - Менеджер изображений и сжатия`}),`
`,c.jsx(t.h1,{id:`класс-aiimages`,children:`Класс AiImages`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiImages`}),` наследуется от `,c.jsx(t.code,{children:`AiFiles<AiImageItem>`}),` для управления накопленными изображениями (`,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`reset`}),`, `,c.jsx(t.code,{children:`toParts`}),`) и добавляет автоматическое сжатие изображений через `,c.jsx(t.code,{children:`resizeImage`}),` из `,c.jsx(t.code,{children:`@dxtmisha/functional-basic`}),` с использованием настроек `,c.jsx(t.code,{children:`AiConfig`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Наследование от `,c.jsx(t.code,{children:`AiFiles<AiImageItem>`})]}),` — наследует защитное клонирование элементов, методы `,c.jsx(t.code,{children:`add()`}),`, `,c.jsx(t.code,{children:`get()`}),`, `,c.jsx(t.code,{children:`reset()`}),` и преобразование `,c.jsx(t.code,{children:`toParts()`}),` в `,c.jsx(t.code,{children:`FilePart[]`}),` Vercel AI SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пакетное сжатие изображений`}),` — `,c.jsx(t.code,{children:`compress()`}),` параллельно сжимает все накопленные изображения по параметрам `,c.jsx(t.code,{children:`maxSize`}),` и `,c.jsx(t.code,{children:`mime`}),` из `,c.jsx(t.code,{children:`AiConfig`}),`, безопасно отбрасывая устаревшие результаты при вызове `,c.jsx(t.code,{children:`reset()`}),` во время сжатия и сохраняя элементы, добавленные конкурентно.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Устойчивые откаты и маршрутизация ошибок`}),` — использует `,c.jsx(t.code,{children:`AI_IMAGE_COMPRESS_MAX_SIZE`}),` (`,c.jsx(t.code,{children:`1280`}),`) при некорректном `,c.jsx(t.code,{children:`maxSize`}),`, пропускает пустые и пробельные источники, откатывает пустой `,c.jsx(t.code,{children:`options.mime`}),` к `,c.jsx(t.code,{children:`image.mime`}),` и направляет сбои `,c.jsx(t.code,{children:`resizeImage`}),` в `,c.jsx(t.code,{children:`ErrorCenter`}),`, сохраняя исходный элемент.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка RFC 2397 Data URL и URL`}),` — работает с сырыми строками base64, регистронезависимыми `,c.jsx(t.code,{children:`data:`}),` URL (разбор через `,c.jsx(t.code,{children:`parseAiDataUrl`}),` с поддержкой параметров MIME и фолбэка при отсутствии MIME) и внешними HTTP(S) URL.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiImages(config: AiConfig)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiConfig`}),` — менеджер конфигурации AI-клиента, предоставляющий настройки сжатия (`,c.jsx(t.code,{children:`maxSize`}),`, `,c.jsx(t.code,{children:`mime`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`сжатие-изображений`,children:`Сжатие изображений`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`compress(): Promise<this>`}),` — Параллельно сжимает все накопленные изображения с настройками из `,c.jsx(t.code,{children:`AiConfig.getCompress()`}),`, корректно обрабатывает конкурентные вызовы `,c.jsx(t.code,{children:`reset()`}),` и `,c.jsx(t.code,{children:`add()`}),` и возвращает текущий экземпляр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`compressItem(image: AiImageItem, options?: AiImageCompressOptions): Promise<AiImageItem>`}),` — Сжимает отдельный элемент `,c.jsx(t.code,{children:`AiImageItem`}),` (по умолчанию используя `,c.jsx(t.code,{children:`config.getCompress()`}),`), разбирает `,c.jsx(t.code,{children:`data:`}),` URL через `,c.jsx(t.code,{children:`parseAiDataUrl`}),` и возвращает сжатый элемент либо исходный при пустом/пробельном результате или ошибке.`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`унаследованы-от-aifilesaiimageitem`,children:[`Унаследованы от `,c.jsx(t.code,{children:`AiFiles<AiImageItem>`})]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): AiImageItem[]`}),` — Возвращает поверхностную копию списка изображений с клонированными элементами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(file: AiImageItem): this`}),` — Добавляет копию изображения в список и возвращает текущий экземпляр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Очищает список накопленных изображений и возвращает текущий экземпляр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toParts(): FilePart[]`}),` — Преобразует накопленные изображения в блоки `,c.jsx(t.code,{children:`FilePart[]`}),` Vercel AI SDK.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiConfig, AiImages } from '@dxtmisha/ai'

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
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aiimageitem`,children:`AiImageItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime: string`}),` — MIME-тип изображения (например, `,c.jsx(t.code,{children:`'image/png'`}),`, `,c.jsx(t.code,{children:`'image/jpeg'`}),`, `,c.jsx(t.code,{children:`'image/webp'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filename?: string`}),` — Опциональное имя файла изображения (сохраняется при сжатии в `,c.jsx(t.code,{children:`compress()`}),` и `,c.jsx(t.code,{children:`compressItem()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base64?: string`}),` — Base64-строка изображения или `,c.jsx(t.code,{children:`data:`}),` URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url?: string`}),` — Строка URL изображения.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiimagecompressoptions`,children:`AiImageCompressOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxSize?: number`}),` — Максимальная ширина или высота в пикселях (по умолчанию `,c.jsx(t.code,{children:`AI_IMAGE_COMPRESS_MAX_SIZE = 1280`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime?: string`}),` — Целевой MIME-тип результата (например, `,c.jsx(t.code,{children:`'image/jpeg'`}),`, `,c.jsx(t.code,{children:`'image/webp'`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};