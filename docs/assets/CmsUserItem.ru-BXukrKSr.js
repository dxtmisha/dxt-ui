import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsUserItem - Сущность пользователя`}),`
`,c.jsx(n.h1,{id:`класс-cmsuseritem`,children:`Класс CmsUserItem`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsUserItem`}),` представляет конкретного `,c.jsx(n.strong,{children:`пользователя CMS`}),`, привязанного к схеме Drizzle `,c.jsx(n.code,{children:`users`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Он наследует `,c.jsx(n.code,{children:`CmsDbUserPermissionAbstract<typeof users, CmsUserPublic, ...>`}),`, маршрутизирует операционные ошибки в группу `,c.jsx(n.code,{children:`ErrorCenter`}),` `,c.jsx(n.code,{children:`'cms-user'`}),` (`,c.jsx(n.code,{children:`CMS_USER_ERROR_GROUP`}),`), предоставляет геттеры профиля с сужением типов и удаляет `,c.jsx(n.code,{children:`passwordHash`}),` из всех публичных представлений (`,c.jsx(n.code,{children:`getData()`}),`, `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Черновики и сохранённые записи`}),` — поддерживает пустые черновики (`,c.jsx(n.code,{children:`new CmsUserItem()`}),`), частичные данные с необязательным `,c.jsx(n.code,{children:`passwordHash`}),` и полные снимки записей из БД.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита хэша пароля`}),` — исключает `,c.jsx(n.code,{children:`passwordHash`}),` из `,c.jsx(n.code,{children:`getData()`}),`, `,c.jsx(n.code,{children:`toJSON()`}),` и `,c.jsx(n.code,{children:`toJSONString()`}),`, сохраняя черновой `,c.jsx(n.code,{children:`passwordHash`}),` при создании записи через `,c.jsx(n.code,{children:`processCreateValues()`}),` и предоставляя `,c.jsx(n.code,{children:`protected getPasswordHash()`}),` для наследников.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Хранение файла аватара (`,c.jsx(n.code,{children:`CmsFile`}),`)`]}),` — предоставляет `,c.jsx(n.code,{children:`setAvatar(file, group?)`}),` для загрузки, замены или удаления файла аватара через `,c.jsx(n.code,{children:`CmsFile`}),` (группа по умолчанию `,c.jsx(n.code,{children:`'user:avatar'`}),`) с последующим сохранением в БД через `,c.jsx(n.code,{children:`save()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Валидируемый CRUD и поиск`}),` — добавляет `,c.jsx(n.code,{children:`loadByEmail(email)`}),` и `,c.jsx(n.code,{children:`loadByUsername(username)`}),`, а также нормализацию и проверку полей (`,c.jsx(n.code,{children:`CmsVerification.normalizeEmail`}),`, `,c.jsx(n.code,{children:`normalizeName`}),`, `,c.jsx(n.code,{children:`normalizePhone`}),`, `,c.jsx(n.code,{children:`normalizeMetadata`}),`, `,c.jsx(n.code,{children:`normalizeOptionalText`}),`) при создании и обновлении.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Роли и агрегированные права доступа`}),` — наследует `,c.jsx(n.code,{children:`hasRole()`}),`, `,c.jsx(n.code,{children:`getRoleItems()`}),`, `,c.jsx(n.code,{children:`getRoleData()`}),`, `,c.jsx(n.code,{children:`hasPermission()`}),`, `,c.jsx(n.code,{children:`hasAnyPermission()`}),`, `,c.jsx(n.code,{children:`hasAllPermissions()`}),`, `,c.jsx(n.code,{children:`getPermissionItems()`}),`, `,c.jsx(n.code,{children:`getPermissionData()`}),` и асинхронный `,c.jsx(n.code,{children:`toJSON()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сужение типов геттеров`}),` — уточняет возвращаемые типы всех публичных полей профиля, контактов, подтверждения, статуса, метаданных, источника создания, системного статуса и временных меток внутри проверки `,c.jsx(n.code,{children:`if (item.hasId())`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.h3,{id:`new-cmsuseritem`,children:c.jsx(n.code,{children:`new CmsUserItem`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует обёртку сущности пользователя, привязанную к таблице `,c.jsx(n.code,{children:`users`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<CmsUser>`}),` — необязательный доверенный частичный или полный снимок записи пользователя (может включать `,c.jsx(n.code,{children:`passwordHash`}),` для сохранения или проверки в наследниках).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (по умолчанию `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsUserItem`}),` — экземпляр обёртки сущности.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsUserItem } from '@dxtmisha/cms-api'

const user = new CmsUserItem()
await user.loadByEmail('admin@example.com')

if (user.hasId()) {
  const isActive = user.isActive()
  const canEditUsers = await user.hasPermission('users:update')
  const json = await user.toJSON()
}
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`геттеры-профиля-и-статуса`,children:`Геттеры профиля и статуса`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isActive(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если `,c.jsx(n.code,{children:`getStatus() === CmsUserStatus.active`}),` и `,c.jsx(n.code,{children:`getSystemStatus() === CmsSystemStatus.active`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasPassword(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если в локальном снимке пользователя сохранён непустой `,c.jsx(n.code,{children:`passwordHash`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAvatar(): string | null | undefined`}),` — возвращает ссылку или идентификатор файла аватара из локального снимка.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBio(): string | null | undefined`}),` — возвращает описание профиля или должность пользователя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEmail(): string | undefined`}),` — возвращает адрес электронной почты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEmailVerifiedAt(): Date | null | undefined`}),` — возвращает дату подтверждения электронной почты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFirstName(): string | undefined`}),` — возвращает имя пользователя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastLoginAt(): Date | null | undefined`}),` — возвращает дату последнего входа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastName(): string | null | undefined`}),` — возвращает фамилию пользователя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMetadata(): CmsUserMetadata | undefined`}),` — возвращает поверхностную копию объекта `,c.jsx(n.code,{children:`metadata`}),` пользователя при его наличии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMiddleName(): string | null | undefined`}),` — возвращает отчество или второе имя пользователя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPhone(): string | null | undefined`}),` — возвращает нормализованный номер телефона в формате цифр E.164 без `,c.jsx(n.code,{children:`+`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPhoneVerifiedAt(): Date | null | undefined`}),` — возвращает дату подтверждения телефона.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatus(): CmsUserStatus | undefined`}),` — возвращает статус учётной записи (`,c.jsx(n.code,{children:`active`}),`, `,c.jsx(n.code,{children:`invited`}),`, `,c.jsx(n.code,{children:`blocked`}),`, `,c.jsx(n.code,{children:`suspended`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTwoFactorEnabled(): boolean | undefined`}),` — возвращает признак включённой двухфакторной аутентификации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUsername(): string | null | undefined`}),` — возвращает уникальный логин пользователя.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`публичный-снимок-и-поиск`,children:`Публичный снимок и поиск`}),`
`,c.jsx(n.h4,{id:`getdata`,children:c.jsx(n.code,{children:`getData`})}),`
`,c.jsxs(n.p,{children:[`Возвращает поверхностную копию публичной записи (`,c.jsx(n.code,{children:`CmsUserPublic`}),`) без `,c.jsx(n.code,{children:`passwordHash`}),` и с клонированным объектом `,c.jsx(n.code,{children:`metadata`}),`, либо `,c.jsx(n.code,{children:`undefined`}),` при пустом снимке.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsUserPublic | undefined`}),` — публичный снимок пользователя без `,c.jsx(n.code,{children:`passwordHash`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const publicUser = user.getData()
`})}),`
`,c.jsx(n.h4,{id:`setavatar`,children:c.jsx(n.code,{children:`setAvatar`})}),`
`,c.jsxs(n.p,{children:[`Загружает и сохраняет файл аватара пользователя через `,c.jsx(n.code,{children:`CmsFile.add(file, group)`}),` (группа по умолчанию `,c.jsx(n.code,{children:`'user:avatar'`}),`) и записывает полученную ссылку или идентификатор в локальный снимок и несохранённые изменения. При замене на новый идентификатор или очистке через `,c.jsx(n.code,{children:`null`}),` автоматически удаляет прежний файл через `,c.jsx(n.code,{children:`CmsFile.remove()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file?: CmsFileValue | null`}),` — файл аватара (`,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`Blob`}),`, бинарный буфер, путь/base64 или объект), `,c.jsx(n.code,{children:`null`}),` для удаления аватара или `,c.jsx(n.code,{children:`undefined`}),` для пропуска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group: string | null = 'user:avatar'`}),` — необязательная логическая группа файла, передаваемая в `,c.jsx(n.code,{children:`CmsFile`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — текущий экземпляр `,c.jsx(n.code,{children:`CmsUserItem`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await user.setAvatar(avatarBlob)
await user.save()

// Удаление аватара
await user.setAvatar(null)
await user.save()
`})}),`
`,c.jsx(n.h4,{id:`setdata`,children:c.jsx(n.code,{children:`setData`})}),`
`,c.jsxs(n.p,{children:[`Обновляет локальный снимок и фиксирует изменённые поля, объединяя разрешённые частичные поля `,c.jsx(n.code,{children:`CmsUser`}),` (включая необязательный `,c.jsx(n.code,{children:`passwordHash`}),` для сохранения в БД) и отфильтровывая запрещённые колонки и ключи прототипа.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<CmsUser>`}),` — частичные или полные поля пользователя для обновления.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — текущий экземпляр `,c.jsx(n.code,{children:`CmsUserItem`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await user
  .setData({ email: 'new@example.com', firstName: 'Alex' })
  .save()
`})}),`
`,c.jsx(n.h4,{id:`loadbyemail`,children:c.jsx(n.code,{children:`loadByEmail`})}),`
`,c.jsxs(n.p,{children:[`Нормализует и проверяет `,c.jsx(n.code,{children:`email`}),` (без выброса исключения при неверном формате) и загружает найденную запись пользователя из PostgreSQL в локальный снимок. При пустом или некорректном `,c.jsx(n.code,{children:`email`}),` сбрасывает снимок без обращения к БД.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`email: string`}),` — адрес электронной почты пользователя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — текущий экземпляр `,c.jsx(n.code,{children:`CmsUserItem`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await user.loadByEmail('  ALICE@Example.com  ')
`})}),`
`,c.jsx(n.h4,{id:`loadbyusername`,children:c.jsx(n.code,{children:`loadByUsername`})}),`
`,c.jsxs(n.p,{children:[`Нормализует `,c.jsx(n.code,{children:`username`}),` через `,c.jsx(n.code,{children:`CmsVerification.normalizeOptionalText`}),` и загружает найденную запись пользователя из PostgreSQL в локальный снимок. При пустом или состоящем из пробелов значении сбрасывает снимок без обращения к БД.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`username: string`}),` — уникальный логин пользователя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — текущий экземпляр `,c.jsx(n.code,{children:`CmsUserItem`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await user.loadByUsername('alice')
`})}),`
`,c.jsx(n.h4,{id:`setpassword`,children:c.jsx(n.code,{children:`setPassword`})}),`
`,c.jsxs(n.p,{children:[`Хэширует пароль в открытом виде через `,c.jsx(n.code,{children:`CmsPassword.hash(password)`}),` и сохраняет полученный `,c.jsx(n.code,{children:`passwordHash`}),` в локальном снимке и несохранённых изменениях для записи в БД.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`password: string`}),` — непустой пароль в открытом виде для хэширования.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — текущий экземпляр `,c.jsx(n.code,{children:`CmsUserItem`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await user.setPassword('SecretPass123!')
await user.save()
`})}),`
`,c.jsx(n.h4,{id:`verifypassword`,children:c.jsx(n.code,{children:`verifyPassword`})}),`
`,c.jsxs(n.p,{children:[`Проверяет соответствие переданного пароля сохранённому в локальном снимке `,c.jsx(n.code,{children:`passwordHash`}),` с помощью `,c.jsx(n.code,{children:`CmsPassword.verify()`}),`. Безопасно возвращает `,c.jsx(n.code,{children:`false`}),`, если хэш не задан или ввод некорректен.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`password?: unknown`}),` — проверяемый пароль.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),`, если пароль соответствует хэшу, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const isValid = await user.verifyPassword('SecretPass123!')
`})}),`
`,c.jsx(n.h3,{id:`поиск-по-телефону`,children:`Поиск по телефону`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loadByPhone(phone: string): Promise<this>`}),` — Загружает пользователя по нормализованному международному номеру (цифры E.164 без `,c.jsx(n.code,{children:`+`}),`) в локальный снимок.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`унаследованный-api`,children:`Унаследованный API`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Идентификация и статус`}),`: `,c.jsx(n.code,{children:`hasId()`}),`, `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(n.code,{children:`getCreatedOriginItem()`}),`, `,c.jsx(n.code,{children:`getCreatedOriginData()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedAt()`}),`, `,c.jsx(n.code,{children:`getUpdatedAt()`}),`, `,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),`, `,c.jsx(n.code,{children:`softDelete()`}),`, `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Операции с БД`}),`: `,c.jsx(n.code,{children:`load(id)`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`existsInDatabase()`}),`, `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Построители данных`}),`: `,c.jsx(n.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(n.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Роли и права доступа`}),`: `,c.jsx(n.code,{children:`hasRole(roleCode)`}),`, `,c.jsx(n.code,{children:`getRoleItems()`}),`, `,c.jsx(n.code,{children:`getRoleData()`}),`, `,c.jsx(n.code,{children:`hasPermission(code)`}),`, `,c.jsx(n.code,{children:`hasAnyPermission(codes)`}),`, `,c.jsx(n.code,{children:`hasAllPermissions(codes)`}),`, `,c.jsx(n.code,{children:`getPermissionItems()`}),`, `,c.jsx(n.code,{children:`getPermissionData()`}),`, `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};