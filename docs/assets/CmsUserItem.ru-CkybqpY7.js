import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsUserItem - Сущность пользователя`}),`
`,c.jsx(t.h1,{id:`класс-cmsuseritem`,children:`Класс CmsUserItem`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsUserItem`}),` представляет конкретного `,c.jsx(t.strong,{children:`пользователя CMS`}),`, привязанного к схеме Drizzle `,c.jsx(t.code,{children:`users`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он наследует `,c.jsx(t.code,{children:`CmsDbUserPermissionAbstract<typeof users, CmsUserPublic, ...>`}),`, маршрутизирует операционные ошибки в группу `,c.jsx(t.code,{children:`ErrorCenter`}),` `,c.jsx(t.code,{children:`'cms-user'`}),` (`,c.jsx(t.code,{children:`CMS_USER_ERROR_GROUP`}),`), предоставляет геттеры профиля с сужением типов и удаляет `,c.jsx(t.code,{children:`passwordHash`}),` из всех публичных представлений (`,c.jsx(t.code,{children:`getData()`}),`, `,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Черновики и сохранённые записи`}),` — поддерживает пустые черновики (`,c.jsx(t.code,{children:`new CmsUserItem()`}),`), частичные данные с необязательным `,c.jsx(t.code,{children:`passwordHash`}),` и полные снимки записей из БД.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита хэша пароля`}),` — исключает `,c.jsx(t.code,{children:`passwordHash`}),` из `,c.jsx(t.code,{children:`getData()`}),`, `,c.jsx(t.code,{children:`toJSON()`}),` и `,c.jsx(t.code,{children:`toJSONString()`}),`, сохраняя черновой `,c.jsx(t.code,{children:`passwordHash`}),` при создании записи через `,c.jsx(t.code,{children:`processCreateValues()`}),` и предоставляя `,c.jsx(t.code,{children:`protected getPasswordHash()`}),` для наследников.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Хранение файла аватара (`,c.jsx(t.code,{children:`CmsFile`}),`)`]}),` — предоставляет `,c.jsx(t.code,{children:`setAvatar(file, group?)`}),` для загрузки, замены или удаления файла аватара через `,c.jsx(t.code,{children:`CmsFile`}),` (группа по умолчанию `,c.jsx(t.code,{children:`'user:avatar'`}),`) с последующим сохранением в БД через `,c.jsx(t.code,{children:`save()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Валидируемый CRUD и поиск`}),` — добавляет `,c.jsx(t.code,{children:`loadByEmail(email)`}),` и `,c.jsx(t.code,{children:`loadByUsername(username)`}),`, а также нормализацию и проверку полей (`,c.jsx(t.code,{children:`CmsVerification.normalizeEmail`}),`, `,c.jsx(t.code,{children:`normalizeName`}),`, `,c.jsx(t.code,{children:`normalizePhone`}),`, `,c.jsx(t.code,{children:`normalizeMetadata`}),`, `,c.jsx(t.code,{children:`normalizeOptionalText`}),`) при создании и обновлении.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Роли и агрегированные права доступа`}),` — наследует `,c.jsx(t.code,{children:`hasRole()`}),`, `,c.jsx(t.code,{children:`getRoleItems()`}),`, `,c.jsx(t.code,{children:`getRoleData()`}),`, `,c.jsx(t.code,{children:`hasPermission()`}),`, `,c.jsx(t.code,{children:`hasAnyPermission()`}),`, `,c.jsx(t.code,{children:`hasAllPermissions()`}),`, `,c.jsx(t.code,{children:`getPermissionItems()`}),`, `,c.jsx(t.code,{children:`getPermissionData()`}),` и асинхронный `,c.jsx(t.code,{children:`toJSON()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сужение типов геттеров`}),` — уточняет возвращаемые типы всех публичных полей профиля, контактов, подтверждения, статуса, метаданных, источника создания, системного статуса и временных меток внутри проверки `,c.jsx(t.code,{children:`if (item.hasId())`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.h3,{id:`new-cmsuseritem`,children:c.jsx(t.code,{children:`new CmsUserItem`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует обёртку сущности пользователя, привязанную к таблице `,c.jsx(t.code,{children:`users`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<CmsUser>`}),` — необязательный доверенный частичный или полный снимок записи пользователя (может включать `,c.jsx(t.code,{children:`passwordHash`}),` для сохранения или проверки в наследниках).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (по умолчанию `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsUserItem`}),` — экземпляр обёртки сущности.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsUserItem } from '@dxtmisha/cms-api'

const user = new CmsUserItem()
await user.loadByEmail('admin@example.com')

if (user.hasId()) {
  const isActive = user.isActive()
  const canEditUsers = await user.hasPermission('users:update')
  const json = await user.toJSON()
}
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`геттеры-профиля-и-статуса`,children:`Геттеры профиля и статуса`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isActive(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если `,c.jsx(t.code,{children:`getStatus() === CmsUserStatus.active`}),` и `,c.jsx(t.code,{children:`getSystemStatus() === CmsSystemStatus.active`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasPassword(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если в локальном снимке пользователя сохранён непустой `,c.jsx(t.code,{children:`passwordHash`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAvatar(): string | null | undefined`}),` — возвращает ссылку или идентификатор файла аватара из локального снимка.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBio(): string | null | undefined`}),` — возвращает описание профиля или должность пользователя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEmail(): string | undefined`}),` — возвращает адрес электронной почты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEmailVerifiedAt(): Date | null | undefined`}),` — возвращает дату подтверждения электронной почты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFirstName(): string | undefined`}),` — возвращает имя пользователя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastLoginAt(): Date | null | undefined`}),` — возвращает дату последнего входа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastName(): string | null | undefined`}),` — возвращает фамилию пользователя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMetadata(): CmsUserMetadata | undefined`}),` — возвращает поверхностную копию объекта `,c.jsx(t.code,{children:`metadata`}),` пользователя при его наличии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMiddleName(): string | null | undefined`}),` — возвращает отчество или второе имя пользователя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPhone(): string | null | undefined`}),` — возвращает нормализованный номер телефона в формате цифр E.164 без `,c.jsx(t.code,{children:`+`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPhoneVerifiedAt(): Date | null | undefined`}),` — возвращает дату подтверждения телефона.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatus(): CmsUserStatus | undefined`}),` — возвращает статус учётной записи (`,c.jsx(t.code,{children:`active`}),`, `,c.jsx(t.code,{children:`invited`}),`, `,c.jsx(t.code,{children:`blocked`}),`, `,c.jsx(t.code,{children:`suspended`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTwoFactorEnabled(): boolean | undefined`}),` — возвращает признак включённой двухфакторной аутентификации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUsername(): string | null | undefined`}),` — возвращает уникальный логин пользователя.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`публичный-снимок-и-поиск`,children:`Публичный снимок и поиск`}),`
`,c.jsx(t.h4,{id:`getdata`,children:c.jsx(t.code,{children:`getData`})}),`
`,c.jsxs(t.p,{children:[`Возвращает поверхностную копию публичной записи (`,c.jsx(t.code,{children:`CmsUserPublic`}),`) без `,c.jsx(t.code,{children:`passwordHash`}),` и с клонированным объектом `,c.jsx(t.code,{children:`metadata`}),`, либо `,c.jsx(t.code,{children:`undefined`}),` при пустом снимке.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsUserPublic | undefined`}),` — публичный снимок пользователя без `,c.jsx(t.code,{children:`passwordHash`}),` или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const publicUser = user.getData()
`})}),`
`,c.jsx(t.h4,{id:`setavatar`,children:c.jsx(t.code,{children:`setAvatar`})}),`
`,c.jsxs(t.p,{children:[`Загружает и сохраняет файл аватара пользователя через `,c.jsx(t.code,{children:`CmsFile.add(file, group)`}),` (группа по умолчанию `,c.jsx(t.code,{children:`'user:avatar'`}),`) и записывает полученную ссылку или идентификатор в локальный снимок и несохранённые изменения. При замене на новый идентификатор или очистке через `,c.jsx(t.code,{children:`null`}),` автоматически удаляет прежний файл через `,c.jsx(t.code,{children:`CmsFile.remove()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file?: CmsFileValue | null`}),` — файл аватара (`,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`Blob`}),`, бинарный буфер, путь/base64 или объект), `,c.jsx(t.code,{children:`null`}),` для удаления аватара или `,c.jsx(t.code,{children:`undefined`}),` для пропуска.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group: string | null = 'user:avatar'`}),` — необязательная логическая группа файла, передаваемая в `,c.jsx(t.code,{children:`CmsFile`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — текущий экземпляр `,c.jsx(t.code,{children:`CmsUserItem`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await user.setAvatar(avatarBlob)
await user.save()

// Удаление аватара
await user.setAvatar(null)
await user.save()
`})}),`
`,c.jsx(t.h4,{id:`setdata`,children:c.jsx(t.code,{children:`setData`})}),`
`,c.jsxs(t.p,{children:[`Обновляет локальный снимок и фиксирует изменённые поля, объединяя разрешённые частичные поля `,c.jsx(t.code,{children:`CmsUser`}),` (включая необязательный `,c.jsx(t.code,{children:`passwordHash`}),` для сохранения в БД) и отфильтровывая запрещённые колонки и ключи прототипа.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<CmsUser>`}),` — частичные или полные поля пользователя для обновления.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — текущий экземпляр `,c.jsx(t.code,{children:`CmsUserItem`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await user
  .setData({ email: 'new@example.com', firstName: 'Alex' })
  .save()
`})}),`
`,c.jsx(t.h4,{id:`loadbyemail`,children:c.jsx(t.code,{children:`loadByEmail`})}),`
`,c.jsxs(t.p,{children:[`Нормализует и проверяет `,c.jsx(t.code,{children:`email`}),` (без выброса исключения при неверном формате) и загружает найденную запись пользователя из PostgreSQL в локальный снимок. При пустом или некорректном `,c.jsx(t.code,{children:`email`}),` сбрасывает снимок без обращения к БД.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`email: string`}),` — адрес электронной почты пользователя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — текущий экземпляр `,c.jsx(t.code,{children:`CmsUserItem`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await user.loadByEmail('  ALICE@Example.com  ')
`})}),`
`,c.jsx(t.h4,{id:`loadbyusername`,children:c.jsx(t.code,{children:`loadByUsername`})}),`
`,c.jsxs(t.p,{children:[`Нормализует `,c.jsx(t.code,{children:`username`}),` через `,c.jsx(t.code,{children:`CmsVerification.normalizeOptionalText`}),` и загружает найденную запись пользователя из PostgreSQL в локальный снимок. При пустом или состоящем из пробелов значении сбрасывает снимок без обращения к БД.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`username: string`}),` — уникальный логин пользователя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — текущий экземпляр `,c.jsx(t.code,{children:`CmsUserItem`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await user.loadByUsername('alice')
`})}),`
`,c.jsx(t.h4,{id:`setpassword`,children:c.jsx(t.code,{children:`setPassword`})}),`
`,c.jsxs(t.p,{children:[`Хэширует пароль в открытом виде через `,c.jsx(t.code,{children:`CmsPassword.hash(password)`}),` и сохраняет полученный `,c.jsx(t.code,{children:`passwordHash`}),` в локальном снимке и несохранённых изменениях для записи в БД.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`password: string`}),` — непустой пароль в открытом виде для хэширования.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — текущий экземпляр `,c.jsx(t.code,{children:`CmsUserItem`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await user.setPassword('SecretPass123!')
await user.save()
`})}),`
`,c.jsx(t.h4,{id:`verifypassword`,children:c.jsx(t.code,{children:`verifyPassword`})}),`
`,c.jsxs(t.p,{children:[`Проверяет соответствие переданного пароля сохранённому в локальном снимке `,c.jsx(t.code,{children:`passwordHash`}),` с помощью `,c.jsx(t.code,{children:`CmsPassword.verify()`}),`. Безопасно возвращает `,c.jsx(t.code,{children:`false`}),`, если хэш не задан или ввод некорректен.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`password?: unknown`}),` — проверяемый пароль.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, если пароль соответствует хэшу, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const isValid = await user.verifyPassword('SecretPass123!')
`})}),`
`,c.jsx(t.h3,{id:`поиск-по-телефону`,children:`Поиск по телефону`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loadByPhone(phone: string): Promise<this>`}),` — Загружает пользователя по нормализованному международному номеру (цифры E.164 без `,c.jsx(t.code,{children:`+`}),`) в локальный снимок.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`унаследованный-api`,children:`Унаследованный API`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Идентификация и статус`}),`: `,c.jsx(t.code,{children:`hasId()`}),`, `,c.jsx(t.code,{children:`getId()`}),`, `,c.jsx(t.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(t.code,{children:`getCreatedOriginItem()`}),`, `,c.jsx(t.code,{children:`getCreatedOriginData()`}),`, `,c.jsx(t.code,{children:`getSystemStatus()`}),`, `,c.jsx(t.code,{children:`getCreatedAt()`}),`, `,c.jsx(t.code,{children:`getUpdatedAt()`}),`, `,c.jsx(t.code,{children:`activate()`}),`, `,c.jsx(t.code,{children:`block()`}),`, `,c.jsx(t.code,{children:`softDelete()`}),`, `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Операции с БД`}),`: `,c.jsx(t.code,{children:`load(id)`}),`, `,c.jsx(t.code,{children:`reload()`}),`, `,c.jsx(t.code,{children:`existsInDatabase()`}),`, `,c.jsx(t.code,{children:`create()`}),`, `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Построители данных`}),`: `,c.jsx(t.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(t.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Роли и права доступа`}),`: `,c.jsx(t.code,{children:`hasRole(roleCode)`}),`, `,c.jsx(t.code,{children:`getRoleItems()`}),`, `,c.jsx(t.code,{children:`getRoleData()`}),`, `,c.jsx(t.code,{children:`hasPermission(code)`}),`, `,c.jsx(t.code,{children:`hasAnyPermission(codes)`}),`, `,c.jsx(t.code,{children:`hasAllPermissions(codes)`}),`, `,c.jsx(t.code,{children:`getPermissionItems()`}),`, `,c.jsx(t.code,{children:`getPermissionData()`}),`, `,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};