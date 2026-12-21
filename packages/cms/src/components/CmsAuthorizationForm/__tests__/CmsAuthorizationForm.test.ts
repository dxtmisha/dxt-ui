// @vitest-environment jsdom
import { createApp, defineComponent, h, nextTick, ref } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ComponentStorage } from '@dxtmisha/functional'

const mockLoginAuth = vi.fn()
const mockLoginLoading = ref(false)

vi.mock('../../../composables/useCmsAuth', () => ({
  useCmsAuth: () => ({
    authLoginLoading: mockLoginLoading,
    loginAuth: mockLoginAuth
  })
}))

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

  const app = createApp({
    render: () => h(CmsAuthorizationForm, {
      ...props,
      onSuccess: (data: unknown) => emittedSuccess.push(data),
      onError: (error: unknown) => emittedError.push(error)
    })
  })

  app.mount(host)
  cleanups.push(() => {
    app.unmount()
    host.remove()
  })

  return { host, emittedSuccess, emittedError }
}

describe('CmsAuthorizationForm', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockLoginLoading.value = false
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
        name: 'input',
        component: defineComponent({
          props: ['modelValue', 'name', 'type', 'label', 'autocomplete', 'required', 'disabled'],
          emits: ['update:modelValue'],
          setup(inputProps, { emit }) {
            return () => h('input', {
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
        name: 'alert',
        component: defineComponent({
          props: ['label', 'palette', 'role'],
          setup(alertProps) {
            return () => h('div', {
              role: alertProps.role,
              class: 'test-alert'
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
    mockLoginAuth.mockResolvedValueOnce({ status: 'success', data: sessionData })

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

  it('shows error alert on failed login', async () => {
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

    expect(host.querySelector('.test-alert')).not.toBeNull()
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

  it('renders external errorMessage override immediately', () => {
    const { host } = mountForm({ errorMessage: 'Session expired' })
    expect(host.querySelector('.test-alert')?.textContent).toBe('Session expired')
  })
})
