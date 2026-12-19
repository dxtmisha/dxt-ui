import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/media/1. Иконки файлов`}),`
`,c.jsx(n.h1,{id:`иконки-файлов-подключение-и-интеграция`,children:`Иконки файлов: подключение и интеграция`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/media`}),` предоставляет самодостаточную подсистему иконок и метаданных файлов без внешних зависимостей, ориентированную на современные веб-приложения и дизайн-системы. Она включает более 85 векторных SVG-иконок, автоматическую классификацию форматов и различные сценарии подключения — от использования словаря до динамического анализа и глобального переопределения иконок.`]}),`
`,c.jsx(n.h2,{id:`способы-подключения`,children:`Способы подключения`}),`
`,c.jsx(n.p,{children:`В зависимости от архитектуры вашего проекта доступны три основных сценария работы с иконками файлов:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Словарь иконок и регистрация (`,c.jsx(n.code,{children:`@dxtmisha/media/files`}),`)`]}),` — доступ к иконкам по коду из словаря `,c.jsx(n.code,{children:`fileIcons`}),` или их пакетная регистрация через `,c.jsx(n.code,{children:`registerFileIcons()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Динамическое определение через `,c.jsx(n.code,{children:`MediaFile`})]}),` — идеально для загрузки файлов, списков загрузок и таблиц, где пути или объекты `,c.jsx(n.code,{children:`File`}),` поступают во время выполнения.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Реестр кастомных иконок через `,c.jsx(n.code,{children:`MediaFileIcon`})]}),` — позволяет переопределять встроенные иконки или регистрировать собственные корпоративные форматы глобально для всего приложения.`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`модуль-filests-dxtmishamediafiles`,children:[`Модуль `,c.jsx(n.code,{children:`files.ts`}),` (`,c.jsx(n.code,{children:`@dxtmisha/media/files`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Модуль `,c.jsx(n.code,{children:`files.ts`}),` служит основным источником векторных SVG-ассетов файлов в пакете. Он экспортирует:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Словарь `,c.jsx(n.code,{children:`fileIcons`}),`, объединяющий все иконки по кодам форматов и категориям.`]}),`
`,c.jsxs(n.li,{children:[`Функцию пакетной инициализации `,c.jsx(n.code,{children:`registerFileIcons()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Обратите внимание: отдельные иконки не экспортируются в виде отдельных именованных переменных; доступ ко всем SVG осуществляется через словарь `,c.jsx(n.code,{children:`fileIcons`}),` либо динамически через классы `,c.jsx(n.code,{children:`MediaFile`}),` / `,c.jsx(n.code,{children:`MediaFiles`}),`.`]}),`
`,c.jsxs(n.h3,{id:`1-функция-registerfileicons`,children:[`1. Функция `,c.jsx(n.code,{children:`registerFileIcons()`})]}),`
`,c.jsxs(n.p,{children:[`Функция `,c.jsx(n.code,{children:`registerFileIcons()`}),` регистрирует все стандартные встроенные SVG-иконки из словаря `,c.jsx(n.code,{children:`fileIcons`}),` в статическом реестре `,c.jsx(n.code,{children:`MediaFileIcon`}),` за один вызов:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { registerFileIcons } from '@dxtmisha/media/files'

// Регистрирует все стандартные иконки файлов в реестре MediaFileIcon
registerFileIcons()
`})}),`
`,c.jsxs(n.p,{children:[`После вызова этой функции все методы `,c.jsx(n.code,{children:`MediaFileIcon.get(code)`}),` и `,c.jsx(n.code,{children:`MediaFiles.get(code)`}),` мгновенно получают доступ ко всем зарегистрированным векторным иконкам во всем приложении.`]}),`
`,c.jsxs(n.h3,{id:`2-словарь-fileicons`,children:[`2. Словарь `,c.jsx(n.code,{children:`fileIcons`})]}),`
`,c.jsxs(n.p,{children:[`Объект `,c.jsx(n.code,{children:`fileIcons`}),` представляет собой типизированный словарь (`,c.jsx(n.code,{children:`MediaFileIcons`}),`), в котором сопоставлены коды форматов, категорий и нейтральные идентификаторы со строками SVG-разметки:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Основная нейтральная иконка файла`}),`: `,c.jsx(n.code,{children:`fileIcons['file']`}),` — универсальная иконка файла по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нейтральные иконки категорий`}),`: `,c.jsx(n.code,{children:`fileIcons['archive']`}),`, `,c.jsx(n.code,{children:`fileIcons['audio']`}),`, `,c.jsx(n.code,{children:`fileIcons['code']`}),`, `,c.jsx(n.code,{children:`fileIcons['config']`}),`, `,c.jsx(n.code,{children:`fileIcons['database']`}),`, `,c.jsx(n.code,{children:`fileIcons['document']`}),`, `,c.jsx(n.code,{children:`fileIcons['executable']`}),`, `,c.jsx(n.code,{children:`fileIcons['folder']`}),`, `,c.jsx(n.code,{children:`fileIcons['font']`}),`, `,c.jsx(n.code,{children:`fileIcons['image']`}),`, `,c.jsx(n.code,{children:`fileIcons['presentation']`}),`, `,c.jsx(n.code,{children:`fileIcons['table']`}),`, `,c.jsx(n.code,{children:`fileIcons['text']`}),`, `,c.jsx(n.code,{children:`fileIcons['vector']`}),`, `,c.jsx(n.code,{children:`fileIcons['video']`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Конкретные форматы`}),`: `,c.jsx(n.code,{children:`fileIcons['7z']`}),`, `,c.jsx(n.code,{children:`fileIcons['pdf']`}),`, `,c.jsx(n.code,{children:`fileIcons['docx']`}),`, `,c.jsx(n.code,{children:`fileIcons['png']`}),`, `,c.jsx(n.code,{children:`fileIcons['zip']`}),`, `,c.jsx(n.code,{children:`fileIcons['xlsx']`}),` и более 70 других.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { fileIcons } from '@dxtmisha/media/files'

// Прямой доступ к словарю по коду формата или категории
const pdfSvg = fileIcons['pdf']
const documentCategorySvg = fileIcons['document']
const defaultFileSvg = fileIcons['file']
`})}),`
`,c.jsx(n.p,{children:`В шаблонах Vue 3:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<template>
  <div class="file-item">
    <span class="file-icon" v-html="fileIcons['pdf']" />
    <span class="file-name">Annual_Report.pdf</span>
  </div>
</template>

<script setup lang="ts">
import { fileIcons } from '@dxtmisha/media/files'
<\/script>
`})}),`
`,c.jsxs(n.h2,{id:`динамическое-определение-через-mediafile`,children:[`Динамическое определение через `,c.jsx(n.code,{children:`MediaFile`})]}),`
`,c.jsxs(n.p,{children:[`Для работы с загруженными пользователем файлами, внешними ссылками или записями в базе данных используйте класс `,c.jsx(n.code,{children:`MediaFile`}),`. Он анализирует имена файлов, пути или объекты `,c.jsx(n.code,{children:`File`}),` и автоматически определяет расширение, категорию и соответствующую SVG-иконку:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFile, MediaFileCategory } from '@dxtmisha/media'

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
`,c.jsxs(n.h3,{id:`поддержка-объектов-file-из-браузера`,children:[`Поддержка объектов `,c.jsx(n.code,{children:`File`}),` из браузера`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`MediaFile`}),` нативно принимает стандартные объекты `,c.jsx(n.code,{children:`File`}),` (например, из `,c.jsx(n.code,{children:`<input type="file">`}),` или Drag-and-Drop области):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`function handleFileUpload(event: Event) {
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
`,c.jsxs(n.h2,{id:`регистрация-кастомных-иконок-через-mediafileicon`,children:[`Регистрация кастомных иконок через `,c.jsx(n.code,{children:`MediaFileIcon`})]}),`
`,c.jsxs(n.p,{children:[`Если в проекте требуются брендовые стилизованные иконки или поддержка редких проприетарных расширений, зарегистрируйте их глобально с помощью `,c.jsx(n.code,{children:`MediaFileIcon`}),`.`]}),`
`,c.jsx(n.h3,{id:`регистрация-одной-иконки`,children:`Регистрация одной иконки`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFileIcon } from '@dxtmisha/media'

// Регистрация кастомной SVG-иконки для расширения или кода формата
MediaFileIcon.add('fig', '<svg viewBox="0 0 24 24"><path d="..."/></svg>')

// Проверка наличия и получение иконки
if (MediaFileIcon.has('fig')) {
  console.log(MediaFileIcon.get('fig'))
}
`})}),`
`,c.jsx(n.h3,{id:`пакетная-регистрация-иконок`,children:`Пакетная регистрация иконок`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFileIcon } from '@dxtmisha/media'

MediaFileIcon.addList({
  sketch: '<svg class="custom-sketch">...</svg>',
  blender: '<svg class="custom-blend">...</svg>',
  cad: '<svg class="custom-cad">...</svg>'
})
`})}),`
`,c.jsxs(n.p,{children:[`После регистрации любой вызов `,c.jsx(n.code,{children:`new MediaFile('design.sketch').icon`}),` или `,c.jsx(n.code,{children:`MediaFiles.get('sketch')`}),` автоматически вернет вашу пользовательскую SVG-иконку.`]}),`
`,c.jsxs(n.h2,{id:`запросы-к-каталогу-через-mediafiles`,children:[`Запросы к каталогу через `,c.jsx(n.code,{children:`MediaFiles`})]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`MediaFiles`}),` предоставляет статические методы для работы со встроенным каталогом форматов без создания экземпляров:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFiles, MediaFileCategory } from '@dxtmisha/media'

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
`,c.jsxs(n.h2,{id:`интеграция-с-dxtmishafunctional-basic-icons`,children:[`Интеграция с `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),` (`,c.jsx(n.code,{children:`Icons`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Иконки файлов можно зарегистрировать в глобальном реестре `,c.jsx(n.code,{children:`Icons`}),`, чтобы использовать их в любых компонентах дизайн-системы:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Icons } from '@dxtmisha/functional-basic'
import { fileIcons } from '@dxtmisha/media/files'

// Регистрация в глобальном хранилище иконок из словаря fileIcons
Icons.add('file-pdf', fileIcons['pdf'])
Icons.add('file-zip', fileIcons['zip'])

// Использование в любой части приложения
const iconSvg = await Icons.get('file-pdf')
`})}),`
`,c.jsx(n.h2,{id:`поддерживаемые-категории-файлов`,children:`Поддерживаемые категории файлов`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Archive (`,c.jsx(n.code,{children:`archive`}),`)`]}),` — `,c.jsx(n.code,{children:`zip`}),`, `,c.jsx(n.code,{children:`rar`}),`, `,c.jsx(n.code,{children:`7z`}),`, `,c.jsx(n.code,{children:`tar`}),`, `,c.jsx(n.code,{children:`gz`}),`, `,c.jsx(n.code,{children:`iso`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Audio (`,c.jsx(n.code,{children:`audio`}),`)`]}),` — `,c.jsx(n.code,{children:`mp3`}),`, `,c.jsx(n.code,{children:`wav`}),`, `,c.jsx(n.code,{children:`flac`}),`, `,c.jsx(n.code,{children:`aac`}),`, `,c.jsx(n.code,{children:`ogg`}),`, `,c.jsx(n.code,{children:`m4a`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Code (`,c.jsx(n.code,{children:`code`}),`)`]}),` — `,c.jsx(n.code,{children:`ts`}),`, `,c.jsx(n.code,{children:`js`}),`, `,c.jsx(n.code,{children:`json`}),`, `,c.jsx(n.code,{children:`html`}),`, `,c.jsx(n.code,{children:`css`}),`, `,c.jsx(n.code,{children:`py`}),`, `,c.jsx(n.code,{children:`cpp`}),`, `,c.jsx(n.code,{children:`php`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Document (`,c.jsx(n.code,{children:`document`}),`)`]}),` — `,c.jsx(n.code,{children:`pdf`}),`, `,c.jsx(n.code,{children:`doc`}),`, `,c.jsx(n.code,{children:`docx`}),`, `,c.jsx(n.code,{children:`odt`}),`, `,c.jsx(n.code,{children:`rtf`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Image (`,c.jsx(n.code,{children:`image`}),`)`]}),` — `,c.jsx(n.code,{children:`png`}),`, `,c.jsx(n.code,{children:`jpg`}),`, `,c.jsx(n.code,{children:`jpeg`}),`, `,c.jsx(n.code,{children:`gif`}),`, `,c.jsx(n.code,{children:`svg`}),`, `,c.jsx(n.code,{children:`webp`}),`, `,c.jsx(n.code,{children:`bmp`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Presentation (`,c.jsx(n.code,{children:`presentation`}),`)`]}),` — `,c.jsx(n.code,{children:`ppt`}),`, `,c.jsx(n.code,{children:`pptx`}),`, `,c.jsx(n.code,{children:`odp`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Table (`,c.jsx(n.code,{children:`table`}),`)`]}),` — `,c.jsx(n.code,{children:`xls`}),`, `,c.jsx(n.code,{children:`xlsx`}),`, `,c.jsx(n.code,{children:`csv`}),`, `,c.jsx(n.code,{children:`ods`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Video (`,c.jsx(n.code,{children:`video`}),`)`]}),` — `,c.jsx(n.code,{children:`mp4`}),`, `,c.jsx(n.code,{children:`webm`}),`, `,c.jsx(n.code,{children:`mkv`}),`, `,c.jsx(n.code,{children:`avi`}),`, `,c.jsx(n.code,{children:`mov`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`System (`,c.jsx(n.code,{children:`system`}),`)`]}),` — `,c.jsx(n.code,{children:`exe`}),`, `,c.jsx(n.code,{children:`apk`}),`, `,c.jsx(n.code,{children:`dmg`}),`, `,c.jsx(n.code,{children:`app`})]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};