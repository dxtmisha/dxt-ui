// @vitest-environment jsdom
import { createApp, defineComponent, h, nextTick, ref } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ComponentStorage } from '@dxtmisha/functional'
import { GlobalServer, Translate, TRANSLATE_GLOBAL_PREFIX } from '@dxtmisha/functional-basic'

const mockIsUserAuthenticated = ref(false)
const mockLoginLoading = ref(false)
const mockLoginAuth = vi.fn()
const mockPasswordResetLoading = ref(false)
const mockRequestPasswordReset = vi.fn()
const mockVerifyPasswordReset = vi.fn()
const mockConfirmPasswordReset = vi.fn()

vi.mock('../../../composables/useCmsUser', () => ({
  useCmsUser: () => ({
    isUserAuthenticated: mockIsUserAuthenticated
  })
}))

vi.mock('../../../composables/useCmsAuth', () => ({
  useCmsAuth: () => ({
    authLoginLoading: mockLoginLoading,
    loginAuth: mockLoginAuth
  })
}))

vi.mock('../../../composables/useCmsPasswordReset', () => ({
  useCmsPasswordReset: () => ({
    passwordResetLoading: mockPasswordResetLoading,
    passwordResetRequestLoading: mockPasswordResetLoading,
    passwordResetVerifyLoading: mockPasswordResetLoading,
    passwordResetConfirmLoading: mockPasswordResetLoading,
    requestPasswordReset: mockRequestPasswordReset,
    verifyPasswordReset: mockVerifyPasswordReset,
    confirmPasswordReset: mockConfirmPasswordReset
  })
}))

import translateEn from '../../../media/translate/translate-en'

import { CmsGlobalKey } from '../../../types/cmsInitTypes'
import { CmsAuthorizationMode } from '../types'
import CmsAuthorization from '../CmsAuthorization.vue'

const cleanups: Array<() => void> = []

function registerStubComponents(): void {
  ComponentStorage.addList([
    {
      name: 'form',
      component: defineComponent({
        emits: ['submit'],
        setup(_props, { emit, slots }) {
          return () => h('form', { onSubmit: (event: SubmitEvent) => emit('submit', event) }, slots.default?.())
        }
      })
    },
    {
      name: 'section',
      component: defineComponent({
        props: ['label', 'description'],
        setup(sectionProps, { slots }) {
          return () => h('section', [
            h('h2', { class: 'test-section-title' }, sectionProps.label),
            slots.default?.()
          ])
        }
      })
    },
    {
      name: 'block',
      component: defineComponent({
        setup(_props, { slots }) {
          return () => h('div', { class: 'test-block' }, slots.default?.())
        }
      })
    },
    {
      name: 'motion-axis',
      component: defineComponent({
        props: ['selected', 'axis', 'direction', 'animationHeight'],
        setup(axisProps, { slots }) {
          return () => h('div', {
            'class': 'test-motion-axis',
            'data-selected': axisProps.selected
          }, slots[axisProps.selected]?.())
        }
      })
    },
    {
      name: 'segment-control',
      component: defineComponent({
        props: ['selected', 'list'],
        setup() {
          return () => h('div', { class: 'test-segment-control' })
        }
      })
    },
    {
      name: 'input',
      component: defineComponent({
        props: ['modelValue', 'name', 'type', 'label'],
        setup(inputProps) {
          return () => h('input', {
            name: inputProps.name,
            type: inputProps.type,
            value: inputProps.modelValue
          })
        }
      })
    },
    {
      name: 'input-phone',
      component: defineComponent({
        props: ['modelValue', 'name'],
        setup(inputProps) {
          return () => h('input', { name: inputProps.name, value: inputProps.modelValue })
        }
      })
    },
    {
      name: 'input-code',
      component: defineComponent({
        props: ['modelValue', 'name'],
        setup(inputProps) {
          return () => h('input', { name: inputProps.name, value: inputProps.modelValue })
        }
      })
    },
    {
      name: 'button',
      component: defineComponent({
        props: ['type', 'label', 'loading'],
        setup(buttonProps) {
          return () => h('button', { type: buttonProps.type }, buttonProps.label)
        }
      })
    },
    {
      name: 'button-outline',
      component: defineComponent({
        props: ['type', 'label', 'disabled'],
        setup(buttonProps) {
          return () => h('button', { type: buttonProps.type, disabled: buttonProps.disabled }, buttonProps.label)
        }
      })
    },
    {
      name: 'link',
      component: defineComponent({
        props: ['label', 'disabled'],
        emits: ['click'],
        setup(linkProps, { emit }) {
          return () => h('a', {
            role: 'button',
            onClick: () => emit('click')
          }, linkProps.label)
        }
      })
    },
    {
      name: 'alert-warning',
      component: defineComponent({
        props: ['label'],
        setup(alertProps) {
          return () => h('div', { class: 'test-alert-warning' }, alertProps.label)
        }
      })
    },
    {
      name: 'alert-error',
      component: defineComponent({
        props: ['label'],
        setup(alertProps) {
          return () => h('div', { class: 'test-alert-error' }, alertProps.label)
        }
      })
    },
    {
      name: 'alert-info',
      component: defineComponent({
        props: ['label'],
        setup(alertProps) {
          return () => h('div', { class: 'test-alert-info' }, alertProps.label)
        }
      })
    },
    {
      name: 'alert-success',
      component: defineComponent({
        props: ['label'],
        setup(alertProps) {
          return () => h('div', { class: 'test-alert-success' }, alertProps.label)
        }
      })
    }
  ])
}

function mountAuthorization(options?: {
  mode?: CmsAuthorizationMode
  onUpdateMode?: (mode: CmsAuthorizationMode) => void
  onPasswordResetSuccess?: () => void
}) {
  const host = document.createElement('div')
  document.body.appendChild(host)
  const modeRef = ref<CmsAuthorizationMode | undefined>(options?.mode)

  const app = createApp({
    render() {
      return h(CmsAuthorization, {
        'mode': modeRef.value,
        'onUpdate:mode': options?.onUpdateMode,
        'onPassword-reset-success': options?.onPasswordResetSuccess
      })
    }
  })

  app.mount(host)
  cleanups.push(() => {
    app.unmount()
    host.remove()
  })

  return { host, modeRef }
}

describe('CmsAuthorization', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockIsUserAuthenticated.value = false
    mockLoginLoading.value = false
    mockPasswordResetLoading.value = false
    Translate.addSyncByLocation({
      [TRANSLATE_GLOBAL_PREFIX]: translateEn
    })
    registerStubComponents()
  })

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
    vi.restoreAllMocks()
  })

  it('switches between authorization and password reset forms via motion-axis', async () => {
    const onUpdateMode = vi.fn()
    const { host } = mountAuthorization({ onUpdateMode })

    expect(host.querySelector('.test-motion-axis')?.getAttribute('data-selected')).toBe(CmsAuthorizationMode.authorization)
    expect(host.querySelector('input[name="identifier"]')).not.toBeNull()

    const forgotLink = host.querySelector<HTMLAnchorElement>('.cms-authorization-form__password-reset')!
    forgotLink.click()
    await nextTick()

    expect(host.querySelector('.test-motion-axis')?.getAttribute('data-selected')).toBe(CmsAuthorizationMode.passwordReset)
    expect(host.querySelector('input[name="email"]')).not.toBeNull()
    expect(onUpdateMode).toHaveBeenCalledWith(CmsAuthorizationMode.passwordReset)

    const backLink = host.querySelector<HTMLAnchorElement>('.cms-password-reset-form__back')!
    backLink.click()
    await nextTick()

    expect(host.querySelector('.test-motion-axis')?.getAttribute('data-selected')).toBe(CmsAuthorizationMode.authorization)
    expect(host.querySelector('input[name="identifier"]')).not.toBeNull()
    expect(onUpdateMode).toHaveBeenCalledWith(CmsAuthorizationMode.authorization)
  })

  it('respects the mode prop and reacts to external mode changes', async () => {
    const { host, modeRef } = mountAuthorization({ mode: CmsAuthorizationMode.passwordReset })

    expect(host.querySelector('.test-motion-axis')?.getAttribute('data-selected')).toBe(CmsAuthorizationMode.passwordReset)

    modeRef.value = CmsAuthorizationMode.authorization
    await nextTick()

    expect(host.querySelector('.test-motion-axis')?.getAttribute('data-selected')).toBe(CmsAuthorizationMode.authorization)
  })

  it('renders CmsAuthenticatedWarning when the user is already authenticated', () => {
    mockIsUserAuthenticated.value = true

    const { host } = mountAuthorization()

    expect(host.querySelector('.test-motion-axis')).toBeNull()
    expect(host.querySelector('.test-alert-warning')?.textContent).toBe(translateEn['cms-auth-already_authenticated'])
  })

  it('falls back to authorization mode when password reset is disabled in GlobalServer', () => {
    vi.spyOn(GlobalServer, 'get').mockImplementation((name: string, defaultValue?: unknown) => {
      if (name === CmsGlobalKey.passwordReset) {
        return false
      }

      return defaultValue as never
    })

    const { host } = mountAuthorization({ mode: CmsAuthorizationMode.passwordReset })

    expect(host.querySelector('.test-motion-axis')?.getAttribute('data-selected')).toBe(CmsAuthorizationMode.authorization)
    expect(host.querySelector('.cms-authorization-form__password-reset')).toBeNull()
  })
})
