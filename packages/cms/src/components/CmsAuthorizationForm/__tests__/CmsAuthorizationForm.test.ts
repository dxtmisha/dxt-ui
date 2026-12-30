// @vitest-environment jsdom
import { createApp, defineComponent, h, nextTick, ref } from 'vue'
import { ComponentStorage } from '@dxtmisha/functional'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const mockLoginAuth = vi.fn()
const mockLoginLoading = ref(false)
const mockIsUserAuthenticated = ref(false)

vi.mock('../../../composables/useCmsAuth', () => ({
  useCmsAuth: () => ({
    authLoginLoading: mockLoginLoading,
    loginAuth: mockLoginAuth
  })
}))

vi.mock('../../../composables/useCmsUser', () => ({
  useCmsUser: () => ({
    isUserAuthenticated: mockIsUserAuthenticated
  })
}))

import { GlobalServer } from '@dxtmisha/functional-basic'
import { CmsGlobalKey } from '../../../types/cmsInitTypes'
import { cmsComponentBasicList } from '../../../media/components/cmsComponentBasicList'
import { cmsComponentList } from '../../../media/components/cmsComponentList'

import CmsAuthorizationForm from '../CmsAuthorizationForm.vue'

function clearComponentStorage(): void {
  ;(ComponentStorage.getItem() as unknown as { items: Map<string, unknown> }).items.clear()
}

const cleanups: Array<() => void> = []

function mountForm(props: Record<string, unknown> = {}) {
  const host = document.createElement('div')
  document.body.appendChild(host)
  const emittedSuccess: unknown[] = []
  const emittedError: unknown[] = []
  const onPasswordReset = vi.fn()

  const app = createApp({
    render: () => h(CmsAuthorizationForm, {
      ...props,
      'onSuccess': (data: unknown) => emittedSuccess.push(data),
      'onError': (error: unknown) => emittedError.push(error),
      'onPassword-reset': onPasswordReset
    })
  })

  app.mount(host)
  cleanups.push(() => {
    app.unmount()
    host.remove()
  })

  return { host, emittedSuccess, emittedError, onPasswordReset }
}

describe('CmsAuthorizationForm', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockLoginLoading.value = false
    mockIsUserAuthenticated.value = false
    clearComponentStorage()

    ComponentStorage.addList([
      {
        name: 'block',
        component: defineComponent({
          setup(_props, { slots }) {
            return () => h('div', slots.default?.())
          }
        })
      },
      {
        name: 'section',
        component: defineComponent({
          props: ['label', 'description'],
          setup(sectionProps, { slots }) {
            return () => h('section', [
              sectionProps.label ? h('h2', sectionProps.label) : null,
              sectionProps.description ? h('p', sectionProps.description) : null,
              slots.default?.()
            ])
          }
        })
      },
      {
        name: 'form',
        component: defineComponent({
          emits: ['submit'],
          setup(_props, { emit, slots }) {
            return () => h(
              'form',
              { onSubmit: (event: SubmitEvent) => emit('submit', event) },
              [slots.header?.(), slots.default?.(), slots.footer?.()]
            )
          }
        })
      },
      {
        name: 'header-h2',
        component: defineComponent({
          props: ['label'],
          setup(headerProps) {
            return () => h('h2', headerProps.label)
          }
        })
      },
      {
        name: 'input',
        component: defineComponent({
          props: ['modelValue', 'name', 'type', 'label', 'autocomplete', 'required', 'disabled'],
          emits: ['update:modelValue'],
          setup(inputProps, { emit, expose }) {
            const inputElement = ref<HTMLInputElement | null>(null)
            expose({
              toFocus: () => inputElement.value?.focus()
            })

            return () => h('input', {
              ref: inputElement,
              name: inputProps.name,
              type: inputProps.type,
              value: inputProps.modelValue,
              disabled: inputProps.disabled,
              onInput: (event: Event) => emit('update:modelValue', (event.target as HTMLInputElement).value)
            })
          }
        })
      },
      {
        name: 'link',
        component: defineComponent({
          props: ['label', 'disabled'],
          setup(linkProps) {
            return () => h('a', {
              'role': 'button',
              'aria-disabled': linkProps.disabled,
              'class': 'test-link'
            }, linkProps.label)
          }
        })
      },
      {
        name: 'button',
        component: defineComponent({
          props: ['type', 'label', 'loading', 'disabled'],
          setup(buttonProps) {
            return () => h('button', {
              type: buttonProps.type,
              disabled: buttonProps.disabled
            }, buttonProps.label)
          }
        })
      },
      {
        name: 'alert-error',
        component: defineComponent({
          props: ['label', 'palette', 'role'],
          setup(alertProps) {
            return () => h('div', {
              'role': alertProps.role,
              'data-palette': alertProps.palette,
              'class': 'test-alert'
            }, alertProps.label)
          }
        })
      },
      {
        name: 'alert-warning',
        component: defineComponent({
          props: ['label', 'palette', 'role'],
          setup(alertProps) {
            return () => h('div', {
              'role': alertProps.role,
              'data-palette': alertProps.palette,
              'class': 'test-alert-warning'
            }, alertProps.label)
          }
        })
      }
    ])
  })

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
    clearComponentStorage()
  })

  it('submits trimmed identifier and password and clears password on success', async () => {
    const sessionData = { user: { id: 1, email: 'admin@example.com' }, session: { id: 10 } }
    mockLoginAuth.mockResolvedValueOnce({ status: 'success', ...sessionData })

    const { host } = mountForm()
    const identifierInput = host.querySelector<HTMLInputElement>('input[name="identifier"]')!
    const passwordInput = host.querySelector<HTMLInputElement>('input[name="password"]')!
    const form = host.querySelector('form')!

    identifierInput.value = '  admin@example.com  '
    identifierInput.dispatchEvent(new Event('input'))
    passwordInput.value = 'secret123'
    passwordInput.dispatchEvent(new Event('input'))
    await nextTick()

    form.dispatchEvent(new Event('submit', { cancelable: true }))
    await Promise.resolve()
    await nextTick()

    expect(mockLoginAuth).toHaveBeenCalledWith({
      identifier: 'admin@example.com',
      password: 'secret123'
    })
    expect(passwordInput.value).toBe('')
  })

  it('shows error alert on failed login without passing appearance props from template', async () => {
    const errorResponse = { status: 'error', code: 'invalidCredentials', message: 'Invalid identifier or password.' }
    mockLoginAuth.mockResolvedValueOnce(errorResponse)

    const { host } = mountForm()
    const identifierInput = host.querySelector<HTMLInputElement>('input[name="identifier"]')!
    const passwordInput = host.querySelector<HTMLInputElement>('input[name="password"]')!
    const form = host.querySelector('form')!

    identifierInput.value = 'admin@example.com'
    identifierInput.dispatchEvent(new Event('input'))
    passwordInput.value = 'wrong'
    passwordInput.dispatchEvent(new Event('input'))
    await nextTick()

    form.dispatchEvent(new Event('submit', { cancelable: true }))
    await Promise.resolve()
    await nextTick()

    const alert = host.querySelector('.test-alert')
    expect(alert).not.toBeNull()
    expect(alert?.getAttribute('role')).toBe('alert')
    expect(alert?.getAttribute('data-palette')).toBeNull()
  })

  it('does not submit and focuses the first empty field', async () => {
    const { host } = mountForm()
    const identifierInput = host.querySelector<HTMLInputElement>('input[name="identifier"]')!
    const passwordInput = host.querySelector<HTMLInputElement>('input[name="password"]')!
    const form = host.querySelector('form')!

    form.dispatchEvent(new Event('submit', { cancelable: true }))
    await nextTick()

    expect(mockLoginAuth).not.toHaveBeenCalled()
    expect(document.activeElement).toBe(identifierInput)

    identifierInput.value = 'admin@example.com'
    identifierInput.dispatchEvent(new Event('input'))
    await nextTick()

    form.dispatchEvent(new Event('submit', { cancelable: true }))
    await nextTick()

    expect(mockLoginAuth).not.toHaveBeenCalled()
    expect(document.activeElement).toBe(passwordInput)
  })

  it('respects form checkValidity and input toFocus through ComponentStorageOutlet', async () => {
    const checkValidityMock = vi.fn(() => false)
    const toFocusMock = vi.fn()

    ComponentStorage.add('form', defineComponent({
      emits: ['submit'],
      setup(_props, { emit, expose, slots }) {
        expose({ checkValidity: checkValidityMock })
        return () => h(
          'form',
          { onSubmit: (event: SubmitEvent) => emit('submit', event) },
          [slots.header?.(), slots.default?.(), slots.footer?.()]
        )
      }
    }))

    ComponentStorage.add('input', defineComponent({
      props: ['modelValue', 'name', 'type', 'label', 'autocomplete', 'required', 'disabled'],
      emits: ['update:modelValue'],
      setup(inputProps, { expose }) {
        expose({ toFocus: toFocusMock })
        return () => h('div', [
          h('input', {
            name: inputProps.name,
            type: inputProps.type,
            value: inputProps.modelValue
          })
        ])
      }
    }))

    const { host } = mountForm()
    const form = host.querySelector('form')!

    form.dispatchEvent(new Event('submit', { cancelable: true }))
    await nextTick()

    expect(checkValidityMock).toHaveBeenCalledTimes(1)
    expect(toFocusMock).toHaveBeenCalledTimes(1)
    expect(mockLoginAuth).not.toHaveBeenCalled()

    checkValidityMock.mockReturnValue(true)
    form.dispatchEvent(new Event('submit', { cancelable: true }))
    await nextTick()

    expect(toFocusMock).toHaveBeenCalledTimes(2)
    expect(mockLoginAuth).not.toHaveBeenCalled()
  })

  it('keeps cmsComponentBasicList pure without props and registers alert-error and alert-warning in cmsComponentList', () => {
    for (const item of cmsComponentBasicList) {
      expect(item.props).toBeUndefined()
    }

    const alertErrorEntry = cmsComponentList.find(item => item.name === 'alert-error')
    expect(alertErrorEntry).toBeDefined()
    expect(alertErrorEntry?.props).toEqual({ palette: 'red' })

    const alertWarningEntry = cmsComponentList.find(item => item.name === 'alert-warning')
    expect(alertWarningEntry).toBeDefined()
    expect(alertWarningEntry?.props).toEqual({ palette: 'amber' })
  })

  it('hides the form and displays warning alert when user is already authenticated', async () => {
    mockIsUserAuthenticated.value = true

    const { host } = mountForm()
    await nextTick()

    expect(host.querySelector('form')).toBeNull()

    const warning = host.querySelector('.test-alert-warning')
    expect(warning).not.toBeNull()
    expect(warning?.getAttribute('role')).toBe('status')
    expect(warning?.getAttribute('aria-live')).toBe('polite')
    expect(warning?.getAttribute('data-palette')).toBeNull()
  })

  it('uses blocked account translation key when login returns accountInactive error', async () => {
    const errorResponse = { status: 'error', code: 'accountInactive', message: 'User account is blocked.' }
    mockLoginAuth.mockResolvedValueOnce(errorResponse)

    const { host } = mountForm()
    const identifierInput = host.querySelector<HTMLInputElement>('input[name="identifier"]')!
    const passwordInput = host.querySelector<HTMLInputElement>('input[name="password"]')!
    const form = host.querySelector('form')!

    identifierInput.value = 'blocked@example.com'
    identifierInput.dispatchEvent(new Event('input'))
    passwordInput.value = 'secret123'
    passwordInput.dispatchEvent(new Event('input'))
    await nextTick()

    form.dispatchEvent(new Event('submit', { cancelable: true }))
    await Promise.resolve()
    await nextTick()

    const alert = host.querySelector('.test-alert')
    expect(alert).not.toBeNull()
    expect(alert?.textContent).toBe('cms-auth-error_blocked')
  })

  it('uses generic translation key for non-blocked error codes including rateLimited and nested error.code', async () => {
    mockLoginAuth.mockResolvedValueOnce({ status: 'error', code: 'rateLimited', message: 'Too many attempts.' })

    const { host } = mountForm()
    const identifierInput = host.querySelector<HTMLInputElement>('input[name="identifier"]')!
    const passwordInput = host.querySelector<HTMLInputElement>('input[name="password"]')!
    const form = host.querySelector('form')!

    identifierInput.value = 'admin@example.com'
    identifierInput.dispatchEvent(new Event('input'))
    passwordInput.value = 'secret123'
    passwordInput.dispatchEvent(new Event('input'))
    await nextTick()

    form.dispatchEvent(new Event('submit', { cancelable: true }))
    await Promise.resolve()
    await nextTick()

    expect(host.querySelector('.test-alert')?.textContent).toBe('cms-auth-error')

    mockLoginAuth.mockResolvedValueOnce({ status: 'error', error: { code: 'accountInactive', message: 'Blocked' } })
    form.dispatchEvent(new Event('submit', { cancelable: true }))
    await Promise.resolve()
    await nextTick()

    expect(host.querySelector('.test-alert')?.textContent).toBe('cms-auth-error_blocked')
  })

  it('emits password-reset when clicking the forgot-password link and ignores clicks while loading', async () => {
    const { host, onPasswordReset } = mountForm()
    const link = host.querySelector<HTMLAnchorElement>('.cms-authorization-form__password-reset')!

    expect(link).not.toBeNull()
    await vi.waitFor(() => {
      expect(link.textContent).toBe('cms-auth-forgot_password')
    })

    link.click()
    await nextTick()
    expect(onPasswordReset).toHaveBeenCalledTimes(1)

    mockLoginLoading.value = true
    await nextTick()
    expect(link.getAttribute('aria-disabled')).toBe('true')

    link.click()
    await nextTick()
    expect(onPasswordReset).toHaveBeenCalledTimes(1)
  })

  it('hides the forgot-password link when password reset is disabled in GlobalServer', () => {
    vi.spyOn(GlobalServer, 'get').mockImplementation((name: string, defaultValue?: unknown) => {
      if (name === CmsGlobalKey.passwordReset) {
        return false
      }

      return defaultValue as never
    })

    const { host } = mountForm()

    expect(host.querySelector('.cms-authorization-form__password-reset')).toBeNull()
    vi.restoreAllMocks()
  })

  it('hides the forgot-password link when both password reset channels are disabled', () => {
    vi.spyOn(GlobalServer, 'get').mockImplementation((name: string, defaultValue?: unknown) => {
      if (name === CmsGlobalKey.passwordResetEmail || name === CmsGlobalKey.passwordResetSms) {
        return false
      }

      return defaultValue as never
    })

    const { host } = mountForm()

    expect(host.querySelector('.cms-authorization-form__password-reset')).toBeNull()
    vi.restoreAllMocks()
  })
})
