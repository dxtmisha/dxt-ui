// @vitest-environment jsdom
import { createApp, defineComponent, h, nextTick, ref } from 'vue'
import { ComponentStorage } from '@dxtmisha/functional'
import { GlobalServer, Translate, TRANSLATE_GLOBAL_PREFIX } from '@dxtmisha/functional-basic'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const mockRequestPasswordReset = vi.fn()
const mockVerifyPasswordReset = vi.fn()
const mockConfirmPasswordReset = vi.fn()
const mockPasswordResetLoading = ref(false)
const mockIsUserAuthenticated = ref(false)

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

vi.mock('../../../composables/useCmsUser', () => ({
  useCmsUser: () => ({
    isUserAuthenticated: mockIsUserAuthenticated
  })
}))

import { cmsComponentBasicList } from '../../../media/components/cmsComponentBasicList'
import { cmsComponentList } from '../../../media/components/cmsComponentList'
import translateEn from '../../../media/translate/translate-en'

import CmsPasswordResetForm from '../CmsPasswordResetForm.vue'

import { CmsGlobalKey } from '../../../types/cmsInitTypes'
import { CmsPasswordResetFormStep } from '../../../types/user/cmsPasswordResetFormTypes'

function clearComponentStorage(): void {
  ;(ComponentStorage.getItem() as unknown as { items: Map<string, unknown> }).items.clear()
}

const cleanups: Array<() => void> = []

function mountForm(listeners: Record<string, () => void> = {}) {
  const host = document.createElement('div')
  document.body.appendChild(host)

  const app = createApp({
    render: () => h(CmsPasswordResetForm, listeners)
  })

  app.mount(host)
  cleanups.push(() => {
    app.unmount()
    host.remove()
  })

  return { host }
}

function registerStubComponents(): void {
  ComponentStorage.addList([
    {
      name: 'form',
      component: defineComponent({
        emits: ['submit'],
        setup(_props, { emit, slots }) {
          return () => h(
            'form',
            { onSubmit: (event: SubmitEvent) => emit('submit', event) },
            slots.default?.()
          )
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
        setup(motionProps, { slots }) {
          return () => h(
            'div',
            {
              'class': 'test-motion-axis',
              'data-selected': motionProps.selected,
              'data-axis': motionProps.axis,
              'data-direction': motionProps.direction,
              'data-animation-height': String(Boolean(motionProps.animationHeight))
            },
            motionProps.selected ? slots[motionProps.selected]?.() : undefined
          )
        }
      })
    },
    {
      name: 'segment-control',
      component: defineComponent({
        props: ['selected', 'list'],
        emits: ['update:selected'],
        setup(segmentProps, { emit }) {
          return () => h(
            'div',
            { class: 'test-segment-control' },
            (segmentProps.list ?? []).map((item: { label: string, value: string, disabled?: boolean }) => h('button', {
              'type': 'button',
              'data-channel': item.value,
              'aria-pressed': String(segmentProps.selected === item.value),
              'disabled': item.disabled,
              'onClick': () => emit('update:selected', item.value)
            }, item.label))
          )
        }
      })
    },
    {
      name: 'input',
      component: defineComponent({
        props: ['modelValue', 'name', 'type', 'label', 'autocomplete', 'required', 'disabled', 'minlength', 'validationCode', 'match'],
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
            autocomplete: inputProps.autocomplete,
            required: inputProps.required,
            disabled: inputProps.disabled,
            onInput: (event: Event) => emit('update:modelValue', (event.target as HTMLInputElement).value)
          })
        }
      })
    },
    {
      name: 'input-phone',
      component: defineComponent({
        props: ['modelValue', 'name', 'label', 'autocomplete', 'required', 'disabled'],
        emits: ['update:modelValue', 'update:e164'],
        setup(inputProps, { emit, expose }) {
          const inputElement = ref<HTMLInputElement | null>(null)
          expose({
            toFocus: () => inputElement.value?.focus()
          })

          return () => h('input', {
            ref: inputElement,
            name: inputProps.name,
            type: 'tel',
            value: inputProps.modelValue,
            disabled: inputProps.disabled,
            onInput: (event: Event) => {
              const value = (event.target as HTMLInputElement).value
              emit('update:modelValue', value)
              emit('update:e164', value.startsWith('+') ? value : '')
            }
          })
        }
      })
    },
    {
      name: 'input-code',
      component: defineComponent({
        props: ['modelValue', 'name', 'length', 'label', 'autocomplete', 'inputMode', 'disabled'],
        emits: ['update:modelValue'],
        setup(inputProps, { emit, expose }) {
          const inputElement = ref<HTMLInputElement | null>(null)
          expose({
            toFocus: () => inputElement.value?.focus()
          })

          return () => h('input', {
            ref: inputElement,
            name: inputProps.name,
            type: 'text',
            value: inputProps.modelValue,
            disabled: inputProps.disabled,
            onInput: (event: Event) => emit('update:modelValue', (event.target as HTMLInputElement).value)
          })
        }
      })
    },
    {
      name: 'actions',
      component: defineComponent({
        props: ['wrap'],
        setup(actionsProps, { slots }) {
          return () => h('div', { 'class': 'test-actions', 'data-wrap': String(Boolean(actionsProps.wrap)) }, [
            slots.secondary?.(),
            slots.default?.()
          ])
        }
      })
    },
    {
      name: 'actions-block',
      component: defineComponent({
        setup(_props, { slots }) {
          return () => h('div', { class: 'test-actions' }, slots.default?.())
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
            disabled: buttonProps.disabled,
            class: 'test-button'
          }, buttonProps.label)
        }
      })
    },
    {
      name: 'button-outline',
      component: defineComponent({
        props: ['type', 'label', 'disabled', 'outline'],
        setup(buttonProps) {
          return () => h('button', {
            'type': buttonProps.type,
            'disabled': buttonProps.disabled,
            'data-outline': buttonProps.outline,
            'class': 'test-button-outline'
          }, buttonProps.label)
        }
      })
    },
    {
      name: 'button-text',
      component: defineComponent({
        props: ['type', 'label', 'disabled', 'text'],
        setup(buttonProps) {
          return () => h('button', {
            'type': buttonProps.type,
            'disabled': buttonProps.disabled,
            'data-text': buttonProps.text,
            'class': 'test-button-text'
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
            'class': 'test-alert-error'
          }, alertProps.label)
        }
      })
    },
    {
      name: 'alert-info',
      component: defineComponent({
        props: ['label', 'palette', 'role'],
        setup(alertProps) {
          return () => h('div', {
            'role': alertProps.role,
            'data-palette': alertProps.palette,
            'class': 'test-alert-info'
          }, alertProps.label)
        }
      })
    },
    {
      name: 'alert-success',
      component: defineComponent({
        props: ['label', 'palette', 'role'],
        setup(alertProps) {
          return () => h('div', {
            'role': alertProps.role,
            'data-palette': alertProps.palette,
            'class': 'test-alert-success'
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
}

async function flushPromises(): Promise<void> {
  await Promise.resolve()
  await Promise.resolve()
  await nextTick()
}

describe('CmsPasswordResetForm', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockPasswordResetLoading.value = false
    mockIsUserAuthenticated.value = false
    vi.spyOn(GlobalServer, 'get').mockImplementation((name: string, defaultValue?: unknown) => {
      if (name === CmsGlobalKey.passwordResetEmail || name === CmsGlobalKey.passwordResetSms) {
        return true
      }

      return defaultValue as never
    })
    clearComponentStorage()
    Translate.addSyncByLocation({
      [TRANSLATE_GLOBAL_PREFIX]: translateEn
    })
    registerStubComponents()
  })

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
    clearComponentStorage()
    vi.restoreAllMocks()
  })

  it('completes the full email password reset flow without passing appearance props from template', async () => {
    mockRequestPasswordReset.mockResolvedValueOnce({
      status: 'success',
      accepted: true,
      channel: 'email',
      expiresInMs: 1_800_000
    })
    mockVerifyPasswordReset.mockResolvedValueOnce({
      status: 'success',
      valid: true,
      channel: 'email',
      expiresAt: '2026-12-23T12:00:00.000Z'
    })
    mockConfirmPasswordReset.mockResolvedValueOnce({
      status: 'success',
      reset: true,
      revokedSessionsCount: 2
    })

    const onSuccess = vi.fn()
    const onBack = vi.fn()
    const { host } = mountForm({ onSuccess, onBack })
    const emailInput = host.querySelector<HTMLInputElement>('input[name="email"]')!

    emailInput.value = '  admin@example.com  '
    emailInput.dispatchEvent(new Event('input'))
    await nextTick()

    host.querySelector<HTMLButtonElement>('.test-button')!.click()
    await flushPromises()

    expect(mockRequestPasswordReset).toHaveBeenCalledWith({
      channel: 'email',
      identifier: 'admin@example.com'
    })

    const sentAlert = host.querySelector('.test-alert-info')
    expect(sentAlert).not.toBeNull()
    expect(sentAlert?.getAttribute('role')).toBe('status')
    expect(sentAlert?.getAttribute('aria-live')).toBe('polite')
    expect(sentAlert?.getAttribute('data-palette')).toBeNull()

    const tokenInput = host.querySelector<HTMLInputElement>('input[name="token"]')!
    tokenInput.value = '  opaque-token  '
    tokenInput.dispatchEvent(new Event('input'))
    await nextTick()

    host.querySelector<HTMLButtonElement>('.test-button')!.click()
    await flushPromises()

    expect(mockVerifyPasswordReset).toHaveBeenCalledWith({
      channel: 'email',
      token: 'opaque-token'
    })

    const passwordInput = host.querySelector<HTMLInputElement>('input[name="password"]')!
    const confirmInput = host.querySelector<HTMLInputElement>('input[name="passwordConfirm"]')!
    passwordInput.value = 'NewPassword!1'
    passwordInput.dispatchEvent(new Event('input'))
    confirmInput.value = 'NewPassword!1'
    confirmInput.dispatchEvent(new Event('input'))
    await nextTick()

    host.querySelector<HTMLButtonElement>('.test-button')!.click()
    await flushPromises()

    expect(mockConfirmPasswordReset).toHaveBeenCalledWith({
      channel: 'email',
      token: 'opaque-token',
      password: 'NewPassword!1'
    })

    const successAlert = host.querySelector('.test-alert-success')
    expect(successAlert?.textContent).toBe(translateEn['cms-password_reset-success'])

    expect(onSuccess).toHaveBeenCalledTimes(1)
    expect(onBack).not.toHaveBeenCalled()

    const startOverButton = host.querySelector<HTMLButtonElement>('.test-button-outline')!
    expect(startOverButton.getAttribute('data-outline')).toBeNull()
    startOverButton.click()
    await nextTick()

    expect(onBack).toHaveBeenCalledTimes(1)

    expect(host.querySelector('.test-alert-success')).not.toBeNull()
  })

  it('reports leaving the form from the first step', async () => {
    const onBack = vi.fn()
    const { host } = mountForm({ onBack })

    host.querySelector<HTMLElement>('.cms-password-reset-form__back')!.click()
    await nextTick()

    expect(onBack).toHaveBeenCalledTimes(1)
    expect(host.querySelector('input[name="email"]')).not.toBeNull()
  })

  it('locks resending for 30 seconds after a send', async () => {
    vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'] })
    mockRequestPasswordReset.mockResolvedValue({
      status: 'success',
      accepted: true,
      channel: 'sms',
      expiresInMs: 600_000,
      resendAfterMs: 30 * 1000
    })

    const { host } = mountForm()

    host.querySelector<HTMLButtonElement>('button[data-channel="sms"]')!.click()
    await nextTick()

    const phoneInput = host.querySelector<HTMLInputElement>('input[name="phone"]')!
    phoneInput.value = '+84901234567'
    phoneInput.dispatchEvent(new Event('input'))
    await nextTick()

    host.querySelector<HTMLButtonElement>('.test-button')!.click()
    await flushPromises()

    const resend = (): HTMLAnchorElement => host.querySelector<HTMLAnchorElement>(
      '.cms-password-reset-form__resend'
    )!

    expect(resend().getAttribute('aria-disabled')).toBe('true')

    resend().click()
    await flushPromises()
    expect(mockRequestPasswordReset).toHaveBeenCalledTimes(1)

    vi.advanceTimersByTime(30 * 1000)
    await nextTick()
    expect(resend().getAttribute('aria-disabled')).not.toBe('true')

    resend().click()
    await flushPromises()
    expect(mockRequestPasswordReset).toHaveBeenCalledTimes(2)

    vi.useRealTimers()
  })

  it('completes the full SMS password reset flow', async () => {
    mockRequestPasswordReset.mockResolvedValueOnce({
      status: 'success',
      accepted: true,
      channel: 'sms',
      expiresInMs: 600_000
    })
    mockVerifyPasswordReset.mockResolvedValueOnce({
      status: 'success',
      valid: true,
      channel: 'sms',
      expiresAt: '2026-12-23T12:00:00.000Z'
    })
    mockConfirmPasswordReset.mockResolvedValueOnce({
      status: 'success',
      reset: true,
      revokedSessionsCount: 1
    })

    const { host } = mountForm()

    host.querySelector<HTMLButtonElement>('button[data-channel="sms"]')!.click()
    await nextTick()

    const phoneInput = host.querySelector<HTMLInputElement>('input[name="phone"]')!
    phoneInput.value = '+84901234567'
    phoneInput.dispatchEvent(new Event('input'))
    await nextTick()

    host.querySelector<HTMLButtonElement>('.test-button')!.click()
    await flushPromises()

    expect(mockRequestPasswordReset).toHaveBeenCalledWith({
      channel: 'sms',
      identifier: '+84901234567'
    })

    expect(host.querySelector('.test-segment-control')).toBeNull()
    // The number is already known: a notice replaces the phone field / Номер уже известен: вместо поля — уведомление
    expect(host.querySelector('input[name="phone"]')).toBeNull()
    expect(host.querySelector('.test-alert-info')).not.toBeNull()

    const codeInput = host.querySelector<HTMLInputElement>('input[name="code"]')!
    codeInput.value = '123456'
    codeInput.dispatchEvent(new Event('input'))
    // The full code starts the verification without a submit / Полный код запускает проверку без отправки формы
    await flushPromises()

    expect(mockVerifyPasswordReset).toHaveBeenCalledTimes(1)
    expect(mockVerifyPasswordReset).toHaveBeenCalledWith({
      channel: 'sms',
      phone: '+84901234567',
      code: '123456'
    })

    const passwordInput = host.querySelector<HTMLInputElement>('input[name="password"]')!
    const confirmInput = host.querySelector<HTMLInputElement>('input[name="passwordConfirm"]')!
    passwordInput.value = 'StrongPass!9'
    passwordInput.dispatchEvent(new Event('input'))
    confirmInput.value = 'StrongPass!9'
    confirmInput.dispatchEvent(new Event('input'))
    await nextTick()

    host.querySelector<HTMLButtonElement>('.test-button')!.click()
    await flushPromises()

    expect(mockConfirmPasswordReset).toHaveBeenCalledWith({
      channel: 'sms',
      phone: '+84901234567',
      code: '123456',
      password: 'StrongPass!9'
    })
  })

  it('shows error alert on failed verification and mismatching passwords', async () => {
    mockVerifyPasswordReset.mockResolvedValueOnce({
      status: 'error',
      code: 'invalidResetToken',
      message: 'Invalid token'
    })
    mockVerifyPasswordReset.mockResolvedValueOnce({
      status: 'success',
      valid: true,
      channel: 'email',
      expiresAt: '2026-12-23T12:00:00.000Z'
    })

    const { host } = mountForm()

    host.querySelector<HTMLAnchorElement>('.cms-password-reset-form__have-code')!.click()
    await nextTick()

    expect(host.querySelector('.test-alert-info')).toBeNull()
    expect(host.querySelector('.cms-password-reset-form__resend')).toBeNull()

    const tokenInput = host.querySelector<HTMLInputElement>('input[name="token"]')!
    tokenInput.value = 'bad-token'
    tokenInput.dispatchEvent(new Event('input'))
    await nextTick()

    host.querySelector<HTMLButtonElement>('.test-button')!.click()
    await flushPromises()

    const errorAlert = host.querySelector('.test-alert-error')
    expect(errorAlert).not.toBeNull()
    expect(errorAlert?.getAttribute('role')).toBe('alert')
    expect(errorAlert?.getAttribute('data-palette')).toBeNull()
    expect(errorAlert?.textContent).toBe(translateEn['cms-password_reset-error_verify'])

    tokenInput.value = 'good-token'
    tokenInput.dispatchEvent(new Event('input'))
    await nextTick()

    host.querySelector<HTMLButtonElement>('.test-button')!.click()
    await flushPromises()

    const passwordInput = host.querySelector<HTMLInputElement>('input[name="password"]')!
    const confirmInput = host.querySelector<HTMLInputElement>('input[name="passwordConfirm"]')!
    passwordInput.value = 'Password!1'
    passwordInput.dispatchEvent(new Event('input'))
    confirmInput.value = 'Password!2'
    confirmInput.dispatchEvent(new Event('input'))
    await nextTick()

    host.querySelector<HTMLButtonElement>('.test-button')!.click()
    await flushPromises()

    expect(mockConfirmPasswordReset).not.toHaveBeenCalled()
    expect(host.querySelector('.test-alert-error')).toBeNull()
    expect(document.activeElement).toBe(confirmInput)
  })

  it('shows the step forced by the step prop and follows its changes', async () => {
    const step = ref<CmsPasswordResetFormStep>(CmsPasswordResetFormStep.confirm)
    const host = document.createElement('div')
    document.body.appendChild(host)
    const app = createApp({
      render: () => h(CmsPasswordResetForm, { step: step.value })
    })
    app.mount(host)
    cleanups.push(() => {
      app.unmount()
      host.remove()
    })

    expect(host.querySelector('input[name="passwordConfirm"]')).not.toBeNull()

    step.value = CmsPasswordResetFormStep.success
    await nextTick()

    expect(host.querySelector('input[name="passwordConfirm"]')).toBeNull()
    expect(host.querySelector('.test-alert-success')?.textContent).toBe(translateEn['cms-password_reset-success'])
  })

  it('keeps cmsComponentBasicList pure and registers all password reset UI entries', () => {
    for (const item of cmsComponentBasicList) {
      expect(item.props).toBeUndefined()
    }

    expect(cmsComponentList.find(item => item.name === 'actions')).toBeDefined()
    expect(cmsComponentList.find(item => item.name === 'input-code')).toBeDefined()
    expect(cmsComponentList.find(item => item.name === 'link')).toBeDefined()
    expect(cmsComponentList.find(item => item.name === 'actions-block')?.props).toEqual({ align: 'block', paddingByIndent: false })
    expect(cmsComponentList.find(item => item.name === 'input-phone')).toBeDefined()
    expect(cmsComponentList.find(item => item.name === 'motion-axis')).toBeDefined()
    expect(cmsComponentList.find(item => item.name === 'password-reset-form')).toBeDefined()
    expect(cmsComponentList.find(item => item.name === 'segment-control')).toBeDefined()
    expect(cmsComponentList.find(item => item.name === 'alert-info')?.props).toEqual({ palette: 'blue' })
    expect(cmsComponentList.find(item => item.name === 'alert-success')?.props).toEqual({ palette: 'green' })
    expect(cmsComponentList.find(item => item.name === 'button-outline')?.props).toEqual({ outline: true })
    expect(cmsComponentList.find(item => item.name === 'button-text')?.props).toEqual({ text: true })
  })

  it('hides channel switcher when only email is enabled by default', () => {
    vi.spyOn(GlobalServer, 'get').mockImplementation((_name: string, defaultValue?: unknown) => defaultValue as never)

    const { host } = mountForm()

    expect(host.querySelector('form')).not.toBeNull()
    expect(host.querySelector('button[data-channel="email"]')).toBeNull()
    expect(host.querySelector('button[data-channel="sms"]')).toBeNull()
    expect(host.querySelector('input[name="email"]')).not.toBeNull()
    expect(host.querySelector('input[name="phone"]')).toBeNull()
  })

  it('starts on phone input without switcher when only sms is enabled', () => {
    vi.spyOn(GlobalServer, 'get').mockImplementation((name: string, defaultValue?: unknown) => {
      if (name === CmsGlobalKey.passwordResetEmail) {
        return false
      }
      if (name === CmsGlobalKey.passwordResetSms) {
        return true
      }

      return defaultValue as never
    })

    const { host } = mountForm()

    expect(host.querySelector('form')).not.toBeNull()
    expect(host.querySelector('button[data-channel="email"]')).toBeNull()
    expect(host.querySelector('button[data-channel="sms"]')).toBeNull()
    expect(host.querySelector('input[name="phone"]')).not.toBeNull()
    expect(host.querySelector('input[name="email"]')).toBeNull()
  })

  it('does not render the form when both channels are disabled', () => {
    vi.spyOn(GlobalServer, 'get').mockImplementation((name: string, defaultValue?: unknown) => {
      if (name === CmsGlobalKey.passwordResetEmail || name === CmsGlobalKey.passwordResetSms) {
        return false
      }

      return defaultValue as never
    })

    const { host } = mountForm()

    expect(host.querySelector('form')).toBeNull()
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
    expect(warning?.textContent).toBe(translateEn['cms-auth-already_authenticated'])
  })
})
