import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/media/2. Социальные сети`}),`
`,c.jsx(n.h1,{id:`социальные-сети-подключение-и-интеграция`,children:`Социальные сети: подключение и интеграция`}),`
`,c.jsxs(n.p,{children:[`Пакет `,c.jsx(n.code,{children:`@dxtmisha/media`}),` включает комплексную подсистему работы с социальными сетями, охватывающую более 35 международных и региональных платформ (GitHub, Telegram, LinkedIn, X, WeChat, Zalo, Discord, YouTube и др.). Она предоставляет официальные векторные SVG-иконки брендов, префиксы и суффиксы для ссылок, извлечение логинов, маски ввода и динамическую замену иконок.`]}),`
`,c.jsx(n.h2,{id:`способы-подключения`,children:`Способы подключения`}),`
`,c.jsx(n.p,{children:`В зависимости от задач вашего приложения доступны три основных способа интеграции социальных ресурсов:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Словарь иконок и регистрация (`,c.jsx(n.code,{children:`@dxtmisha/media/socials`}),`)`]}),` — использование полного словаря `,c.jsx(n.code,{children:`socialIcons`}),` по ключам платформ или пакетная инициализация через `,c.jsx(n.code,{children:`registerSocialIcons()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Формирование и парсинг URL через `,c.jsx(n.code,{children:`MediaSocial`})]}),` — автоматическое построение канонических ссылок (`,c.jsx(n.code,{children:`getUrl`}),`) и извлечение чистых логинов (`,c.jsx(n.code,{children:`getValue`}),`) для профилей и полей ввода.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Реестр кастомных иконок`}),` — глобальная замена встроенных SVG-иконок соцсетей или регистрация корпоративных стилей для всех компонентов приложения.`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`модуль-socialsts-dxtmishamediasocials`,children:[`Модуль `,c.jsx(n.code,{children:`socials.ts`}),` (`,c.jsx(n.code,{children:`@dxtmisha/media/socials`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Модуль `,c.jsx(n.code,{children:`socials.ts`}),` служит основным источником векторных SVG-иконок брендов в пакете. Он экспортирует:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Словарь `,c.jsx(n.code,{children:`socialIcons`}),`, в котором иконки сопоставлены с кодами перечисления `,c.jsx(n.code,{children:`InputSocialType`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Функцию пакетной инициализации `,c.jsx(n.code,{children:`registerSocialIcons()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Обратите внимание: отдельные иконки соцсетей не экспортируются в виде отдельных переменных; доступ ко всем SVG осуществляется через словарь `,c.jsx(n.code,{children:`socialIcons`}),` либо динамически через методы класса `,c.jsx(n.code,{children:`MediaSocial`}),`.`]}),`
`,c.jsxs(n.h3,{id:`1-функция-registersocialicons`,children:[`1. Функция `,c.jsx(n.code,{children:`registerSocialIcons()`})]}),`
`,c.jsxs(n.p,{children:[`Функция `,c.jsx(n.code,{children:`registerSocialIcons()`}),` автоматически регистрирует все 35+ стандартных брендовых SVG-иконок из словаря `,c.jsx(n.code,{children:`socialIcons`}),` в статическом реестре `,c.jsx(n.code,{children:`MediaSocial`}),` за один вызов:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { registerSocialIcons } from '@dxtmisha/media/socials'

// Регистрирует все стандартные иконки соцсетей в реестре MediaSocial
registerSocialIcons()
`})}),`
`,c.jsxs(n.p,{children:[`После вызова этой функции метод `,c.jsx(n.code,{children:`MediaSocial.get(code)`}),` сразу же возвращает зарегистрированную SVG-иконку, которую автоматически подхватывают компоненты формы, такие как `,c.jsx(n.code,{children:`D1InputSocial`}),`.`]}),`
`,c.jsxs(n.h3,{id:`2-словарь-socialicons`,children:[`2. Словарь `,c.jsx(n.code,{children:`socialIcons`})]}),`
`,c.jsxs(n.p,{children:[`Объект `,c.jsx(n.code,{children:`socialIcons`}),` представляет собой типизированный словарь (`,c.jsx(n.code,{children:`InputSocialIcons`}),`), ключами которого выступают значения перечисления `,c.jsx(n.code,{children:`InputSocialType`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { socialIcons } from '@dxtmisha/media/socials'
import { InputSocialType } from '@dxtmisha/media'

// Прямой доступ к иконке бренда по ключу перечисления
const githubSvg = socialIcons[InputSocialType.github]
const telegramSvg = socialIcons[InputSocialType.telegram]
const linkedinSvg = socialIcons[InputSocialType.linkedin]
`})}),`
`,c.jsx(n.p,{children:`В шаблонах Vue 3:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<template>
  <div class="social-links">
    <a href="https://github.com/dxtmisha" target="_blank" v-html="socialIcons['github']" />
    <a href="https://t.me/dxtmisha" target="_blank" v-html="socialIcons['telegram']" />
  </div>
</template>

<script setup lang="ts">
import { socialIcons } from '@dxtmisha/media/socials'
<\/script>
`})}),`
`,c.jsxs(n.h2,{id:`управление-url-через-mediasocial`,children:[`Управление URL через `,c.jsx(n.code,{children:`MediaSocial`})]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`MediaSocial`}),` берет на себя рутину построения ссылок на профили и извлечения логинов, избавляя от написания регулярных выражений.`]}),`
`,c.jsxs(n.h3,{id:`построение-ссылки-на-профиль-geturl`,children:[`Построение ссылки на профиль (`,c.jsx(n.code,{children:`getUrl`}),`)`]}),`
`,c.jsx(n.p,{children:`Создает полную ссылку на профиль пользователя по коду соцсети и логину:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Возвращает 'https://github.com/dxtmisha'
const githubUrl = MediaSocial.getUrl(InputSocialType.github, 'dxtmisha')

// Возвращает 'https://t.me/dxtmisha'
const tgUrl = MediaSocial.getUrl(InputSocialType.telegram, 'dxtmisha')

// Если значение уже содержит префикс платформы, оно возвращается без изменений
const existingUrl = MediaSocial.getUrl(InputSocialType.github, 'https://github.com/dxtmisha')
// Возвращает: 'https://github.com/dxtmisha'
`})}),`
`,c.jsxs(n.h3,{id:`извлечение-логина-getvalue`,children:[`Извлечение логина (`,c.jsx(n.code,{children:`getValue`}),`)`]}),`
`,c.jsx(n.p,{children:`Извлекает чистое имя пользователя из полной ссылки на профиль, удаляя префикс и суффикс платформы:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Возвращает 'dxtmisha'
const username = MediaSocial.getValue(InputSocialType.telegram, 'https://t.me/dxtmisha')

// Возвращает 'dxtmisha'
const githubUser = MediaSocial.getValue(InputSocialType.github, 'https://github.com/dxtmisha')
`})}),`
`,c.jsx(n.h2,{id:`регистрация-кастомных-иконок-соцсетей`,children:`Регистрация кастомных иконок соцсетей`}),`
`,c.jsxs(n.p,{children:[`Если в вашем дизайне используются монохромные, инвертированные или особые корпоративные варианты иконок, зарегистрируйте их с помощью `,c.jsx(n.code,{children:`MediaSocial.addIcon`}),` или `,c.jsx(n.code,{children:`MediaSocial.addIcons`}),`:`]}),`
`,c.jsx(n.h3,{id:`замена-одной-иконки`,children:`Замена одной иконки`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Переопределение иконки Telegram кастомной разметкой
MediaSocial.addIcon(
  InputSocialType.telegram,
  '<svg class="custom-telegram" viewBox="0 0 24 24"><path d="..."/></svg>'
)
`})}),`
`,c.jsx(n.h3,{id:`пакетная-замена`,children:`Пакетная замена`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

MediaSocial.addIcons({
  [InputSocialType.github]: '<svg class="brand-gh">...</svg>',
  [InputSocialType.x]: '<svg class="brand-x">...</svg>'
})
`})}),`
`,c.jsxs(n.p,{children:[`После регистрации любой компонент, обращающийся к `,c.jsx(n.code,{children:`MediaSocial.get(code)`}),` или использующий `,c.jsx(n.code,{children:`D1InputSocial`}),`, автоматически отобразит вашу кастомную иконку.`]}),`
`,c.jsx(n.h2,{id:`запросы-к-каталогу-соцсетей-и-метаданным`,children:`Запросы к каталогу соцсетей и метаданным`}),`
`,c.jsx(n.p,{children:`Вы можете запросить список всех поддерживаемых платформ или конфигурацию отдельной сети:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Получение конфигурации отдельной платформы
const linkedin = MediaSocial.get(InputSocialType.linkedin)
console.log(linkedin?.name)   // 'LinkedIn'
console.log(linkedin?.prefix) // 'https://www.linkedin.com/in/'
console.log(linkedin?.icon)   // Векторная строка SVG

// Получение массива всех поддерживаемых сетей (35+ платформ)
const allSocials = MediaSocial.getList()
`})}),`
`,c.jsx(n.h2,{id:`интеграция-с-компонентами-дизайн-системы`,children:`Интеграция с компонентами дизайн-системы`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`MediaSocial`}),` органично работает в сочетании с компонентами ввода, такими как `,c.jsx(n.code,{children:`D1InputSocial`}),` в `,c.jsx(n.code,{children:`@dxtmisha/d1`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<template>
  <d1-input-social
    v-model="socialHandle"
    :type="InputSocialType.telegram"
    label="Имя пользователя Telegram"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { InputSocialType } from '@dxtmisha/media'

const socialHandle = ref('dxtmisha')
<\/script>
`})}),`
`,c.jsx(n.h2,{id:`справочник-поддерживаемых-платформ`,children:`Справочник поддерживаемых платформ`}),`
`,c.jsxs(n.p,{children:[`Перечисление `,c.jsx(n.code,{children:`InputSocialType`}),` определяет более 35 поддерживаемых сетей:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`GitHub (`,c.jsx(n.code,{children:`github`}),`)`]}),` — `,c.jsx(n.code,{children:`https://github.com/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Telegram (`,c.jsx(n.code,{children:`telegram`}),`)`]}),` — `,c.jsx(n.code,{children:`https://t.me/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`LinkedIn (`,c.jsx(n.code,{children:`linkedin`}),`)`]}),` — `,c.jsx(n.code,{children:`https://www.linkedin.com/in/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`X / Twitter (`,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`twitter`}),`)`]}),` — `,c.jsx(n.code,{children:`https://x.com/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Discord (`,c.jsx(n.code,{children:`discord`}),`)`]}),` — `,c.jsx(n.code,{children:`https://discord.gg/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`YouTube (`,c.jsx(n.code,{children:`youtube`}),`)`]}),` — `,c.jsx(n.code,{children:`https://www.youtube.com/@`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Instagram (`,c.jsx(n.code,{children:`instagram`}),`)`]}),` — `,c.jsx(n.code,{children:`https://www.instagram.com/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Facebook (`,c.jsx(n.code,{children:`facebook`}),`)`]}),` — `,c.jsx(n.code,{children:`https://www.facebook.com/`})]}),`
`,c.jsx(n.li,{children:c.jsxs(n.strong,{children:[`WeChat (`,c.jsx(n.code,{children:`wechat`}),`)`]})}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Zalo (`,c.jsx(n.code,{children:`zalo`}),`)`]}),` — `,c.jsx(n.code,{children:`https://zalo.me/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`VK (`,c.jsx(n.code,{children:`vk`}),`)`]}),` — `,c.jsx(n.code,{children:`https://vk.com/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`TikTok (`,c.jsx(n.code,{children:`tiktok`}),`)`]}),` — `,c.jsx(n.code,{children:`https://www.tiktok.com/@`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Reddit (`,c.jsx(n.code,{children:`reddit`}),`)`]}),` — `,c.jsx(n.code,{children:`https://www.reddit.com/user/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Medium (`,c.jsx(n.code,{children:`medium`}),`)`]}),` — `,c.jsx(n.code,{children:`https://medium.com/@`})]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};