import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Dropzone from './D1Dropzone.vue'
import { DropzoneWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { ref } from 'vue'
import type { FieldValidationItem } from '@dxtmisha/constructor'
import type { DropzoneExpose } from '@dxtmisha/constructor/Dropzone'
import { expect, within, userEvent, waitFor, fireEvent, spyOn } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Dropzone',
  component: D1Dropzone,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: DropzoneWikiStorybook.getDescription()
      }
    }
  },
  argTypes: DropzoneWikiStorybook.getWiki(),
  args: DropzoneWikiStorybook.getValues()
} satisfies Meta<typeof D1Dropzone>

export default meta

type Story = StoryObj<typeof meta>

export const Dropzone: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Dropzone },
    setup: () => ({ args }),
    template: `
      <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
        <D1Dropzone v-bind="args"/>
      </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const dropzoneElement = canvasElement.querySelector('.d1-dropzone')
    await expect(dropzoneElement).toBeInTheDocument()
    await expect(dropzoneElement?.tagName).toBe('LABEL')
    const inputElement = dropzoneElement?.querySelector('input[type="file"]')
    await expect(inputElement).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const DropzoneVModel: Story = {
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1Dropzone },
    setup() {
      const files = ref<FileList | undefined>()
      const resetFiles = () => {
        files.value = undefined
      }
      return {
        files,
        resetFiles
      }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" data-testid="reset-files-button" @click="resetFiles">Reset files</button>
            <span class="wiki-storybook-item__label wiki-storybook-item__label--static" data-testid="files-count">Files count: {{ files?.length || 0 }}</span>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
            <D1Dropzone
              v-model:files="files"
              label="Drop files here or click to upload"
              description="TXT, PNG, JPG up to 10MB"
              icon="upload"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const dropzoneElement = canvasElement.querySelector('.d1-dropzone')
    const inputElement = dropzoneElement?.querySelector('input[type="file"]') as HTMLInputElement
    await expect(dropzoneElement).toBeInTheDocument()
    await expect(canvas.getByTestId('files-count')).toHaveTextContent('Files count: 0')
    await expect(dropzoneElement).toHaveAttribute('aria-labelledby')
    await expect(dropzoneElement).toHaveAttribute('aria-describedby')

    await step('Upload and reset v-model:files without leaking attribute onto root label', async () => {
      const sampleFile = new File(['Sample text file'], 'sample.txt', { type: 'text/plain' })
      await userEvent.upload(inputElement, sampleFile)
      await waitFor(async () => {
        await expect(canvas.getByTestId('files-count')).toHaveTextContent('Files count: 1')
        await expect(inputElement.files?.length).toBe(1)
        expect(dropzoneElement).not.toHaveAttribute('files')
      })

      await userEvent.click(canvas.getByTestId('reset-files-button'))
      await waitFor(async () => {
        await expect(canvas.getByTestId('files-count')).toHaveTextContent('Files count: 0')
        await expect(inputElement.files?.length ?? 0).toBe(0)
      })
    })
  }
}
export const DropzoneSkeleton: Story = {
  name: 'Скелетон',
  render: () => ({
    components: { D1Dropzone, D1Skeleton },
    template: `
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
            <D1Dropzone
              icon="upload"
              label="Loading upload area"
              description="Preparing file dropzone"
              isSkeleton
            />
          </div>
        </D1Skeleton>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const dropzoneElement = canvasElement.querySelector('.d1-dropzone')
    await expect(dropzoneElement).toBeInTheDocument()
    await expect(dropzoneElement).toHaveAttribute('aria-labelledby')
    await expect(dropzoneElement).toHaveAttribute('aria-describedby')
  }
}
export const DropzoneSlots: Story = {
  name: 'Использование слотов',
  render: () => ({
    components: { D1Dropzone },
    template: `
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
          <D1Dropzone icon="upload">
            <template #default>
              <strong>Custom Upload Title</strong>
            </template>
            <template #description>
              <em>Custom description text</em>
            </template>
          </D1Dropzone>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const dropzoneElement = canvasElement.querySelector('.d1-dropzone')
    await expect(canvas.getByText('Custom Upload Title')).toBeInTheDocument()
    await expect(canvas.getByText('Custom description text')).toBeInTheDocument()
    await expect(dropzoneElement).toHaveAttribute('aria-labelledby')
    await expect(dropzoneElement).toHaveAttribute('aria-describedby')
  }
}
export const DropzoneControl: Story = {
  name: 'Программное управление (open и clear)',
  render: () => ({
    components: { D1Dropzone },
    setup() {
      const dropzoneRef = ref<DropzoneExpose | null>(null)
      const files = ref<FileList | undefined>()
      const openDialog = () => {
        dropzoneRef.value?.open()
      }
      const clearSelection = () => {
        dropzoneRef.value?.clear()
      }
      return {
        dropzoneRef,
        files,
        openDialog,
        clearSelection
      }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" data-testid="expose-open-button" @click="openDialog">Open dialog</button>
            <button class="wiki-storybook-button" type="button" data-testid="expose-clear-button" @click="clearSelection">Clear files</button>
            <span class="wiki-storybook-item__label wiki-storybook-item__label--static" data-testid="expose-files-count">Selected: {{ files?.length || 0 }}</span>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
            <D1Dropzone
              ref="dropzoneRef"
              v-model:files="files"
              icon="upload"
              label="Controlled Dropzone"
              description="Use buttons above to open or clear"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const inputElement = canvasElement.querySelector('.d1-dropzone input[type="file"]') as HTMLInputElement
    const clickSpy = spyOn(inputElement, 'click').mockImplementation(() => {})

    await step('Invoke exposed open() to trigger native input click', async () => {
      await userEvent.click(canvas.getByTestId('expose-open-button'))
      await expect(clickSpy).toHaveBeenCalledTimes(1)
    })
    clickSpy.mockRestore()

    await step('Upload a file and invoke exposed clear()', async () => {
      await userEvent.upload(inputElement, new File(['Expose test'], 'expose.txt', { type: 'text/plain' }))
      await waitFor(async () => {
        await expect(canvas.getByTestId('expose-files-count')).toHaveTextContent('Selected: 1')
      })

      await userEvent.click(canvas.getByTestId('expose-clear-button'))
      await waitFor(async () => {
        await expect(canvas.getByTestId('expose-files-count')).toHaveTextContent('Selected: 0')
        await expect(inputElement.value).toBe('')
      })
    })
  }
}
export const DropzoneTestIconAndAccessibility: Story = {
  name: 'Тест: Модификаторы иконки, пользовательские ARIA ID и резервный textDropzone',
  render: () => ({
    components: { D1Dropzone },
    setup() {
      const resolveFallbackText = (): string => 'Function fallback dropzone text'
      return { resolveFallbackText }
    },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
            <D1Dropzone
              :icon="{ icon: 'cloud_upload', iconActive: 'cloud_done' }"
              selected
              icon-turn
              icon-dir
              icon-palette
              :icon-attrs="{ high: true }"
              label="Styled Icon Zone"
              label-id="wiki-test-dropzone-label"
              description="Custom ARIA IDs"
              description-id="wiki-test-dropzone-description"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
            <D1Dropzone
              icon="upload"
              icon-hide
              text-dropzone="String fallback dropzone text"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
            <D1Dropzone
              :icon="null"
              :text-dropzone="resolveFallbackText"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
            <D1Dropzone
              :label="0"
              :description="0"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const dropzoneList = canvasElement.querySelectorAll('.d1-dropzone')
    await expect(dropzoneList.length).toBe(4)

    await expect(dropzoneList[0]).toHaveAttribute('aria-labelledby', 'wiki-test-dropzone-label')
    await expect(dropzoneList[0]).toHaveAttribute('aria-describedby', 'wiki-test-dropzone-description')
    await expect(canvasElement.querySelector('#wiki-test-dropzone-label')).toHaveTextContent('Styled Icon Zone')
    await expect(canvasElement.querySelector('#wiki-test-dropzone-description')).toHaveTextContent('Custom ARIA IDs')

    await expect(canvas.getByText('String fallback dropzone text')).toBeInTheDocument()
    await expect(canvas.getByText('Function fallback dropzone text')).toBeInTheDocument()
    await expect(dropzoneList[2]?.querySelector('.d1-dropzone__icon')).toBeNull()
    await expect(dropzoneList[3]).toHaveTextContent('0')
  }
}
export const DropzoneTestStatesAndCombinations: Story = {
  name: 'Тест: Disabled, readonly, комбинированные состояния и inputAttrs',
  render: () => ({
    components: { D1Dropzone },
    setup() {
      const disabledRef = ref<DropzoneExpose | null>(null)
      const readonlyRef = ref<DropzoneExpose | null>(null)
      const blockedCount = ref<number>(0)
      const incrementBlocked = () => {
        blockedCount.value += 1
      }
      const tryBlockedOpen = () => {
        disabledRef.value?.open()
        readonlyRef.value?.open()
      }
      return {
        disabledRef,
        readonlyRef,
        blockedCount,
        incrementBlocked,
        tryBlockedOpen
      }
    },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
            <D1Dropzone
              ref="disabledRef"
              icon="upload"
              selected
              icon-turn
              label="Disabled + Selected + Turn"
              disabled
              @input="incrementBlocked"
              @change="incrementBlocked"
              @focus="incrementBlocked"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
            <D1Dropzone
              ref="readonlyRef"
              icon="upload"
              icon-hide
              label="Readonly + Hidden Icon"
              readonly
              :input-attrs="{ disabled: false, 'data-testid': 'readonly-guarded-input' }"
              @input="incrementBlocked"
              @change="incrementBlocked"
              @focus="incrementBlocked"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
            <D1Dropzone
              icon="upload"
              label="Disabled + Readonly"
              disabled
              readonly
            />
          </div>
          <button class="wiki-storybook-button" type="button" data-testid="try-blocked-open" @click="tryBlockedOpen">Try blocked open</button>
          <span data-testid="blocked-counter">Blocked: {{ blockedCount }}</span>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const dropzoneList = canvasElement.querySelectorAll('.d1-dropzone')
    await expect(dropzoneList.length).toBe(3)

    await expect(dropzoneList[0]).toHaveClass('d1-dropzone--disabled')
    await expect(dropzoneList[0]).toHaveAttribute('aria-disabled', 'true')
    await expect(dropzoneList[0]).not.toHaveAttribute('aria-readonly')

    await expect(dropzoneList[1]).toHaveClass('d1-dropzone--readonly')
    await expect(dropzoneList[1]).toHaveAttribute('aria-readonly', 'true')
    const readonlyInput = canvas.getByTestId('readonly-guarded-input') as HTMLInputElement
    await expect(readonlyInput.disabled).toBe(true)

    await expect(dropzoneList[2]).toHaveClass('d1-dropzone--disabled')
    await expect(dropzoneList[2]).toHaveClass('d1-dropzone--readonly')
    await expect(dropzoneList[2]).toHaveAttribute('aria-disabled', 'true')
    await expect(dropzoneList[2]).toHaveAttribute('aria-readonly', 'true')

    await step('Verify disabled and readonly block dragenter, drop, and open()', async () => {
      await fireEvent.dragEnter(readonlyInput)
      await expect(dropzoneList[1]).not.toHaveClass('d1-dropzone--enter')
      await fireEvent.drop(readonlyInput)
      await userEvent.click(canvas.getByTestId('try-blocked-open'))
      await expect(canvas.getByTestId('blocked-counter')).toHaveTextContent('Blocked: 0')
    })
  }
}
export const DropzoneTestDropAcceptMultipleAndEvents: Story = {
  name: 'Тест: Drag-and-drop, фильтрация accept, режим multiple, modelFiles, сохранение при фокусе и все события',
  render: () => ({
    components: { D1Dropzone },
    setup() {
      const singleFiles = ref<FileList | undefined>()
      const multiModelFiles = ref<FileList | undefined>()
      const emittedEvents = ref<string[]>([])
      const externalHookCalls = ref<number>(0)

      const recordEvent = (eventName: string) => {
        emittedEvents.value = [...emittedEvents.value, eventName]
      }
      const onInput = (_domEvent: Event, validationItem: FieldValidationItem<FileList | undefined>) => {
        if (validationItem.status) {
          recordEvent('input:' + String(validationItem.isFull))
        }
      }
      const onInputLite = (validationItem: FieldValidationItem<FileList | undefined>) => {
        recordEvent('inputLite:' + String(validationItem.isFull))
      }
      const onChange = (_domEvent: Event, validationItem: FieldValidationItem<FileList | undefined>) => {
        recordEvent('change:' + String(validationItem.isFull))
      }
      const onChangeLite = (validationItem: FieldValidationItem<FileList | undefined>) => {
        recordEvent('changeLite:' + String(validationItem.isFull))
      }
      const onUpdateFiles = (filesValue: FileList | undefined) => {
        recordEvent('update:files:' + String(filesValue?.length ?? 0))
      }
      const onUpdateModelFiles = (filesValue: FileList | undefined) => {
        recordEvent('update:modelFiles:' + String(filesValue?.length ?? 0))
      }
      const onFocus = (_focusEvent: FocusEvent) => {
        recordEvent('focus')
      }
      const onBlur = (_focusEvent: FocusEvent) => {
        recordEvent('blur')
      }
      const onExternalHook = () => {
        externalHookCalls.value += 1
      }

      return {
        singleFiles,
        multiModelFiles,
        emittedEvents,
        externalHookCalls,
        onInput,
        onInputLite,
        onChange,
        onChangeLite,
        onUpdateFiles,
        onUpdateModelFiles,
        onFocus,
        onBlur,
        onExternalHook
      }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group">
            <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
              <D1Dropzone
                v-model:files="singleFiles"
                accept=".txt,image/svg+xml"
                label="Single Filtered Dropzone"
                :input-attrs="{
                  'data-testid': 'single-filtered-input',
                  'name': 'single-attachment',
                  'onFocus': onExternalHook,
                  'onDrop': onExternalHook
                }"
                @input="onInput"
                @input-lite="onInputLite"
                @change="onChange"
                @change-lite="onChangeLite"
                @update:files="onUpdateFiles"
                @update:model-files="onUpdateModelFiles"
                @focus="onFocus"
                @blur="onBlur"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
              <D1Dropzone
                v-model:model-files="multiModelFiles"
                accept="image/*,.txt"
                multiple
                label="Multiple ModelFiles Dropzone"
                :input-attrs="{ 'data-testid': 'multi-modelfiles-input' }"
              />
            </div>
          </div>
          <div class="wiki-storybook-card">
            <div data-testid="single-result">Single: {{ singleFiles ? singleFiles[0]?.name : 'none' }} ({{ singleFiles?.length || 0 }})</div>
            <div data-testid="multi-result">Multi: {{ multiModelFiles?.length || 0 }}</div>
            <div data-testid="events-result">Events: {{ emittedEvents.join(',') }}</div>
            <div data-testid="hooks-result">Hooks: {{ externalHookCalls }}</div>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const dropzoneList = canvasElement.querySelectorAll('.d1-dropzone')
    const singleInput = canvas.getByTestId('single-filtered-input') as HTMLInputElement
    const multiInput = canvas.getByTestId('multi-modelfiles-input') as HTMLInputElement

    const buildPortableFileList = async (items: File[]): Promise<FileList> => {
      if (typeof DataTransfer === 'function') {
        const transfer = new DataTransfer()
        items.forEach(fileItem => transfer.items.add(fileItem))
        return transfer.files
      }
      const helperInput = document.createElement('input')
      helperInput.type = 'file'
      helperInput.multiple = true
      await userEvent.upload(helperInput, items)
      return helperInput.files as FileList
    }

    const validSvgContent = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" fill="#2563eb"/></svg>'
    const rejectedFile = new File(['{"ignored":true}'], 'rejected.json', { type: 'application/json' })
    const validSvgFile = new File([validSvgContent], 'graphic.svg', { type: 'image/svg+xml' })
    const validTextFile = new File(['Hello Dropzone'], 'notes.txt', { type: 'text/plain' })

    await step('Dragover activates --enter class and dragleave clears it', async () => {
      await fireEvent.dragOver(singleInput)
      await waitFor(async () => {
        await expect(dropzoneList[0]).toHaveClass('d1-dropzone--enter')
      })
      await fireEvent.dragLeave(singleInput)
      await waitFor(() => {
        expect(dropzoneList[0]).not.toHaveClass('d1-dropzone--enter')
      })
    })

    await step('Dropping unaccepted file is rejected cleanly', async () => {
      const rejectedFiles = await buildPortableFileList([rejectedFile])
      await fireEvent.drop(singleInput, {
        dataTransfer: { files: rejectedFiles }
      })
      await expect(canvas.getByTestId('single-result')).toHaveTextContent('Single: none (0)')
    })

    await step('Dropping valid file emits all events and focus/blur preserves input.files', async () => {
      const acceptedFiles = await buildPortableFileList([validSvgFile])
      await fireEvent.drop(singleInput, {
        dataTransfer: { files: acceptedFiles }
      })
      await waitFor(async () => {
        await expect(canvas.getByTestId('single-result')).toHaveTextContent('Single: graphic.svg (1)')
        if (typeof DataTransfer === 'function') {
          await expect(singleInput.files?.length).toBe(1)
        }
      })

      await fireEvent.focus(singleInput)
      await fireEvent.blur(singleInput)
      if (typeof DataTransfer === 'function') {
        await expect(singleInput.files?.length).toBe(1)
      }

      const eventsText = canvas.getByTestId('events-result').textContent ?? ''
      await expect(eventsText).toContain('input:true')
      await expect(eventsText).toContain('inputLite:true')
      await expect(eventsText).toContain('change:true')
      await expect(eventsText).toContain('changeLite:true')
      await expect(eventsText).toContain('update:files:1')
      await expect(eventsText).toContain('update:modelFiles:1')
      await expect(eventsText).toContain('focus')
      await expect(eventsText).toContain('blur')
      await expect(canvas.getByTestId('hooks-result')).toHaveTextContent('Hooks: 3')
    })

    await step('Uploading multiple files to modelFiles dropzone accepts all matching files', async () => {
      await userEvent.upload(multiInput, [validSvgFile, validTextFile])
      await waitFor(async () => {
        await expect(canvas.getByTestId('multi-result')).toHaveTextContent('Multi: 2')
        await expect(multiInput.files?.length).toBe(2)
      })
    })
  }
}
// :story-items [!] System label / Системная метка
