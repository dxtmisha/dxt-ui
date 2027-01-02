import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/2. Социальные сети`}),`
`,c.jsx(t.h1,{id:`социальные-сети-подключение-и-интеграция`,children:`Социальные сети: подключение и интеграция`}),`
`,c.jsxs(t.p,{children:[`Пакет `,c.jsx(t.code,{children:`@dxtmisha/media`}),` включает комплексную подсистему работы с социальными сетями, охватывающую более 35 международных и региональных платформ (GitHub, Telegram, LinkedIn, X, WeChat, Zalo, Discord, YouTube и др.). Она предоставляет официальные векторные SVG-иконки брендов, префиксы и суффиксы для ссылок, извлечение логинов, маски ввода и динамическую замену иконок.`]}),`
`,c.jsx(t.h2,{id:`способы-подключения`,children:`Способы подключения`}),`
`,c.jsx(t.p,{children:`В зависимости от задач вашего приложения доступны три основных способа интеграции социальных ресурсов:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Словарь иконок и регистрация (`,c.jsx(t.code,{children:`@dxtmisha/media/socials`}),`)`]}),` — использование полного словаря `,c.jsx(t.code,{children:`socialIcons`}),` по ключам платформ или пакетная инициализация через `,c.jsx(t.code,{children:`registerSocialIcons()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Формирование и парсинг URL через `,c.jsx(t.code,{children:`MediaSocial`})]}),` — автоматическое построение канонических ссылок (`,c.jsx(t.code,{children:`getUrl`}),`) и извлечение чистых логинов (`,c.jsx(t.code,{children:`getValue`}),`) для профилей и полей ввода.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Реестр кастомных иконок`}),` — глобальная замена встроенных SVG-иконок соцсетей или регистрация корпоративных стилей для всех компонентов приложения.`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`модуль-socialsts-dxtmishamediasocials`,children:[`Модуль `,c.jsx(t.code,{children:`socials.ts`}),` (`,c.jsx(t.code,{children:`@dxtmisha/media/socials`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Модуль `,c.jsx(t.code,{children:`socials.ts`}),` служит основным источником векторных SVG-иконок брендов в пакете. Он экспортирует:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Словарь `,c.jsx(t.code,{children:`socialIcons`}),`, в котором иконки сопоставлены с кодами перечисления `,c.jsx(t.code,{children:`InputSocialType`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Функцию пакетной инициализации `,c.jsx(t.code,{children:`registerSocialIcons()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Обратите внимание: отдельные иконки соцсетей не экспортируются в виде отдельных переменных; доступ ко всем SVG осуществляется через словарь `,c.jsx(t.code,{children:`socialIcons`}),` либо динамически через методы класса `,c.jsx(t.code,{children:`MediaSocial`}),`.`]}),`
`,c.jsxs(t.h3,{id:`1-функция-registersocialicons`,children:[`1. Функция `,c.jsx(t.code,{children:`registerSocialIcons()`})]}),`
`,c.jsxs(t.p,{children:[`Функция `,c.jsx(t.code,{children:`registerSocialIcons()`}),` автоматически регистрирует все 35+ стандартных брендовых SVG-иконок из словаря `,c.jsx(t.code,{children:`socialIcons`}),` в статическом реестре `,c.jsx(t.code,{children:`MediaSocial`}),` за один вызов:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { registerSocialIcons } from '@dxtmisha/media/socials'

// Регистрирует все стандартные иконки соцсетей в реестре MediaSocial
registerSocialIcons()
`})}),`
`,c.jsxs(t.p,{children:[`После вызова этой функции метод `,c.jsx(t.code,{children:`MediaSocial.get(code)`}),` сразу же возвращает зарегистрированную SVG-иконку, которую автоматически подхватывают компоненты формы, такие как `,c.jsx(t.code,{children:`D1InputSocial`}),`.`]}),`
`,c.jsxs(t.h3,{id:`2-словарь-socialicons`,children:[`2. Словарь `,c.jsx(t.code,{children:`socialIcons`})]}),`
`,c.jsxs(t.p,{children:[`Объект `,c.jsx(t.code,{children:`socialIcons`}),` представляет собой типизированный словарь (`,c.jsx(t.code,{children:`InputSocialIcons`}),`), ключами которого выступают значения перечисления `,c.jsx(t.code,{children:`InputSocialType`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { socialIcons } from '@dxtmisha/media/socials'
import { InputSocialType } from '@dxtmisha/media'

// Прямой доступ к иконке бренда по ключу перечисления
const githubSvg = socialIcons[InputSocialType.github]
const telegramSvg = socialIcons[InputSocialType.telegram]
const linkedinSvg = socialIcons[InputSocialType.linkedin]
`})}),`
`,c.jsx(t.p,{children:`В шаблонах Vue 3:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<template>
  <div class="social-links">
    <a href="https://github.com/dxtmisha" target="_blank" v-html="socialIcons['github']" />
    <a href="https://t.me/dxtmisha" target="_blank" v-html="socialIcons['telegram']" />
  </div>
</template>

<script setup lang="ts">
import { socialIcons } from '@dxtmisha/media/socials'
<\/script>
`})}),`
`,c.jsxs(t.h2,{id:`управление-url-через-mediasocial`,children:[`Управление URL через `,c.jsx(t.code,{children:`MediaSocial`})]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`MediaSocial`}),` берет на себя рутину построения ссылок на профили и извлечения логинов, избавляя от написания регулярных выражений.`]}),`
`,c.jsxs(t.h3,{id:`построение-ссылки-на-профиль-geturl`,children:[`Построение ссылки на профиль (`,c.jsx(t.code,{children:`getUrl`}),`)`]}),`
`,c.jsx(t.p,{children:`Создает полную ссылку на профиль пользователя по коду соцсети и логину:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Возвращает 'https://github.com/dxtmisha'
const githubUrl = MediaSocial.getUrl(InputSocialType.github, 'dxtmisha')

// Возвращает 'https://t.me/dxtmisha'
const tgUrl = MediaSocial.getUrl(InputSocialType.telegram, 'dxtmisha')

// Если значение уже содержит префикс платформы, оно возвращается без изменений
const existingUrl = MediaSocial.getUrl(InputSocialType.github, 'https://github.com/dxtmisha')
// Возвращает: 'https://github.com/dxtmisha'
`})}),`
`,c.jsxs(t.h3,{id:`извлечение-логина-getvalue`,children:[`Извлечение логина (`,c.jsx(t.code,{children:`getValue`}),`)`]}),`
`,c.jsx(t.p,{children:`Извлекает чистое имя пользователя из полной ссылки на профиль, удаляя префикс и суффикс платформы:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Возвращает 'dxtmisha'
const username = MediaSocial.getValue(InputSocialType.telegram, 'https://t.me/dxtmisha')

// Возвращает 'dxtmisha'
const githubUser = MediaSocial.getValue(InputSocialType.github, 'https://github.com/dxtmisha')
`})}),`
`,c.jsx(t.h2,{id:`регистрация-кастомных-иконок-соцсетей`,children:`Регистрация кастомных иконок соцсетей`}),`
`,c.jsxs(t.p,{children:[`Если в вашем дизайне используются монохромные, инвертированные или особые корпоративные варианты иконок, зарегистрируйте их с помощью `,c.jsx(t.code,{children:`MediaSocial.addIcon`}),` или `,c.jsx(t.code,{children:`MediaSocial.addIcons`}),`:`]}),`
`,c.jsx(t.h3,{id:`замена-одной-иконки`,children:`Замена одной иконки`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Переопределение иконки Telegram кастомной разметкой
MediaSocial.addIcon(
  InputSocialType.telegram,
  '<svg class="custom-telegram" viewBox="0 0 24 24"><path d="..."/></svg>'
)
`})}),`
`,c.jsx(t.h3,{id:`пакетная-замена`,children:`Пакетная замена`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

MediaSocial.addIcons({
  [InputSocialType.github]: '<svg class="brand-gh">...</svg>',
  [InputSocialType.x]: '<svg class="brand-x">...</svg>'
})
`})}),`
`,c.jsxs(t.p,{children:[`После регистрации любой компонент, обращающийся к `,c.jsx(t.code,{children:`MediaSocial.get(code)`}),` или использующий `,c.jsx(t.code,{children:`D1InputSocial`}),`, автоматически отобразит вашу кастомную иконку.`]}),`
`,c.jsx(t.h2,{id:`запросы-к-каталогу-соцсетей-и-метаданным`,children:`Запросы к каталогу соцсетей и метаданным`}),`
`,c.jsx(t.p,{children:`Вы можете запросить список всех поддерживаемых платформ или конфигурацию отдельной сети:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Получение конфигурации отдельной платформы
const linkedin = MediaSocial.get(InputSocialType.linkedin)
console.log(linkedin?.name)   // 'LinkedIn'
console.log(linkedin?.prefix) // 'https://www.linkedin.com/in/'
console.log(linkedin?.icon)   // Векторная строка SVG

// Получение массива всех поддерживаемых сетей (35+ платформ)
const allSocials = MediaSocial.getList()
`})}),`
`,c.jsx(t.h2,{id:`интеграция-с-компонентами-дизайн-системы`,children:`Интеграция с компонентами дизайн-системы`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`MediaSocial`}),` органично работает в сочетании с компонентами ввода, такими как `,c.jsx(t.code,{children:`D1InputSocial`}),` в `,c.jsx(t.code,{children:`@dxtmisha/d1`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<template>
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
`,c.jsx(t.h2,{id:`справочник-поддерживаемых-платформ`,children:`Справочник поддерживаемых платформ`}),`
`,c.jsxs(t.p,{children:[`Перечисление `,c.jsx(t.code,{children:`InputSocialType`}),` определяет более 35 поддерживаемых сетей:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`GitHub (`,c.jsx(t.code,{children:`github`}),`)`]}),` — `,c.jsx(t.code,{children:`https://github.com/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Telegram (`,c.jsx(t.code,{children:`telegram`}),`)`]}),` — `,c.jsx(t.code,{children:`https://t.me/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`LinkedIn (`,c.jsx(t.code,{children:`linkedin`}),`)`]}),` — `,c.jsx(t.code,{children:`https://www.linkedin.com/in/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`X / Twitter (`,c.jsx(t.code,{children:`x`}),`, `,c.jsx(t.code,{children:`twitter`}),`)`]}),` — `,c.jsx(t.code,{children:`https://x.com/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Discord (`,c.jsx(t.code,{children:`discord`}),`)`]}),` — `,c.jsx(t.code,{children:`https://discord.gg/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`YouTube (`,c.jsx(t.code,{children:`youtube`}),`)`]}),` — `,c.jsx(t.code,{children:`https://www.youtube.com/@`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Instagram (`,c.jsx(t.code,{children:`instagram`}),`)`]}),` — `,c.jsx(t.code,{children:`https://www.instagram.com/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Facebook (`,c.jsx(t.code,{children:`facebook`}),`)`]}),` — `,c.jsx(t.code,{children:`https://www.facebook.com/`})]}),`
`,c.jsx(t.li,{children:c.jsxs(t.strong,{children:[`WeChat (`,c.jsx(t.code,{children:`wechat`}),`)`]})}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Zalo (`,c.jsx(t.code,{children:`zalo`}),`)`]}),` — `,c.jsx(t.code,{children:`https://zalo.me/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`VK (`,c.jsx(t.code,{children:`vk`}),`)`]}),` — `,c.jsx(t.code,{children:`https://vk.com/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`TikTok (`,c.jsx(t.code,{children:`tiktok`}),`)`]}),` — `,c.jsx(t.code,{children:`https://www.tiktok.com/@`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Reddit (`,c.jsx(t.code,{children:`reddit`}),`)`]}),` — `,c.jsx(t.code,{children:`https://www.reddit.com/user/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Medium (`,c.jsx(t.code,{children:`medium`}),`)`]}),` — `,c.jsx(t.code,{children:`https://medium.com/@`})]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};