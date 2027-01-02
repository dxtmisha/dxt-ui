import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/1. Иконки файлов`}),`
`,c.jsx(t.h1,{id:`иконки-файлов-подключение-и-интеграция`,children:`Иконки файлов: подключение и интеграция`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/media`}),` предоставляет самодостаточную подсистему иконок и метаданных файлов без внешних зависимостей, ориентированную на современные веб-приложения и дизайн-системы. Она включает более 85 векторных SVG-иконок, автоматическую классификацию форматов и различные сценарии подключения — от использования словаря до динамического анализа и глобального переопределения иконок.`]}),`
`,c.jsx(t.h2,{id:`способы-подключения`,children:`Способы подключения`}),`
`,c.jsx(t.p,{children:`В зависимости от архитектуры вашего проекта доступны три основных сценария работы с иконками файлов:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Словарь иконок и регистрация (`,c.jsx(t.code,{children:`@dxtmisha/media/files`}),`)`]}),` — доступ к иконкам по коду из словаря `,c.jsx(t.code,{children:`fileIcons`}),` или их пакетная регистрация через `,c.jsx(t.code,{children:`registerFileIcons()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Динамическое определение через `,c.jsx(t.code,{children:`MediaFile`})]}),` — идеально для загрузки файлов, списков загрузок и таблиц, где пути или объекты `,c.jsx(t.code,{children:`File`}),` поступают во время выполнения.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Реестр кастомных иконок через `,c.jsx(t.code,{children:`MediaFileIcon`})]}),` — позволяет переопределять встроенные иконки или регистрировать собственные корпоративные форматы глобально для всего приложения.`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`модуль-filests-dxtmishamediafiles`,children:[`Модуль `,c.jsx(t.code,{children:`files.ts`}),` (`,c.jsx(t.code,{children:`@dxtmisha/media/files`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Модуль `,c.jsx(t.code,{children:`files.ts`}),` служит основным источником векторных SVG-ассетов файлов в пакете. Он экспортирует:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Словарь `,c.jsx(t.code,{children:`fileIcons`}),`, объединяющий все иконки по кодам форматов и категориям.`]}),`
`,c.jsxs(t.li,{children:[`Функцию пакетной инициализации `,c.jsx(t.code,{children:`registerFileIcons()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Обратите внимание: отдельные иконки не экспортируются в виде отдельных именованных переменных; доступ ко всем SVG осуществляется через словарь `,c.jsx(t.code,{children:`fileIcons`}),` либо динамически через классы `,c.jsx(t.code,{children:`MediaFile`}),` / `,c.jsx(t.code,{children:`MediaFiles`}),`.`]}),`
`,c.jsxs(t.h3,{id:`1-функция-registerfileicons`,children:[`1. Функция `,c.jsx(t.code,{children:`registerFileIcons()`})]}),`
`,c.jsxs(t.p,{children:[`Функция `,c.jsx(t.code,{children:`registerFileIcons()`}),` регистрирует все стандартные встроенные SVG-иконки из словаря `,c.jsx(t.code,{children:`fileIcons`}),` в статическом реестре `,c.jsx(t.code,{children:`MediaFileIcon`}),` за один вызов:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { registerFileIcons } from '@dxtmisha/media/files'

// Регистрирует все стандартные иконки файлов в реестре MediaFileIcon
registerFileIcons()
`})}),`
`,c.jsxs(t.p,{children:[`После вызова этой функции все методы `,c.jsx(t.code,{children:`MediaFileIcon.get(code)`}),` и `,c.jsx(t.code,{children:`MediaFiles.get(code)`}),` мгновенно получают доступ ко всем зарегистрированным векторным иконкам во всем приложении.`]}),`
`,c.jsxs(t.h3,{id:`2-словарь-fileicons`,children:[`2. Словарь `,c.jsx(t.code,{children:`fileIcons`})]}),`
`,c.jsxs(t.p,{children:[`Объект `,c.jsx(t.code,{children:`fileIcons`}),` представляет собой типизированный словарь (`,c.jsx(t.code,{children:`MediaFileIcons`}),`), в котором сопоставлены коды форматов, категорий и нейтральные идентификаторы со строками SVG-разметки:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Основная нейтральная иконка файла`}),`: `,c.jsx(t.code,{children:`fileIcons['file']`}),` — универсальная иконка файла по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нейтральные иконки категорий`}),`: `,c.jsx(t.code,{children:`fileIcons['archive']`}),`, `,c.jsx(t.code,{children:`fileIcons['audio']`}),`, `,c.jsx(t.code,{children:`fileIcons['code']`}),`, `,c.jsx(t.code,{children:`fileIcons['config']`}),`, `,c.jsx(t.code,{children:`fileIcons['database']`}),`, `,c.jsx(t.code,{children:`fileIcons['document']`}),`, `,c.jsx(t.code,{children:`fileIcons['executable']`}),`, `,c.jsx(t.code,{children:`fileIcons['folder']`}),`, `,c.jsx(t.code,{children:`fileIcons['font']`}),`, `,c.jsx(t.code,{children:`fileIcons['image']`}),`, `,c.jsx(t.code,{children:`fileIcons['presentation']`}),`, `,c.jsx(t.code,{children:`fileIcons['table']`}),`, `,c.jsx(t.code,{children:`fileIcons['text']`}),`, `,c.jsx(t.code,{children:`fileIcons['vector']`}),`, `,c.jsx(t.code,{children:`fileIcons['video']`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Конкретные форматы`}),`: `,c.jsx(t.code,{children:`fileIcons['7z']`}),`, `,c.jsx(t.code,{children:`fileIcons['pdf']`}),`, `,c.jsx(t.code,{children:`fileIcons['docx']`}),`, `,c.jsx(t.code,{children:`fileIcons['png']`}),`, `,c.jsx(t.code,{children:`fileIcons['zip']`}),`, `,c.jsx(t.code,{children:`fileIcons['xlsx']`}),` и более 70 других.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { fileIcons } from '@dxtmisha/media/files'

// Прямой доступ к словарю по коду формата или категории
const pdfSvg = fileIcons['pdf']
const documentCategorySvg = fileIcons['document']
const defaultFileSvg = fileIcons['file']
`})}),`
`,c.jsx(t.p,{children:`В шаблонах Vue 3:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<template>
  <div class="file-item">
    <span class="file-icon" v-html="fileIcons['pdf']" />
    <span class="file-name">Annual_Report.pdf</span>
  </div>
</template>

<script setup lang="ts">
import { fileIcons } from '@dxtmisha/media/files'
<\/script>
`})}),`
`,c.jsxs(t.h2,{id:`динамическое-определение-через-mediafile`,children:[`Динамическое определение через `,c.jsx(t.code,{children:`MediaFile`})]}),`
`,c.jsxs(t.p,{children:[`Для работы с загруженными пользователем файлами, внешними ссылками или записями в базе данных используйте класс `,c.jsx(t.code,{children:`MediaFile`}),`. Он анализирует имена файлов, пути или объекты `,c.jsx(t.code,{children:`File`}),` и автоматически определяет расширение, категорию и соответствующую SVG-иконку:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaFile, MediaFileCategory } from '@dxtmisha/media'

// Из удаленного URL с query-параметрами и хэшем
const remoteFile = new MediaFile('https://cdn.example.com/docs/spec.2026.docx?v=3#summary')

console.log(remoteFile.name)        // 'spec.2026.docx'
console.log(remoteFile.baseName)    // 'spec.2026'
console.log(remoteFile.extension)   // 'docx'
console.log(remoteFile.category)    // MediaFileCategory.document
console.log(remoteFile.isDocument()) // true

// Готовая SVG-разметка иконки (кастомная, если зарегистрирована, или встроенная)
const svgMarkup = remoteFile.icon
`})}),`
`,c.jsxs(t.h3,{id:`поддержка-объектов-file-из-браузера`,children:[`Поддержка объектов `,c.jsx(t.code,{children:`File`}),` из браузера`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`MediaFile`}),` нативно принимает стандартные объекты `,c.jsx(t.code,{children:`File`}),` (например, из `,c.jsx(t.code,{children:`<input type="file">`}),` или Drag-and-Drop области):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`function handleFileUpload(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]

  if (file) {
    const media = new MediaFile(file)

    console.log(media.name)        // Имя файла из браузера
    console.log(media.mime)        // Нативный MIME-тип (например, 'image/png')
    console.log(media.isImage())   // true
    console.log(media.icon)        // Векторная разметка иконки
  }
}
`})}),`
`,c.jsxs(t.h2,{id:`регистрация-кастомных-иконок-через-mediafileicon`,children:[`Регистрация кастомных иконок через `,c.jsx(t.code,{children:`MediaFileIcon`})]}),`
`,c.jsxs(t.p,{children:[`Если в проекте требуются брендовые стилизованные иконки или поддержка редких проприетарных расширений, зарегистрируйте их глобально с помощью `,c.jsx(t.code,{children:`MediaFileIcon`}),`.`]}),`
`,c.jsx(t.h3,{id:`регистрация-одной-иконки`,children:`Регистрация одной иконки`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaFileIcon } from '@dxtmisha/media'

// Регистрация кастомной SVG-иконки для расширения или кода формата
MediaFileIcon.add('fig', '<svg viewBox="0 0 24 24"><path d="..."/></svg>')

// Проверка наличия и получение иконки
if (MediaFileIcon.has('fig')) {
  console.log(MediaFileIcon.get('fig'))
}
`})}),`
`,c.jsx(t.h3,{id:`пакетная-регистрация-иконок`,children:`Пакетная регистрация иконок`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaFileIcon } from '@dxtmisha/media'

MediaFileIcon.addList({
  sketch: '<svg class="custom-sketch">...</svg>',
  blender: '<svg class="custom-blend">...</svg>',
  cad: '<svg class="custom-cad">...</svg>'
})
`})}),`
`,c.jsxs(t.p,{children:[`После регистрации любой вызов `,c.jsx(t.code,{children:`new MediaFile('design.sketch').icon`}),` или `,c.jsx(t.code,{children:`MediaFiles.get('sketch')`}),` автоматически вернет вашу пользовательскую SVG-иконку.`]}),`
`,c.jsxs(t.h2,{id:`запросы-к-каталогу-через-mediafiles`,children:[`Запросы к каталогу через `,c.jsx(t.code,{children:`MediaFiles`})]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`MediaFiles`}),` предоставляет статические методы для работы со встроенным каталогом форматов без создания экземпляров:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaFiles, MediaFileCategory } from '@dxtmisha/media'

// Проверка, является ли строка ссылкой или путем
MediaFiles.isLink('https://example.com/asset.zip') // true
MediaFiles.isLink('archive.zip')                   // false

// Получение метаданных формата по расширению
const item = MediaFiles.get('xlsx')
console.log(item.name)       // 'Excel'
console.log(item.category)   // 'table'
console.log(item.extensions) // ['xls', 'xlsx']

// Получение общей нейтральной иконки категории (например, для неизвестных изображений)
const categoryNeutral = MediaFiles.getByCategory(MediaFileCategory.image)

// Базовая нейтральная иконка файла
const defaultNeutral = MediaFiles.getNeutral()
`})}),`
`,c.jsxs(t.h2,{id:`интеграция-с-dxtmishafunctional-basic-icons`,children:[`Интеграция с `,c.jsx(t.code,{children:`@dxtmisha/functional-basic`}),` (`,c.jsx(t.code,{children:`Icons`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Иконки файлов можно зарегистрировать в глобальном реестре `,c.jsx(t.code,{children:`Icons`}),`, чтобы использовать их в любых компонентах дизайн-системы:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Icons } from '@dxtmisha/functional-basic'
import { fileIcons } from '@dxtmisha/media/files'

// Регистрация в глобальном хранилище иконок из словаря fileIcons
Icons.add('file-pdf', fileIcons['pdf'])
Icons.add('file-zip', fileIcons['zip'])

// Использование в любой части приложения
const iconSvg = await Icons.get('file-pdf')
`})}),`
`,c.jsx(t.h2,{id:`поддерживаемые-категории-файлов`,children:`Поддерживаемые категории файлов`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Archive (`,c.jsx(t.code,{children:`archive`}),`)`]}),` — `,c.jsx(t.code,{children:`zip`}),`, `,c.jsx(t.code,{children:`rar`}),`, `,c.jsx(t.code,{children:`7z`}),`, `,c.jsx(t.code,{children:`tar`}),`, `,c.jsx(t.code,{children:`gz`}),`, `,c.jsx(t.code,{children:`iso`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Audio (`,c.jsx(t.code,{children:`audio`}),`)`]}),` — `,c.jsx(t.code,{children:`mp3`}),`, `,c.jsx(t.code,{children:`wav`}),`, `,c.jsx(t.code,{children:`flac`}),`, `,c.jsx(t.code,{children:`aac`}),`, `,c.jsx(t.code,{children:`ogg`}),`, `,c.jsx(t.code,{children:`m4a`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Code (`,c.jsx(t.code,{children:`code`}),`)`]}),` — `,c.jsx(t.code,{children:`ts`}),`, `,c.jsx(t.code,{children:`js`}),`, `,c.jsx(t.code,{children:`json`}),`, `,c.jsx(t.code,{children:`html`}),`, `,c.jsx(t.code,{children:`css`}),`, `,c.jsx(t.code,{children:`py`}),`, `,c.jsx(t.code,{children:`cpp`}),`, `,c.jsx(t.code,{children:`php`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Document (`,c.jsx(t.code,{children:`document`}),`)`]}),` — `,c.jsx(t.code,{children:`pdf`}),`, `,c.jsx(t.code,{children:`doc`}),`, `,c.jsx(t.code,{children:`docx`}),`, `,c.jsx(t.code,{children:`odt`}),`, `,c.jsx(t.code,{children:`rtf`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Image (`,c.jsx(t.code,{children:`image`}),`)`]}),` — `,c.jsx(t.code,{children:`png`}),`, `,c.jsx(t.code,{children:`jpg`}),`, `,c.jsx(t.code,{children:`jpeg`}),`, `,c.jsx(t.code,{children:`gif`}),`, `,c.jsx(t.code,{children:`svg`}),`, `,c.jsx(t.code,{children:`webp`}),`, `,c.jsx(t.code,{children:`bmp`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Presentation (`,c.jsx(t.code,{children:`presentation`}),`)`]}),` — `,c.jsx(t.code,{children:`ppt`}),`, `,c.jsx(t.code,{children:`pptx`}),`, `,c.jsx(t.code,{children:`odp`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Table (`,c.jsx(t.code,{children:`table`}),`)`]}),` — `,c.jsx(t.code,{children:`xls`}),`, `,c.jsx(t.code,{children:`xlsx`}),`, `,c.jsx(t.code,{children:`csv`}),`, `,c.jsx(t.code,{children:`ods`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Video (`,c.jsx(t.code,{children:`video`}),`)`]}),` — `,c.jsx(t.code,{children:`mp4`}),`, `,c.jsx(t.code,{children:`webm`}),`, `,c.jsx(t.code,{children:`mkv`}),`, `,c.jsx(t.code,{children:`avi`}),`, `,c.jsx(t.code,{children:`mov`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`System (`,c.jsx(t.code,{children:`system`}),`)`]}),` — `,c.jsx(t.code,{children:`exe`}),`, `,c.jsx(t.code,{children:`apk`}),`, `,c.jsx(t.code,{children:`dmg`}),`, `,c.jsx(t.code,{children:`app`})]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};