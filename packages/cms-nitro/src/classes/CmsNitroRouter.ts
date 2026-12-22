import { H3 } from 'nitro/h3'

import { CmsNitroBasePathAbstract } from './abstract/CmsNitroBasePathAbstract'
import { createCmsAuthLoginHandler } from '../functions/api/auth/createCmsAuthLoginHandler'
import { createCmsAuthLogoutAllHandler } from '../functions/api/auth/createCmsAuthLogoutAllHandler'
import { createCmsAuthLogoutHandler } from '../functions/api/auth/createCmsAuthLogoutHandler'
import { createCmsAuthMeHandler } from '../functions/api/auth/createCmsAuthMeHandler'
import { createCmsAuthPasswordResetConfirmHandler } from '../functions/api/auth/createCmsAuthPasswordResetConfirmHandler'
import { createCmsAuthPasswordResetRequestHandler } from '../functions/api/auth/createCmsAuthPasswordResetRequestHandler'
import { createCmsAuthPasswordResetVerifyHandler } from '../functions/api/auth/createCmsAuthPasswordResetVerifyHandler'
import { createCmsAuthSessionListHandler } from '../functions/api/auth/createCmsAuthSessionListHandler'
import { createCmsAuthSessionRevokeHandler } from '../functions/api/auth/createCmsAuthSessionRevokeHandler'
import { createCmsCreatedOriginCreateHandler } from '../functions/api/createdOrigin/createCmsCreatedOriginCreateHandler'
import { createCmsCreatedOriginDeleteHandler } from '../functions/api/createdOrigin/createCmsCreatedOriginDeleteHandler'
import { createCmsCreatedOriginGetHandler } from '../functions/api/createdOrigin/createCmsCreatedOriginGetHandler'
import { createCmsCreatedOriginListHandler } from '../functions/api/createdOrigin/createCmsCreatedOriginListHandler'
import { createCmsCreatedOriginUpdateHandler } from '../functions/api/createdOrigin/createCmsCreatedOriginUpdateHandler'
import { createCmsPermissionCreateHandler } from '../functions/api/permission/createCmsPermissionCreateHandler'
import { createCmsPermissionDeleteHandler } from '../functions/api/permission/createCmsPermissionDeleteHandler'
import { createCmsPermissionGetHandler } from '../functions/api/permission/createCmsPermissionGetHandler'
import { createCmsPermissionListHandler } from '../functions/api/permission/createCmsPermissionListHandler'
import { createCmsPermissionUpdateHandler } from '../functions/api/permission/createCmsPermissionUpdateHandler'
import { createCmsRoleCreateHandler } from '../functions/api/role/createCmsRoleCreateHandler'
import { createCmsRoleDeleteHandler } from '../functions/api/role/createCmsRoleDeleteHandler'
import { createCmsRoleGetHandler } from '../functions/api/role/createCmsRoleGetHandler'
import { createCmsRoleListHandler } from '../functions/api/role/createCmsRoleListHandler'
import { createCmsRoleUpdateHandler } from '../functions/api/role/createCmsRoleUpdateHandler'
import type {
  CmsNitroAuthHandlerOptions,
  CmsNitroRouterOptions
} from '../types/cmsNitroTypes'

/**
 * Builds and mounts the standalone H3 router containing all CMS API endpoints
 * under the configured `basePath`.
 *
 * Создаёт и монтирует отдельный H3-роутер со всеми API-точками CMS
 * по заданному `basePath`.
 */
export class CmsNitroRouter extends CmsNitroBasePathAbstract {
  /** Internal CMS H3 sub-application holding route handlers / Внутреннее H3-приложение с обработчиками маршрутов CMS */
  protected readonly app: H3

  /** Root H3 router with the CMS sub-application mounted at `basePath` / Корневой H3-роутер со смонтированным приложением CMS по `basePath` */
  protected readonly router: H3

  /** Whether routes have already been registered and mounted / Флаг выполненной регистрации и монтирования маршрутов */
  protected initialized = false

  /** Optional authentication handler configuration / Необязательная конфигурация обработчиков аутентификации */
  protected readonly authOptions: CmsNitroAuthHandlerOptions

  /**
   * Initializes the CMS Nitro router builder.
   *
   * Инициализирует конструктор роутера CMS для Nitro.
   * @param options Router configuration / Конфигурация роутера
   */
  constructor(options: CmsNitroRouterOptions = {}) {
    super(options)
    this.app = new H3()
    this.router = new H3()
    this.authOptions = {
      ...(options.authConfig !== undefined ? { authConfig: options.authConfig } : {}),
      ...(options.databaseInstance !== undefined ? { databaseInstance: options.databaseInstance } : {})
    }
  }

  /**
   * Checks whether routes have already been registered and mounted.
   *
   * Проверяет, были ли уже зарегистрированы и смонтированы маршруты.
   * @returns True if `init()` has already run / True, если `init()` уже выполнялся
   */
  isInitialized(): boolean {
    return this.initialized
  }

  /**
   * Returns the internal CMS H3 sub-application before mounting.
   *
   * Возвращает внутреннее H3-приложение CMS до монтирования.
   * @returns Internal H3 application instance / Внутренний экземпляр H3
   */
  getApp(): H3 {
    return this.app
  }

  /**
   * Returns the root H3 router instance.
   *
   * Возвращает корневой экземпляр H3-роутера.
   * @returns Root H3 router instance / Корневой экземпляр H3-роутера
   */
  getRouter(): H3 {
    return this.router
  }

  /**
   * Registers CMS API routes, mounts the CMS sub-application at `basePath`, and returns the root H3 router.
   * Safe to call multiple times: subsequent calls return the already initialized router without duplicating routes.
   *
   * Регистрирует API-маршруты CMS, монтирует приложение CMS по `basePath` и возвращает корневой H3-роутер.
   * Повторные вызовы безопасны и возвращают уже инициализированный роутер без дублирования маршрутов.
   * @returns Configured H3 router instance / Настроенный экземпляр H3-роутера
   */
  init(): H3 {
    if (!this.initialized) {
      this
        .registerRoutes()
        .mountRouter()

      this.initialized = true
    }

    return this.router
  }

  /**
   * Mounts the CMS H3 sub-application on the root router under `basePath`.
   *
   * Монтирует H3-приложение CMS на корневой роутер по префиксу `basePath`.
   * @returns Current router builder instance / Текущий экземпляр конструктора роутера
   */
  protected mountRouter(): this {
    this.router.mount(this.basePath || '/', this.app)

    return this
  }

  /**
   * Registers all CMS API route handlers on the internal H3 sub-application.
   *
   * Регистрирует все обработчики API-маршрутов CMS во внутреннем H3-приложении.
   * @returns Current router builder instance / Текущий экземпляр конструктора роутера
   */
  protected registerRoutes(): this {
    this.app.post('/auth/login', createCmsAuthLoginHandler(this.authOptions))
    this.app.post('/auth/logout', createCmsAuthLogoutHandler(this.authOptions))
    this.app.post('/auth/logout-all', createCmsAuthLogoutAllHandler(this.authOptions))
    this.app.get('/auth/me', createCmsAuthMeHandler(this.authOptions))
    this.app.post('/auth/password-reset/request', createCmsAuthPasswordResetRequestHandler(this.authOptions))
    this.app.post('/auth/password-reset/verify', createCmsAuthPasswordResetVerifyHandler(this.authOptions))
    this.app.post('/auth/password-reset/confirm', createCmsAuthPasswordResetConfirmHandler(this.authOptions))
    this.app.get('/auth/sessions', createCmsAuthSessionListHandler(this.authOptions))
    this.app.post('/auth/sessions/revoke', createCmsAuthSessionRevokeHandler(this.authOptions))
    this.app.delete('/auth/sessions/:sessionId', createCmsAuthSessionRevokeHandler(this.authOptions))

    this.app.get('/created-origins', createCmsCreatedOriginListHandler(this.authOptions))
    this.app.get('/created-origins/:id', createCmsCreatedOriginGetHandler(this.authOptions))
    this.app.post('/created-origins', createCmsCreatedOriginCreateHandler(this.authOptions))
    this.app.put('/created-origins/:id', createCmsCreatedOriginUpdateHandler(this.authOptions))
    this.app.patch('/created-origins/:id', createCmsCreatedOriginUpdateHandler(this.authOptions))
    this.app.delete('/created-origins/:id', createCmsCreatedOriginDeleteHandler(this.authOptions))

    this.app.get('/permissions', createCmsPermissionListHandler(this.authOptions))
    this.app.get('/permissions/:id', createCmsPermissionGetHandler(this.authOptions))
    this.app.post('/permissions', createCmsPermissionCreateHandler(this.authOptions))
    this.app.put('/permissions/:id', createCmsPermissionUpdateHandler(this.authOptions))
    this.app.patch('/permissions/:id', createCmsPermissionUpdateHandler(this.authOptions))
    this.app.delete('/permissions/:id', createCmsPermissionDeleteHandler(this.authOptions))

    this.app.get('/roles', createCmsRoleListHandler(this.authOptions))
    this.app.get('/roles/:id', createCmsRoleGetHandler(this.authOptions))
    this.app.post('/roles', createCmsRoleCreateHandler(this.authOptions))
    this.app.put('/roles/:id', createCmsRoleUpdateHandler(this.authOptions))
    this.app.patch('/roles/:id', createCmsRoleUpdateHandler(this.authOptions))
    this.app.delete('/roles/:id', createCmsRoleDeleteHandler(this.authOptions))

    return this
  }
}
