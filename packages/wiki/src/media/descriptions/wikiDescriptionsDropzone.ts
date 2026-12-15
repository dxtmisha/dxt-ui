import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Dropzone component properties
 *
 * Описания свойств компонента Dropzone
 */
export const wikiDescriptionsDropzone: StorybookComponentsDescriptionItem = {
  name: 'Dropzone',
  description: {
    en: 'Component for drag-and-drop file upload and selection',
    ru: 'Компонент для перетаскивания и выбора файлов (Drag and Drop)'
  },
  possibilities: {
    en: [
      'drag-and-drop file upload area with hover state tracking',
      'supports single and multiple file selection with accept filtering',
      'customizable label, icon modifiers, and description support',
      'integrated ARIA accessibility attributes and keyboard focus preservation',
      'two-way v-model:files and v-model:model-files FileList synchronization',
      'programmatic open() and clear() methods'
    ],
    ru: [
      'область перетаскивания файлов (Drag and Drop) с индикацией наведения',
      'поддержка одиночного и множественного выбора с фильтрацией по accept',
      'настройка текстовой метки, модификаторов иконки и описания',
      'встроенные атрибуты доступности ARIA и сохранение файлов при фокусе',
      'двусторонняя привязка v-model:files и v-model:model-files для FileList',
      'программные методы open() и clear()'
    ]
  },
  render: `
      <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
        <DesignComponent v-bind="args"/>
      </div>
    `,
  play: `
const dropzoneElement = canvasElement.querySelector('.design-component')
await expect(dropzoneElement).toBeInTheDocument()
await expect(dropzoneElement?.tagName).toBe('LABEL')
const inputElement = dropzoneElement?.querySelector('input[type="file"]')
await expect(inputElement).toBeInTheDocument()
  `,
  import: [
    'import { ref } from \'vue\'',
    'import type { FieldValidationItem } from \'@dxtmisha/constructor\'',
    'import type { DropzoneExpose } from \'@dxtmisha/constructor/Dropzone\''
  ],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'DropzoneVModel',
      name: {
        en: 'Two-way binding (v-model)',
        ru: 'Двусторонняя привязка (v-model)'
      },
      setup: `
      const files = ref<FileList | undefined>()
      const resetFiles = () => {
        files.value = undefined
      }
      return {
        files,
        resetFiles
      }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" data-testid="reset-files-button" @click="resetFiles">Reset files</button>
            <span class="wiki-storybook-item__label wiki-storybook-item__label--static" data-testid="files-count">Files count: {{ files?.length || 0 }}</span>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
            <DesignComponent
              v-model:files="files"
              label="Drop files here or click to upload"
              description="TXT, PNG, JPG up to 10MB"
              icon="upload"
            />
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const dropzoneElement = canvasElement.querySelector('.design-component')
const inputElement = dropzoneElement?.querySelector('input[type="file"]') as HTMLInputElement
await expect(dropzoneElement).toBeInTheDocument()
await expect(canvas.getByTestId('files-count')).toHaveTextContent('Files count: 0')
await expect(dropzoneElement).toHaveAttribute('aria-labelledby')
await expect(dropzoneElement).toHaveAttribute('aria-describedby')

await step('Upload and reset v-model:files without leaking attribute onto root label', async () => {
  const sampleFile = new File(['Sample text file'], 'sample.txt', { type: 'text/plain' })
  await userEvent.upload(inputElement, sampleFile)
  await waitFor(() => {
    expect(canvas.getByTestId('files-count')).toHaveTextContent('Files count: 1')
    expect(inputElement.files?.length).toBe(1)
    expect(dropzoneElement).not.toHaveAttribute('files')
  })

  await userEvent.click(canvas.getByTestId('reset-files-button'))
  await waitFor(() => {
    expect(canvas.getByTestId('files-count')).toHaveTextContent('Files count: 0')
    expect(inputElement.files?.length ?? 0).toBe(0)
  })
})
      `
    },
    {
      id: 'DropzoneSkeleton',
      name: {
        en: 'Skeleton',
        ru: 'Скелетон'
      },
      components: ['Skeleton'],
      template: `
        <DesignSkeleton :active="true">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
            <DesignComponent
              icon="upload"
              label="Loading upload area"
              description="Preparing file dropzone"
              isSkeleton
            />
          </div>
        </DesignSkeleton>
      `,
      play: `
const dropzoneElement = canvasElement.querySelector('.design-component')
await expect(dropzoneElement).toBeInTheDocument()
await expect(dropzoneElement).toHaveAttribute('aria-labelledby')
await expect(dropzoneElement).toHaveAttribute('aria-describedby')
      `
    },
    {
      id: 'DropzoneSlots',
      name: {
        en: 'Slots usage',
        ru: 'Использование слотов'
      },
      template: `
        <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
          <DesignComponent icon="upload">
            <template #default>
              <strong>Custom Upload Title</strong>
            </template>
            <template #description>
              <em>Custom description text</em>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const dropzoneElement = canvasElement.querySelector('.design-component')
await expect(canvas.getByText('Custom Upload Title')).toBeInTheDocument()
await expect(canvas.getByText('Custom description text')).toBeInTheDocument()
await expect(dropzoneElement).toHaveAttribute('aria-labelledby')
await expect(dropzoneElement).toHaveAttribute('aria-describedby')
      `
    },
    {
      id: 'DropzoneControl',
      name: {
        en: 'Programmatic control (open & clear)',
        ru: 'Программное управление (open и clear)'
      },
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" data-testid="expose-open-button" @click="openDialog">Open dialog</button>
            <button class="wiki-storybook-button" type="button" data-testid="expose-clear-button" @click="clearSelection">Clear files</button>
            <span class="wiki-storybook-item__label wiki-storybook-item__label--static" data-testid="expose-files-count">Selected: {{ files?.length || 0 }}</span>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
            <DesignComponent
              ref="dropzoneRef"
              v-model:files="files"
              icon="upload"
              label="Controlled Dropzone"
              description="Use buttons above to open or clear"
            />
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const inputElement = canvasElement.querySelector('.design-component input[type="file"]') as HTMLInputElement
const clickSpy = spyOn(inputElement, 'click').mockImplementation(() => {})

await step('Invoke exposed open() to trigger native input click', async () => {
  await userEvent.click(canvas.getByTestId('expose-open-button'))
  await expect(clickSpy).toHaveBeenCalledTimes(1)
})
clickSpy.mockRestore()

await step('Upload a file and invoke exposed clear()', async () => {
  await userEvent.upload(inputElement, new File(['Expose test'], 'expose.txt', { type: 'text/plain' }))
  await waitFor(() => {
    expect(canvas.getByTestId('expose-files-count')).toHaveTextContent('Selected: 1')
  })

  await userEvent.click(canvas.getByTestId('expose-clear-button'))
  await waitFor(() => {
    expect(canvas.getByTestId('expose-files-count')).toHaveTextContent('Selected: 0')
    expect(inputElement.value).toBe('')
  })
})
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (CONSTRUCTOR PROPS ONLY — NOT IN DOCUMENTATION)
    // =========================================================================
    {
      id: 'DropzoneTestIconAndAccessibility',
      name: {
        en: 'Test: Icon modifiers, custom ARIA IDs, and textDropzone fallbacks',
        ru: 'Тест: Модификаторы иконки, пользовательские ARIA ID и резервный textDropzone'
      },
      propsName: [
        'icon',
        'selected',
        'iconTurn',
        'iconHide',
        'iconDir',
        'iconPalette',
        'iconAttrs',
        'label',
        'labelId',
        'description',
        'descriptionId',
        'textDropzone'
      ],
      setup: `
      const resolveFallbackText = (): string => 'Function fallback dropzone text'
      return { resolveFallbackText }
      `,
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
            <DesignComponent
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
            <DesignComponent
              icon="upload"
              icon-hide
              text-dropzone="String fallback dropzone text"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
            <DesignComponent
              :icon="null"
              :text-dropzone="resolveFallbackText"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
            <DesignComponent
              :label="0"
              :description="0"
            />
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const dropzoneList = canvasElement.querySelectorAll('.design-component')
await expect(dropzoneList.length).toBe(4)

await expect(dropzoneList[0]).toHaveAttribute('aria-labelledby', 'wiki-test-dropzone-label')
await expect(dropzoneList[0]).toHaveAttribute('aria-describedby', 'wiki-test-dropzone-description')
await expect(canvasElement.querySelector('#wiki-test-dropzone-label')).toHaveTextContent('Styled Icon Zone')
await expect(canvasElement.querySelector('#wiki-test-dropzone-description')).toHaveTextContent('Custom ARIA IDs')

await expect(canvas.getByText('String fallback dropzone text')).toBeInTheDocument()
await expect(canvas.getByText('Function fallback dropzone text')).toBeInTheDocument()
await expect(dropzoneList[2]?.querySelector('.design-component__icon')).toBeNull()
await expect(dropzoneList[3]).toHaveTextContent('0')
      `
    },
    {
      id: 'DropzoneTestStatesAndCombinations',
      name: {
        en: 'Test: Disabled, readonly, coupled state combinations, and inputAttrs',
        ru: 'Тест: Disabled, readonly, комбинированные состояния и inputAttrs'
      },
      propsName: ['disabled', 'readonly', 'selected', 'iconTurn', 'iconHide', 'inputAttrs'],
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
            <DesignComponent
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
            <DesignComponent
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
            <DesignComponent
              icon="upload"
              label="Disabled + Readonly"
              disabled
              readonly
            />
          </div>
          <button class="wiki-storybook-button" type="button" data-testid="try-blocked-open" @click="tryBlockedOpen">Try blocked open</button>
          <span data-testid="blocked-counter">Blocked: {{ blockedCount }}</span>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const dropzoneList = canvasElement.querySelectorAll('.design-component')
await expect(dropzoneList.length).toBe(3)

await expect(dropzoneList[0]).toHaveClass('design-component--disabled')
await expect(dropzoneList[0]).toHaveAttribute('aria-disabled', 'true')
await expect(dropzoneList[0]).not.toHaveAttribute('aria-readonly')

await expect(dropzoneList[1]).toHaveClass('design-component--readonly')
await expect(dropzoneList[1]).toHaveAttribute('aria-readonly', 'true')
const readonlyInput = canvas.getByTestId('readonly-guarded-input') as HTMLInputElement
await expect(readonlyInput.disabled).toBe(true)

await expect(dropzoneList[2]).toHaveClass('design-component--disabled')
await expect(dropzoneList[2]).toHaveClass('design-component--readonly')
await expect(dropzoneList[2]).toHaveAttribute('aria-disabled', 'true')
await expect(dropzoneList[2]).toHaveAttribute('aria-readonly', 'true')

await step('Verify disabled and readonly block dragenter, drop, and open()', async () => {
  await fireEvent.dragEnter(readonlyInput)
  await expect(dropzoneList[1]).not.toHaveClass('design-component--enter')
  await fireEvent.drop(readonlyInput)
  await userEvent.click(canvas.getByTestId('try-blocked-open'))
  await expect(canvas.getByTestId('blocked-counter')).toHaveTextContent('Blocked: 0')
})
      `
    },
    {
      id: 'DropzoneTestDropAcceptMultipleAndEvents',
      name: {
        en: 'Test: Drag-and-drop, accept filtering, multiple mode, modelFiles, focus preservation, and all events',
        ru: 'Тест: Drag-and-drop, фильтрация accept, режим multiple, modelFiles, сохранение при фокусе и все события'
      },
      propsName: ['accept', 'multiple', 'files', 'modelFiles', 'inputAttrs'],
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group">
            <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
              <DesignComponent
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
              <DesignComponent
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
      `,
      play: `
const canvas = within(canvasElement)
const dropzoneList = canvasElement.querySelectorAll('.design-component')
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
  await waitFor(() => {
    expect(dropzoneList[0]).toHaveClass('design-component--enter')
  })
  await fireEvent.dragLeave(singleInput)
  await waitFor(() => {
    expect(dropzoneList[0]).not.toHaveClass('design-component--enter')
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
  await waitFor(() => {
    expect(canvas.getByTestId('single-result')).toHaveTextContent('Single: graphic.svg (1)')
    if (typeof DataTransfer === 'function') {
      expect(singleInput.files?.length).toBe(1)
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
  await waitFor(() => {
    expect(canvas.getByTestId('multi-result')).toHaveTextContent('Multi: 2')
    expect(multiInput.files?.length).toBe(2)
  })
})
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Dropzone'} type={'dropzone'}/>

<StorybookDescriptions componentName={'Value'} type={'v-model'}/>
<Canvas of={Component.DropzoneVModel}/>

<StorybookDescriptions componentName={'Style'} type={'isSkeleton'}/>
<Canvas of={Component.DropzoneSkeleton}/>
    `,
    slots: `
<Canvas of={Component.DropzoneSlots}/>
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<StorybookDescriptions componentName={'Slot'} type={'description'}/>
    `,
    events: `
<StorybookDescriptions componentName={'Event'} type={'input'}/>
<StorybookDescriptions componentName={'Event'} type={'change'}/>
<StorybookDescriptions componentName={'Event'} type={'focus'}/>
    `,
    expose: `
<Canvas of={Component.DropzoneControl}/>
<StorybookDescriptions componentName={'Expose'} type={'open'}/>
<StorybookDescriptions componentName={'Expose'} type={'clear'}/>
    `
  },
  ai: {
    render: `
<div
  :class="classDemo.item"
  style="position: relative; width: 240px; height: 160px;"
>
  <Dropzone v-bind="args"/>
</div>
    `,
    description: `
Dropzone component designed for file uploading via drag-and-drop or native file picker dialog. Coordinates file input rendering, dragover/drop handling, accept and multiple filtering, icon, label, description, and skeleton states.
Controlled via accept, multiple, disabled, readonly, icon, label, description, textDropzone, files, and modelFiles props. Emits input, inputLite, change, changeLite, focus, blur, update:files, and update:modelFiles events. Exposes open() and clear() methods.
    `
  }
}
