import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/DesignFlags - Генератор спрайтов флагов`}),`
`,c.jsx(n.h1,{id:`класс-designflags`,children:`Класс DesignFlags`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignFlags`}),` предоставляет автоматизированное решение для генерации оптимизированных спрайтов изображений из коллекции SVG-иконок флагов. Он управляет рендерингом на основе холста, расчетом сетки и созданием файлов CSS-маппинга для эффективного отображения иконок с использованием позиционирования фона.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Примечание`}),`: Этот класс предназначен исключительно для внутреннего использования в репозитории проекта `,c.jsx(n.code,{children:`dxt-ui`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая сборка спрайта`}),` — объединяет множество отдельных SVG-файлов в один оптимизированный спрайт формата `,c.jsx(n.code,{children:`.webp`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамическая генерация CSS`}),` — автоматически создает утилитарные классы с точными значениями `,c.jsx(n.code,{children:`background-position`}),` для каждого флага.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Настраиваемая сетка`}),` — позволяет настраивать размеры флагов и количество колонок в результирующем изображении.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Рендеринг на базе холста`}),` — использует высокопроизводительную обработку изображений для плавного преобразования и масштабирования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение пропорций`}),` — гарантирует центрирование флагов внутри ячеек сетки с сохранением оригинальных пропорций дизайна.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Для инициализации генератора укажите исходную директорию и желаемые пропорции вывода.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — путь к директории, где расположены исходные SVG-иконки флагов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`width: number`}),` — целевая ширина одного флага в сгенерированном спрайте (по умолчанию: 96).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`height: number`}),` — целевая высота одного флага в сгенерированном спрайте (по умолчанию: 72).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`columns: number`}),` — количество колонок иконок в сетке спрайта (по умолчанию: 12).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignFlags } from '@dxtmisha/scripts'

const generator = new DesignFlags('assets/flags', 64, 48)
generator.make()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): Promise<void>`}),` — координирует весь процесс: чтение файлов, отрисовку на холсте, сохранение изображения и запись CSS-файла.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`информация`,children:`Информация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLines(): number`}),` — вычисляет общее количество строк, необходимых в сетке спрайта, на основе количества файлов и лимита колонок.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`рабочий-процесс-генерации`,children:`Рабочий процесс генерации`}),`
`,c.jsxs(n.p,{children:[`При выполнении `,c.jsx(n.code,{children:`make()`}),` класс выполняет следующие шаги:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обнаружение`}),`: сканирует исходную директорию на наличие `,c.jsx(n.code,{children:`.svg`}),` файлов и инициализирует размеры сетки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Расчет макета`}),`: определяет смещения плиток и поля центрирования для указанных размеров флагов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отрисовка на холсте`}),`: итеративно загружает каждое изображение и рисует его на холсте спрайта в рассчитанных координатах сетки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сбор данных`}),`: записывает имя и координаты каждого флага для создания данных маппинга.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Экспорт ресурсов`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`сохраняет содержимое холста как изображение `,c.jsx(n.code,{children:`webp`}),` в директории `,c.jsx(n.code,{children:`assets`}),`.`]}),`
`,c.jsxs(n.li,{children:[`генерирует файл `,c.jsx(n.code,{children:`flags.css`}),` с определениями корневых переменных и индивидуальными классами-модификаторами `,c.jsx(n.code,{children:`--[name]`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`реализация-стилей`,children:`Реализация стилей`}),`
`,c.jsxs(n.p,{children:[`Сгенерированный CSS использует централизованный класс `,c.jsx(n.code,{children:`.ui-sys-flags`}),`, который хранит переменные размеров и ссылку на фоновое изображение. Индивидуальные модификаторы (например, `,c.jsx(n.code,{children:`.ui-sys-flags--ru`}),`) затем обновляют `,c.jsx(n.code,{children:`background-position`}),` для изоляции конкретных иконок, сводя к минимуму количество вызовов отрисовки в браузере и HTTP-запросов.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};