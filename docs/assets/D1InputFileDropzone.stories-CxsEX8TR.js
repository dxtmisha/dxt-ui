import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as c,bi as h,yi as a}from"./iframe-DcaNqZNv.js";import{n as s}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t}from"./wiki-_4Is9OVk.js";import{n as p,t as m}from"./D1Skeleton-D8JGZ40E.js";import{i,n as g,r as _,t as v}from"./D1InputFileDropzone-DvVKVG-e.js";var y,b,x,S;function C(){return(C=n((()=>{t(),i(),y=[{name:`accept`,type:`string`},{name:`counter`,type:`string | number`},{name:`counterId`,type:`string`},{name:`counterShow`,type:`boolean`},{name:`counterTemplate`,type:`string`},{name:`disabled`,type:`boolean`},{name:`dropzoneAttrs`,type:`ConstrBind<DropzoneProps>`},{name:`dropzoneDescription`,type:`NumberOrString`},{name:`dropzoneIcon`,type:`IconValue<IconProps>`},{name:`dropzoneLabel`,type:`NumberOrString`},{name:`fieldCounterAttrs`,type:`ConstrBind<FieldCounterProps>`},{name:`fieldLabelAttrs`,type:`ConstrBind<FieldLabelProps>`},{name:`fieldMessageAttrs`,type:`ConstrBind<FieldMessageProps>`},{name:`forceShowMessage`,type:`boolean`},{name:`hasHtmlCode`,type:`boolean`},{name:`helperId`,type:`string`},{name:`helperMessage`,type:`string`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`maxFileSize`,type:`number`},{name:`maxlength`,type:`string | number`},{name:`multiple`,type:`boolean`},{name:`readonly`,type:`boolean`},{name:`required`,type:`boolean`},{name:`textDropzone`,type:`TextValue`},{name:`validationId`,type:`string`},{name:`validationMessage`,type:`string`},{name:`warning`,type:`boolean`},{name:`warningId`,type:`string`},{name:`warningMessage`,type:`string`}],b=[{name:`default`,description:`Default slot / Слот по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]}],x=[{name:`add`,description:`Event triggered when files are added / Событие при добавлении файлов`,properties:[{name:`files`,type:`File[]`}]},{name:`reject`,description:`Event triggered when files are rejected due to maxFileSize / Событие при отклонении файлов из-за превышения maxFileSize`,properties:[{name:`files`,type:`File[]`}]}],S={component:`InputFileDropzone`,props:y,slots:b,events:x,defaults:_,wikiDesign:u}})))()}var w;function T(){return(T=n((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,l,s)})))()}var E=r({InputFileDropzone:()=>j,InputFileDropzoneSkeleton:()=>M,InputFileDropzoneSlots:()=>N,InputFileDropzoneTestStatesAndExpose:()=>P,__namedExportsOrder:()=>F,default:()=>A}),D,O,k,A,j,M,N,P,F;function I(){return(I=n((()=>{a(),g(),T(),p(),c(),h(),{expect:D,within:O,userEvent:k}=__STORYBOOK_MODULE_TEST__,A={title:`Ui/InputFileDropzone`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},j={},M={name:`Скелетон`,render:()=>({components:{D1InputFileDropzone:v,D1Skeleton:m},template:`
        
        <D1Skeleton :active="true">
          <D1InputFileDropzone isSkeleton label="Drop files here" />
        </D1Skeleton>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`input[type="file"]`);await D(r).toBeInTheDocument()}},N={name:`Использование слотов`,render:()=>({components:{D1InputFileDropzone:v},template:`
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
          <D1InputFileDropzone>
            <template #label>
              <strong>Custom Document Label</strong>
            </template>
            <template #default>
              <em>Custom dropzone content slot</em>
            </template>
          </D1InputFileDropzone>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=O(n);await D(r.getByText(`Custom dropzone content slot`)).toBeInTheDocument()}},P={name:`Тест: Disabled, readonly, валидация, maxFileSize и open()`,render:()=>({components:{D1InputFileDropzone:v},setup(){let n=e(null),r=e(!1);return{dropzoneReference:n,openTriggered:r,triggerOpen:()=>{n.value?.open(),r.value=!0}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="triggerOpen">Call open()</button>
            <span data-testid="ifd-test-opened">{{ openTriggered }}</span>
          </div>
          <D1InputFileDropzone
            ref="dropzoneReference"
            data-testid="ifd-test-validation"
            label="Required files"
            :multiple="true"
            textDropzone="Custom prompt"
            validationMessage="File is required"
            warningMessage="Only small files"
          />
          <D1InputFileDropzone data-testid="ifd-test-disabled" :disabled="true" label="Disabled dropzone" />
          <D1InputFileDropzone data-testid="ifd-test-readonly" :readonly="true" label="Readonly dropzone" />
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=O(n),e=r.getByTestId(`ifd-test-validation`);await D(e).toHaveAttribute(`aria-describedby`),await D(e.querySelector(`input[type="file"]`)).toHaveAttribute(`multiple`),await k.click(r.getByRole(`button`,{name:`Call open()`})),await D(r.getByTestId(`ifd-test-opened`)).toHaveTextContent(`true`)}},F=[`InputFileDropzone`,`InputFileDropzoneSkeleton`,`InputFileDropzoneSlots`,`InputFileDropzoneTestStatesAndExpose`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1InputFileDropzone, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <D1InputFileDropzone isSkeleton label="Drop files here" />
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const dropzone = canvasElement.querySelector('input[type="file"]')
    await expect(dropzone).toBeInTheDocument()
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1InputFileDropzone },
    template: \`
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
          <D1InputFileDropzone>
            <template #label>
              <strong>Custom Document Label</strong>
            </template>
            <template #default>
              <em>Custom dropzone content slot</em>
            </template>
          </D1InputFileDropzone>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Custom dropzone content slot')).toBeInTheDocument()
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Disabled, readonly, валидация, maxFileSize и open()',
  render: () => ({
    components: { D1InputFileDropzone },
    setup() {
      const dropzoneReference = ref<InputFileDropzoneExpose | null>(null)
      const openTriggered = ref(false)
      return {
        dropzoneReference,
        openTriggered,
        triggerOpen: () => {
          dropzoneReference.value?.open()
          openTriggered.value = true
        }
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="triggerOpen">Call open()</button>
            <span data-testid="ifd-test-opened">{{ openTriggered }}</span>
          </div>
          <D1InputFileDropzone
            ref="dropzoneReference"
            data-testid="ifd-test-validation"
            label="Required files"
            :multiple="true"
            textDropzone="Custom prompt"
            validationMessage="File is required"
            warningMessage="Only small files"
          />
          <D1InputFileDropzone data-testid="ifd-test-disabled" :disabled="true" label="Disabled dropzone" />
          <D1InputFileDropzone data-testid="ifd-test-readonly" :readonly="true" label="Readonly dropzone" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const validationElement = canvas.getByTestId('ifd-test-validation')
    await expect(validationElement).toHaveAttribute('aria-describedby')
    await expect(validationElement.querySelector('input[type="file"]')).toHaveAttribute('multiple')

    await userEvent.click(canvas.getByRole('button', { name: 'Call open()' }))
    await expect(canvas.getByTestId('ifd-test-opened')).toHaveTextContent('true')
  }
}`,...P.parameters?.docs?.source}}}})))()}export{I as a,N as i,j as n,w as o,M as r,T as s,E as t};