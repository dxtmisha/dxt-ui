import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as r,bi as i,yi as a}from"./iframe-DcaNqZNv.js";import{n as s}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t as c}from"./wiki-_4Is9OVk.js";import{n as p,t as m}from"./D1Skeleton-D8JGZ40E.js";import{i as h,n as g,r as _,t as v}from"./D1Dropzone-CCPx04SI.js";var y,b,x,S;function C(){return(C=e((()=>{c(),h(),y=[{name:`accept`,type:`string`},{name:`blur`,type:`boolean`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`disabled`,type:`boolean`},{name:`files`,type:`FileList`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`inputAttrs`,type:`ConstrBind<Partial<Omit<HTMLInputElement, "style">>>`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`modelFiles`,type:`FileList`},{name:`multiple`,type:`boolean`},{name:`onUpdate:files`,type:`ModelUpdateHandler<FileList > | undefined`},{name:`onUpdate:modelFiles`,type:`ModelUpdateHandler<FileList > | undefined`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`textDropzone`,type:`TextValue`}],b=[{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]}],x=[{name:`blur`,description:`Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`change`,description:`Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<FileList | undefined>`}]},{name:`changeLite`,description:`Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<FileList | undefined>`}]},{name:`focus`,description:`Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`input`,description:`Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<FileList | undefined>`}]},{name:`inputLite`,description:`Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<FileList | undefined>`}]},{name:`update:files`,description:`Update files event/ Событие обновления файлов`,properties:[{name:`value`,type:`FileList | undefined`}]},{name:`update:modelFiles`,description:`Update model files event/ Событие обновления файлов модели`,properties:[{name:`value`,type:`FileList | undefined`}]}],S={component:`Dropzone`,props:y,slots:b,events:x,defaults:_,wikiDesign:u}})))()}var w;function T(){return(T=e((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,l,s)})))()}var E=t({Dropzone:()=>P,DropzoneControl:()=>R,DropzoneSkeleton:()=>I,DropzoneSlots:()=>L,DropzoneTestDropAcceptMultipleAndEvents:()=>V,DropzoneTestIconAndAccessibility:()=>z,DropzoneTestStatesAndCombinations:()=>B,DropzoneVModel:()=>F,__namedExportsOrder:()=>H,default:()=>N}),D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{a(),g(),T(),p(),r(),i(),{expect:D,within:O,userEvent:k,waitFor:A,fireEvent:j,spyOn:M}=__STORYBOOK_MODULE_TEST__,N={title:`Ui/Dropzone`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},P={render:e=>({components:{D1Dropzone:v},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
        <D1Dropzone v-bind="args"/>
      </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-dropzone`);await D(t).toBeInTheDocument(),await D(t?.tagName).toBe(`LABEL`);let n=t?.querySelector(`input[type="file"]`);await D(n).toBeInTheDocument()}},F={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1Dropzone:v},setup(){let e=n();return{files:e,resetFiles:()=>{e.value=void 0}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=O(e),r=e.querySelector(`.d1-dropzone`),i=r?.querySelector(`input[type="file"]`);await D(r).toBeInTheDocument(),await D(n.getByTestId(`files-count`)).toHaveTextContent(`Files count: 0`),await D(r).toHaveAttribute(`aria-labelledby`),await D(r).toHaveAttribute(`aria-describedby`),await t(`Upload and reset v-model:files without leaking attribute onto root label`,async()=>{let e=new File([`Sample text file`],`sample.txt`,{type:`text/plain`});await k.upload(i,e),await A(()=>{D(n.getByTestId(`files-count`)).toHaveTextContent(`Files count: 1`),D(i.files?.length).toBe(1),D(r).not.toHaveAttribute(`files`)}),await k.click(n.getByTestId(`reset-files-button`)),await A(()=>{D(n.getByTestId(`files-count`)).toHaveTextContent(`Files count: 0`),D(i.files?.length??0).toBe(0)})})}},I={name:`Скелетон`,render:()=>({components:{D1Dropzone:v,D1Skeleton:m},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-dropzone`);await D(t).toBeInTheDocument(),await D(t).toHaveAttribute(`aria-labelledby`),await D(t).toHaveAttribute(`aria-describedby`)}},L={name:`Использование слотов`,render:()=>({components:{D1Dropzone:v},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=e.querySelector(`.d1-dropzone`);await D(t.getByText(`Custom Upload Title`)).toBeInTheDocument(),await D(t.getByText(`Custom description text`)).toBeInTheDocument(),await D(n).toHaveAttribute(`aria-labelledby`),await D(n).toHaveAttribute(`aria-describedby`)}},R={name:`Программное управление (open и clear)`,render:()=>({components:{D1Dropzone:v},setup(){let e=n(null);return{dropzoneRef:e,files:n(),openDialog:()=>{e.value?.open()},clearSelection:()=>{e.value?.clear()}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=O(e),r=e.querySelector(`.d1-dropzone input[type="file"]`),i=M(r,`click`).mockImplementation(()=>{});await t(`Invoke exposed open() to trigger native input click`,async()=>{await k.click(n.getByTestId(`expose-open-button`)),await D(i).toHaveBeenCalledTimes(1)}),i.mockRestore(),await t(`Upload a file and invoke exposed clear()`,async()=>{await k.upload(r,new File([`Expose test`],`expose.txt`,{type:`text/plain`})),await A(()=>{D(n.getByTestId(`expose-files-count`)).toHaveTextContent(`Selected: 1`)}),await k.click(n.getByTestId(`expose-clear-button`)),await A(()=>{D(n.getByTestId(`expose-files-count`)).toHaveTextContent(`Selected: 0`),D(r.value).toBe(``)})})}},z={name:`Тест: Модификаторы иконки, пользовательские ARIA ID и резервный textDropzone`,render:()=>({components:{D1Dropzone:v},setup(){return{resolveFallbackText:()=>`Function fallback dropzone text`}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=e.querySelectorAll(`.d1-dropzone`);await D(n.length).toBe(4),await D(n[0]).toHaveAttribute(`aria-labelledby`,`wiki-test-dropzone-label`),await D(n[0]).toHaveAttribute(`aria-describedby`,`wiki-test-dropzone-description`),await D(e.querySelector(`#wiki-test-dropzone-label`)).toHaveTextContent(`Styled Icon Zone`),await D(e.querySelector(`#wiki-test-dropzone-description`)).toHaveTextContent(`Custom ARIA IDs`),await D(t.getByText(`String fallback dropzone text`)).toBeInTheDocument(),await D(t.getByText(`Function fallback dropzone text`)).toBeInTheDocument(),await D(n[2]?.querySelector(`.d1-dropzone__icon`)).toBeNull(),await D(n[3]).toHaveTextContent(`0`)}},B={name:`Тест: Disabled, readonly, комбинированные состояния и inputAttrs`,render:()=>({components:{D1Dropzone:v},setup(){let e=n(null),t=n(null),r=n(0);return{disabledRef:e,readonlyRef:t,blockedCount:r,incrementBlocked:()=>{r.value+=1},tryBlockedOpen:()=>{e.value?.open(),t.value?.open()}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=O(e),r=e.querySelectorAll(`.d1-dropzone`);await D(r.length).toBe(3),await D(r[0]).toHaveClass(`d1-dropzone--disabled`),await D(r[0]).toHaveAttribute(`aria-disabled`,`true`),await D(r[0]).not.toHaveAttribute(`aria-readonly`),await D(r[1]).toHaveClass(`d1-dropzone--readonly`),await D(r[1]).toHaveAttribute(`aria-readonly`,`true`);let i=n.getByTestId(`readonly-guarded-input`);await D(i.disabled).toBe(!0),await D(r[2]).toHaveClass(`d1-dropzone--disabled`),await D(r[2]).toHaveClass(`d1-dropzone--readonly`),await D(r[2]).toHaveAttribute(`aria-disabled`,`true`),await D(r[2]).toHaveAttribute(`aria-readonly`,`true`),await t(`Verify disabled and readonly block dragenter, drop, and open()`,async()=>{await j.dragEnter(i),await D(r[1]).not.toHaveClass(`d1-dropzone--enter`),await j.drop(i),await k.click(n.getByTestId(`try-blocked-open`)),await D(n.getByTestId(`blocked-counter`)).toHaveTextContent(`Blocked: 0`)})}},V={name:`Тест: Drag-and-drop, фильтрация accept, режим multiple, modelFiles, сохранение при фокусе и все события`,render:()=>({components:{D1Dropzone:v},setup(){let e=n(),t=n(),r=n([]),i=n(0),a=e=>{r.value=[...r.value,e]};return{singleFiles:e,multiModelFiles:t,emittedEvents:r,externalHookCalls:i,onInput:(e,t)=>{t.status&&a(`input:`+String(t.isFull))},onInputLite:e=>{a(`inputLite:`+String(e.isFull))},onChange:(e,t)=>{a(`change:`+String(t.isFull))},onChangeLite:e=>{a(`changeLite:`+String(e.isFull))},onUpdateFiles:e=>{a(`update:files:`+String(e?.length??0))},onUpdateModelFiles:e=>{a(`update:modelFiles:`+String(e?.length??0))},onFocus:e=>{a(`focus`)},onBlur:e=>{a(`blur`)},onExternalHook:()=>{i.value+=1}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=O(e),r=e.querySelectorAll(`.d1-dropzone`),i=n.getByTestId(`single-filtered-input`),a=n.getByTestId(`multi-modelfiles-input`),s=async e=>{if(typeof DataTransfer==`function`){let t=new DataTransfer;return e.forEach(e=>t.items.add(e)),t.files}let t=document.createElement(`input`);return t.type=`file`,t.multiple=!0,await k.upload(t,e),t.files},d=new File([`{"ignored":true}`],`rejected.json`,{type:`application/json`}),f=new File([`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" fill="#2563eb"/></svg>`],`graphic.svg`,{type:`image/svg+xml`}),l=new File([`Hello Dropzone`],`notes.txt`,{type:`text/plain`});await t(`Dragover activates --enter class and dragleave clears it`,async()=>{await j.dragOver(i),await A(()=>{D(r[0]).toHaveClass(`d1-dropzone--enter`)}),await j.dragLeave(i),await A(()=>{D(r[0]).not.toHaveClass(`d1-dropzone--enter`)})}),await t(`Dropping unaccepted file is rejected cleanly`,async()=>{let e=await s([d]);await j.drop(i,{dataTransfer:{files:e}}),await D(n.getByTestId(`single-result`)).toHaveTextContent(`Single: none (0)`)}),await t(`Dropping valid file emits all events and focus/blur preserves input.files`,async()=>{let e=await s([f]);await j.drop(i,{dataTransfer:{files:e}}),await A(()=>{D(n.getByTestId(`single-result`)).toHaveTextContent(`Single: graphic.svg (1)`),typeof DataTransfer==`function`&&D(i.files?.length).toBe(1)}),await j.focus(i),await j.blur(i),typeof DataTransfer==`function`&&await D(i.files?.length).toBe(1);let t=n.getByTestId(`events-result`).textContent??``;await D(t).toContain(`input:true`),await D(t).toContain(`inputLite:true`),await D(t).toContain(`change:true`),await D(t).toContain(`changeLite:true`),await D(t).toContain(`update:files:1`),await D(t).toContain(`update:modelFiles:1`),await D(t).toContain(`focus`),await D(t).toContain(`blur`),await D(n.getByTestId(`hooks-result`)).toHaveTextContent(`Hooks: 3`)}),await t(`Uploading multiple files to modelFiles dropzone accepts all matching files`,async()=>{await k.upload(a,[f,l]),await A(()=>{D(n.getByTestId(`multi-result`)).toHaveTextContent(`Multi: 2`),D(a.files?.length).toBe(2)})})}},H=[`Dropzone`,`DropzoneVModel`,`DropzoneSkeleton`,`DropzoneSlots`,`DropzoneControl`,`DropzoneTestIconAndAccessibility`,`DropzoneTestStatesAndCombinations`,`DropzoneTestDropAcceptMultipleAndEvents`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Dropzone },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
        <D1Dropzone v-bind="args"/>
      </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const dropzoneElement = canvasElement.querySelector('.d1-dropzone')
    await expect(dropzoneElement).toBeInTheDocument()
    await expect(dropzoneElement?.tagName).toBe('LABEL')
    const inputElement = dropzoneElement?.querySelector('input[type="file"]')
    await expect(inputElement).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
    template: \`
        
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
      
    \`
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
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1Dropzone, D1Skeleton },
    template: \`
        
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
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const dropzoneElement = canvasElement.querySelector('.d1-dropzone')
    await expect(dropzoneElement).toBeInTheDocument()
    await expect(dropzoneElement).toHaveAttribute('aria-labelledby')
    await expect(dropzoneElement).toHaveAttribute('aria-describedby')
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1Dropzone },
    template: \`
        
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
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const dropzoneElement = canvasElement.querySelector('.d1-dropzone')
    await expect(canvas.getByText('Custom Upload Title')).toBeInTheDocument()
    await expect(canvas.getByText('Custom description text')).toBeInTheDocument()
    await expect(dropzoneElement).toHaveAttribute('aria-labelledby')
    await expect(dropzoneElement).toHaveAttribute('aria-describedby')
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
    template: \`
        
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
      
    \`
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
      await waitFor(() => {
        expect(canvas.getByTestId('expose-files-count')).toHaveTextContent('Selected: 1')
      })

      await userEvent.click(canvas.getByTestId('expose-clear-button'))
      await waitFor(() => {
        expect(canvas.getByTestId('expose-files-count')).toHaveTextContent('Selected: 0')
        expect(inputElement.value).toBe('')
      })
    })
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Модификаторы иконки, пользовательские ARIA ID и резервный textDropzone',
  render: () => ({
    components: { D1Dropzone },
    setup() {
      const resolveFallbackText = (): string => 'Function fallback dropzone text'
      return { resolveFallbackText }
    },
    template: \`
        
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
      
    \`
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
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
    template: \`
        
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
      
    \`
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
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
    template: \`
        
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
      
    \`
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
      await waitFor(() => {
        expect(dropzoneList[0]).toHaveClass('d1-dropzone--enter')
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
  }
}`,...V.parameters?.docs?.source}}}})))()}export{L as a,w as c,I as i,T as l,P as n,F as o,R as r,U as s,E as t};