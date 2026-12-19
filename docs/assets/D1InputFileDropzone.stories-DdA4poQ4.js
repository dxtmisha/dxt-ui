import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{En as n,Rn as r,Rt as i,Tn as a,bn as o,f as s,gn as c,mn as l,s as u,vn as d,vr as f,y as ee,yr as te}from"./iframe-DVSrIVEG.js";import{t as ne}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as p,t as re}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{n as ie,t as ae}from"./TextInclude-HgYkUT2Z-CbQvfI5b.js";import{d as oe,f as se,n as ce,o as le,s as ue,t as m}from"./wiki-DjMatuzr.js";import{n as h,t as g}from"./D1Skeleton-F1XB6x8C.js";import{a as de,o as et}from"./D1FieldMessage-Ciq21YUq.js";import{n as tt,t as nt}from"./FieldMessage-DS--Z2fC.js";import{a as _,o as v}from"./D1Dropzone-C7k5otfg.js";import{a as y,o as b}from"./D1FieldLabel-DmLhBA8N.js";import{n as x,t as S}from"./FieldLabel-D-blRTIS.js";import{n as rt,t as it}from"./Dropzone-D1nfzl_p.js";var C,w,T,E,D;function O(){return(O=e((()=>{s(),re(),ie(),_(),y(),de(),l(),C=class{dropzone;files;constructor(e,t){this.dropzone=e,this.files=t}open=()=>{this.dropzone().expose.open?.()};onDropzoneInput=(e,t)=>{this.files().setFiles(t.value)}},w=class{props;emits;constructor(e,t){this.props=e,this.emits=t}setFiles(e){if(!e||e.length===0)return[];let t=this.props.maxFileSize,n=[],r=[];if(t!==void 0)for(let i of Array.from(e))i.size<=t?n.push(i):r.push(i);else n.push(...Array.from(e));return n.length>0&&this.emits?.(`add`,n),r.length>0&&this.emits?.(`reject`,r),n}},T=class extends ee{constructorItems={dropzone:{item:v,parameters:()=>[this.props,this.naming,this.components,()=>({accept:this.props.accept,multiple:this.props.multiple,disabled:this.props.disabled,readonly:this.props.readonly,isSkeleton:this.props.isSkeleton,textDropzone:this.i(`text`).dropzone,onInput:this.i(`eventItem`).onDropzoneInput})]},eventItem:{item:C,parameters:()=>[()=>this.i(`dropzone`),()=>this.i(`files`)]},files:{item:w,parameters:()=>[this.props,this.emits]},label:{item:b,canCreate:()=>b.is(this.props)||!!this.slots?.label,parameters:()=>[this.props,this.naming,this.components,()=>({isSkeleton:this.props.isSkeleton})]},message:{item:et,canCreate:()=>i(this.props.helperMessage)||i(this.props.warningMessage)||i(this.props.validationMessage)||!!this.props.fieldMessageAttrs,parameters:()=>[this.props,this.naming,this.components]},text:{item:ae,parameters:()=>[this.props]}};constructor(e,t,n,r,i,a,o){super(e,t,n,r,i,a,o)}get aria(){return{...p.labelledby(this.callInstance(`label`,e=>e.id)),...p.describedby(this.callInstance(`message`,e=>e.id))}}get expose(){return{open:()=>this.i(`eventItem`).open()}}},E=class extends u{item;constructor(e,t,n,r=T){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return this.item.expose}initClasses(){return{main:{},body:this.naming.getSubClass(`body`),dropzone:this.naming.getSubClass(`dropzone`)}}initStyles(){return{}}initRender(){return o(`div`,n(this.getAttrs(),{ref:this.element,class:this.classes?.value.main,style:this.styles?.value,...this.item.aria}),[...this.item.callInstance(`label`,e=>e.render(this.slots),[]),...this.renderBody(),...this.item.callInstance(`message`,e=>e.render(),[])])}renderBody=()=>[o(`div`,this.getKeyClass(`body`),this.renderDropzone())];renderDropzone=()=>this.item.i(`dropzone`).render(this.slots?.default?{default:this.slots.default}:void 0,{class:this.classes?.value.dropzone})},D={}})))()}var k;function A(){return(A=e((()=>{O(),k={...D}})))()}var j;function M(){return(M=e((()=>{l(),O(),rt(),x(),tt(),A(),j=d({name:`D1InputFileDropzone`,inheritAttrs:!1,__name:`D1InputFileDropzone`,props:a({dropzoneLabel:{},dropzoneDescription:{},dropzoneIcon:{},dropzoneAttrs:{},readonly:{type:Boolean},disabled:{type:Boolean},label:{},labelId:{},counter:{},counterShow:{type:Boolean},counterTemplate:{},counterId:{},maxlength:{},fieldCounterAttrs:{},required:{type:Boolean},fieldLabelAttrs:{},forceShowMessage:{type:Boolean},hasHtmlCode:{type:Boolean},warning:{type:Boolean},helperMessage:{},warningMessage:{},validationMessage:{},fieldMessageAttrs:{},helperId:{},warningId:{},validationId:{},isSkeleton:{type:Boolean},textDropzone:{type:[String,Function]},accept:{},multiple:{type:Boolean},maxFileSize:{}},k),emits:[`add`,`reject`],setup(e,{expose:t,emit:n}){let r=n,i=e,a=c(()=>({main:{"d1-inputFileDropzone":!0,"d1-inputFileDropzone--disabled":i.disabled,"d1-inputFileDropzone--readonly":i.readonly}})),o=c(()=>({})),s=new E(`d1.inputFileDropzone`,i,{emits:r,classes:a,styles:o,components:{dropzone:it,fieldLabel:S,fieldMessage:nt}}),l=s.render();return t(s.expose()),l}})})))()}var N;function P(){return(P=e((()=>{M(),N=j})))()}var F,I,L,R;function z(){return(z=e((()=>{m(),A(),F=[{name:`accept`,type:`string`},{name:`counter`,type:`string | number`},{name:`counterId`,type:`string`},{name:`counterShow`,type:`boolean`},{name:`counterTemplate`,type:`string`},{name:`disabled`,type:`boolean`},{name:`dropzoneAttrs`,type:`ConstrBind<DropzoneProps>`},{name:`dropzoneDescription`,type:`string | number`},{name:`dropzoneIcon`,type:`IconValue<IconProps>`},{name:`dropzoneLabel`,type:`NumberOrString`},{name:`fieldCounterAttrs`,type:`ConstrBind<FieldCounterProps>`},{name:`fieldLabelAttrs`,type:`ConstrBind<FieldLabelProps>`},{name:`fieldMessageAttrs`,type:`ConstrBind<FieldMessageProps>`},{name:`forceShowMessage`,type:`boolean`},{name:`hasHtmlCode`,type:`boolean`},{name:`helperId`,type:`string`},{name:`helperMessage`,type:`string`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`maxFileSize`,type:`number`},{name:`maxlength`,type:`string | number`},{name:`multiple`,type:`boolean`},{name:`readonly`,type:`boolean`},{name:`required`,type:`boolean`},{name:`textDropzone`,type:`TextValue`},{name:`validationId`,type:`string`},{name:`validationMessage`,type:`string`},{name:`warning`,type:`boolean`},{name:`warningId`,type:`string`},{name:`warningMessage`,type:`string`}],I=[{name:`default`,description:`Default slot / Слот по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]}],L=[{name:`add`,description:`Event triggered when files are added / Событие при добавлении файлов`,properties:[{name:`files`,type:`File[]`}]},{name:`reject`,description:`Event triggered when files are rejected due to maxFileSize / Событие при отклонении файлов из-за превышения maxFileSize`,properties:[{name:`files`,type:`File[]`}]}],R={component:`InputFileDropzone`,props:F,slots:I,events:L,defaults:k,wikiDesign:ce}})))()}var B;function V(){return(V=e((()=>{se(),le(),z(),B=new oe(R.component,R.props,R.defaults,R.wikiDesign,ue,ne)})))()}var at=t({InputFileDropzone:()=>q,InputFileDropzoneBasic:()=>J,InputFileDropzoneSkeleton:()=>Y,InputFileDropzoneSlots:()=>X,InputFileDropzoneTestStatesAndExpose:()=>Z,__namedExportsOrder:()=>Q,default:()=>K}),H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{f(),P(),V(),h(),l(),te(),{expect:H,within:U,userEvent:W,waitFor:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/InputFileDropzone`,component:N,parameters:{design:`d1`,docs:{description:{component:B.getDescription()}}},argTypes:B.getWiki(),args:B.getValues()},q={},J={name:`Базовое использование и событие Add`,render:()=>({components:{D1InputFileDropzone:N},setup(){let e=r([]),t=r([]);return{files:e,rejectedFiles:t,onAdd:t=>{e.value=[...e.value,...t]},onReject:e=>{t.value=[...t.value,...e]}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="ifd-story-count" class="wiki-storybook-item__label wiki-storybook-item__label--static">Files added: {{ files.length }}</span>
            <span data-testid="ifd-story-rejected" class="wiki-storybook-item__label wiki-storybook-item__label--static">Rejected: {{ rejectedFiles.length }}</span>
          </div>
          <D1InputFileDropzone
            label="Drop files here or click to upload"
            helperMessage="Supports PNG, JPG, PDF up to 5MB"
            accept="image/*,.pdf"
            multiple
            :maxFileSize="10"
            @add="onAdd"
            @reject="onReject"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=U(e);await H(t.getByTestId(`ifd-story-count`)).toHaveTextContent(`Files added: 0`),await H(t.getByTestId(`ifd-story-rejected`)).toHaveTextContent(`Rejected: 0`);let n=e.querySelector(`input[type="file"]`);await H(n).toHaveAttribute(`accept`,`image/*,.pdf`);let r=new File([`ok`],`sample.pdf`,{type:`application/pdf`}),i=new File([`toolargepayload`],`large.pdf`,{type:`application/pdf`});await W.upload(n,[r,i]),await G(async()=>{await H(t.getByTestId(`ifd-story-count`)).toHaveTextContent(`Files added: 1`),await H(t.getByTestId(`ifd-story-rejected`)).toHaveTextContent(`Rejected: 1`)})}},Y={name:`Скелетон`,render:()=>({components:{D1InputFileDropzone:N,D1Skeleton:g},template:`
        
        <D1Skeleton :active="true">
          <D1InputFileDropzone isSkeleton label="Drop files here" />
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`input[type="file"]`);await H(t).toBeInTheDocument()}},X={name:`Использование слотов`,render:()=>({components:{D1InputFileDropzone:N},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=U(e);await H(t.getByText(`Custom dropzone content slot`)).toBeInTheDocument()}},Z={name:`Тест: Disabled, readonly, валидация, maxFileSize и open()`,render:()=>({components:{D1InputFileDropzone:N},setup(){let e=r(null),t=r(!1);return{dropzoneReference:e,openTriggered:t,triggerOpen:()=>{e.value?.open(),t.value=!0}}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=U(e),n=t.getByTestId(`ifd-test-validation`);await H(n).toHaveAttribute(`aria-describedby`),await H(n.querySelector(`input[type="file"]`)).toHaveAttribute(`multiple`),await W.click(t.getByRole(`button`,{name:`Call open()`})),await H(t.getByTestId(`ifd-test-opened`)).toHaveTextContent(`true`)}},Q=[`InputFileDropzone`,`InputFileDropzoneBasic`,`InputFileDropzoneSkeleton`,`InputFileDropzoneSlots`,`InputFileDropzoneTestStatesAndExpose`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Базовое использование и событие Add',
  render: () => ({
    components: { D1InputFileDropzone },
    setup() {
      const files = ref<File[]>([])
      const rejectedFiles = ref<File[]>([])
      const onAdd = (newFiles: File[]) => {
        files.value = [...files.value, ...newFiles]
      }
      const onReject = (badFiles: File[]) => {
        rejectedFiles.value = [...rejectedFiles.value, ...badFiles]
      }
      return {
        files,
        rejectedFiles,
        onAdd,
        onReject
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="ifd-story-count" class="wiki-storybook-item__label wiki-storybook-item__label--static">Files added: {{ files.length }}</span>
            <span data-testid="ifd-story-rejected" class="wiki-storybook-item__label wiki-storybook-item__label--static">Rejected: {{ rejectedFiles.length }}</span>
          </div>
          <D1InputFileDropzone
            label="Drop files here or click to upload"
            helperMessage="Supports PNG, JPG, PDF up to 5MB"
            accept="image/*,.pdf"
            multiple
            :maxFileSize="10"
            @add="onAdd"
            @reject="onReject"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('ifd-story-count')).toHaveTextContent('Files added: 0')
    await expect(canvas.getByTestId('ifd-story-rejected')).toHaveTextContent('Rejected: 0')
    const input = canvasElement.querySelector('input[type="file"]') as HTMLInputElement
    await expect(input).toHaveAttribute('accept', 'image/*,.pdf')
    const smallFile = new File(['ok'], 'sample.pdf', { type: 'application/pdf' })
    const largeFile = new File(['toolargepayload'], 'large.pdf', { type: 'application/pdf' })
    await userEvent.upload(input, [smallFile, largeFile])
    await waitFor(async () => {
      await expect(canvas.getByTestId('ifd-story-count')).toHaveTextContent('Files added: 1')
      await expect(canvas.getByTestId('ifd-story-rejected')).toHaveTextContent('Rejected: 1')
    })
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}export{X as a,V as c,Y as i,q as n,$ as o,J as r,B as s,at as t};