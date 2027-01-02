import{n as H,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{At as n,Ft as r,O,Pr as _,Tn as v,Tr as g,V as ee,Vn as c,Yn as l,Yt as te,b,bi as ne,dr,fr as ie,i as ae,ln as d,or as f,ot,rr,w as ce,yi as le,yn as ue}from"./iframe-DcaNqZNv.js";import{n as de}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as p,t as m}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as et,t as tt}from"./TextInclude-CM-xnE9r-DAdbgQJp.js";import{a as nt,i}from"./actions-CuaJhJ1b.js";import{o as rt,s}from"./image-AM05rasv.js";import{a as it,c as at,i as oe,l as st,n as ct,o as lt,r as ut,s as dt,t as en,u as tn}from"./FieldElementInclude-CaOPoU2O-CfZnuKcb.js";import{a as nn,i as rn}from"./fieldLabel-BqvdHlsO.js";import{a as an,i as on}from"./fieldMessage-D_JPwqxE.js";import{a,d as sn,f as cn,l as ln,n as un,o,t as y}from"./wiki-_4Is9OVk.js";import{n as u,t as dn}from"./Actions-DjYgcVtT.js";import{n as er,t as tr}from"./D1Skeleton-D8JGZ40E.js";import{n as nr,t as se}from"./FieldMessage-D5-As9k9.js";import{a as ir,o as ar}from"./D1ImageCrop-CzEQni5j.js";import{n as or,t as sr}from"./ImageCrop-Dvl7xrJ1.js";import{n as cr,t as lr}from"./FieldLabel-BDO5kCd-.js";import{a as ur,o as re}from"./D1Dropzone-CCPx04SI.js";import{n as ei,t as ti}from"./Dropzone-FND7eG3m.js";var x,S,C,w,T,E;function D(){return(D=H((()=>{c(),b(),rt(),m(),st(),en(),tt(),nt(),ur(),rn(),on(),ar(),x=class{dropzone;event;files;constructor(e,t,n){this.dropzone=e,this.event=t,this.files=n}onCropResize=e=>{this.event().isEnabled()&&(this.files().setCrop(e.coordinator),this.event().onValue())};onDropzoneInput=async(e,t)=>{await this.files().setFiles(t.value)!==void 0&&this.event().onAndChange(e)};open=()=>{this.dropzone().expose.open?.()}},S=class{props;value;file=_();activeFileRequest=0;constructor(e,t){this.props=e,this.value=t}get crop(){return this.get()?.crop}get src(){return this.get()?.value}hasImage(){return!!this.src}get(){let e=this.value().item.value;if(n(e)&&e)return{value:e,crop:this.props.crop};if(r(e))return e}setCrop(e){let t=this.get();t&&this.updateValue({...t,crop:e})}async setFile(e){let t=++this.activeFileRequest;if(!e){this.file.value=void 0;return}let n=await this.processFile(e);if(t===this.activeFileRequest&&n){let r=await this.getDimensions(n);return t===this.activeFileRequest?(this.file.value=e,this.updateValue({value:n,name:e.name,type:e.type,size:e.size,width:r?.width,height:r?.height,lastModified:e.lastModified,crop:this.props.crop,file:e}),n):void 0}}async setFiles(e){if(e&&e.length>0)return this.setFile(e[0])}async getDimensions(e){try{let t=await s.createImage(e);if(r(t)&&`width`in t&&`height`in t)return{width:t.width,height:t.height}}catch{}}async processFile(e){if(!s.isImage(e)||this.props.maxFileSize&&e.size>this.props.maxFileSize)return;let t=await s.getImageDataUrl(e);if(t)return ot(t,this.props.maxPixel??1280)}updateValue(e){this.value().item.value=e}},C=class extends ce{props;files;fileSize=_();item=_();updateToken=0;constructor(e,t){super(),this.props=e,this.files=t}isCounter(){switch(this.props.counterType){case`hide`:return!1;case`pixel`:return!!this.props.maxPixel||!d(this.get());case`size`:return!!this.props.maxFileSize||!d(this.getFileSize());default:return this.isFileSize()?!!this.props.maxFileSize||!d(this.getFileSize()):!!this.props.maxPixel||!d(this.get())||!d(this.getFileSize())}}isFileSize(){return!(!this.props.maxFileSize||this.props.maxPixel)}get(){return this.item.value}getCounter(){switch(this.props.counterType){case`hide`:return;case`pixel`:return this.get();case`size`:return this.getFileSize();default:return this.isFileSize()?this.getFileSize():this.get()??this.getFileSize()}}getExtra(){return{counter:this.getCounter(),maxlength:this.getMaxlength(),counterShow:this.isCounter()}}getFileSize(){return this.fileSize.value}getMaxlength(){switch(this.props.counterType){case`hide`:return;case`pixel`:return this.props.maxPixel;case`size`:return this.props.maxFileSize;default:return this.isFileSize()?this.props.maxFileSize:this.props.maxPixel}}update=async e=>{let t=++this.updateToken,n=this.files(),[r,O]=e??[n.src,n.file.value];this.setFileSize(r,O),await this.setSize(r,t)};onMounted=()=>{this.stopWatch(),this.registerWatch(g([()=>this.files().src,()=>this.files().file.value],this.update)),this.update()};onUnmounted=()=>{this.stopWatch(),this.updateToken+=1};setFileSize(e,t){if(!e)this.fileSize.value=void 0;else if(t)this.fileSize.value=t.size;else{if(e.startsWith(`data:`)){let t=e.indexOf(`,`);if(t!==-1){let n=e.slice(0,t).toLowerCase(),r=e.slice(t+1);if(r&&n.includes(`;base64`)){let e=r.endsWith(`==`)?2:+!!r.endsWith(`=`);this.fileSize.value=Math.max(0,Math.floor(r.length*3/4)-e);return}}}this.fileSize.value=void 0}}async setSize(e,t=this.updateToken){if(e&&v())try{let n=await s.createImage(e);if(t!==this.updateToken)return;if(r(n)&&`width`in n&&`height`in n){this.item.value=Math.max(n.width,n.height);return}}catch{}t===this.updateToken&&(this.item.value=void 0)}},w=class extends ae{inputId=te();constructorItems={actions:{item:i,canCreate:()=>this.i(`files`).hasImage()&&!this.props.disabled&&!this.props.readonly,parameters:()=>[()=>this.getActionsProps(),this.naming,this.components,()=>{let e=[{icon:this.props.iconUpload,label:this.i(`text`).change,onClick:this.i(`eventItem`).open},{icon:this.props.iconClose,label:this.i(`text`).cancel,onClick:this.clear}];return{list:this.props.isSkeleton?i.toSkeletonList(e):e}}]},attributes:{item:oe,parameters:()=>[this.props,void 0,void 0,void 0,`file`]},change:{item:it,parameters:()=>[this.props]},code:{item:lt,parameters:()=>[this.props]},dropzone:{item:re,parameters:()=>[this.props,this.naming,this.components,()=>({accept:this.props.accept,disabled:this.props.disabled,readonly:this.props.readonly,isSkeleton:this.props.isSkeleton,inputAttrs:{...this.i(`attributes`).listForInput,id:this.inputId,tabindex:this.i(`files`).hasImage()?-1:void 0},onInput:this.i(`eventItem`).onDropzoneInput,onFocus:this.i(`event`).onFocus,onBlur:this.i(`event`).onBlur})]},elementItem:{item:ct,parameters:()=>[this.props,this.element]},event:dt.getConstrItem(this.props,this.i.bind(this),this.emits,()=>this.callInstance(`form`,e=>e)),eventItem:{item:x,parameters:()=>[()=>this.i(`dropzone`),()=>this.i(`event`),()=>this.i(`files`)]},files:{item:S,parameters:()=>[this.props,()=>this.i(`value`)]},form:tn.getConstrItem(this.props,this.i.bind(this),()=>this.focus()),imageCrop:{item:ir,canCreate:()=>this.i(`files`).hasImage(),parameters:()=>[this.props,this.naming,this.components,()=>({value:this.i(`files`).crop,image:this.i(`files`).src,disabled:this.props.disabled,readonly:this.props.readonly,onResize:this.i(`eventItem`).onCropResize})]},label:{item:nn,parameters:()=>[this.props,this.naming,this.components,()=>({...this.i(`size`).getExtra(),isSkeleton:this.props.isSkeleton}),void 0,()=>this.inputId,()=>this.i(`size`).isCounter()]},message:{item:an,parameters:()=>[this.props,this.naming,this.components,void 0,void 0,()=>this.i(`validation`).message]},size:{item:C,parameters:()=>[this.props,()=>this.i(`files`)]},text:et.getConstrItem(this.props),validation:ut.getConstrItem(this.props,this.i.bind(this),this.isMounted),value:{item:at,parameters:()=>[this.props,()=>this.i(`elementItem`)]}};constructor(e,t,n,r,O,_,v){super(e,t,n,r,O,_,v),this.i(`event`),this.i(`validation`),this.callInstance(`form`,e=>e)}get aria(){let e=ue(this.props.label)||!!this.slots?.label;return{...p.role(`group`),...p.labelledby(e?this.i(`label`).labelId:void 0),...p.describedby(this.i(`message`).id)}}get classes(){return{[this.naming.getStatusClass(`hasImage`)]:this.i(`files`).hasImage()}}clear=()=>{this.i(`event`).isEnabled()&&(this.i(`files`).file.value=void 0,this.i(`event`).onClear())};focus(){this.i(`elementItem`).focus(`input[type="file"]`)}getActionsProps(){return this.props.isSkeleton?i.getSkeletonProps(this.props):this.props}},T=class extends O{item;constructor(e,t,n,r=w){super(e,t,n),this.item=this.createLogic(r)}renderBody=()=>[f(`div`,{class:this.classes?.value.body},[...this.item.callInstance(`imageCrop`,e=>this.item.i(`files`).hasImage()?e.render(void 0,{class:this.classes?.value.crop}):[],[]),...this.item.i(`dropzone`).render(void 0,{class:this.classes?.value.dropzone})])];initClasses(){return{main:this.item.classes,body:this.naming.getSubClass(`body`),crop:this.naming.getSubClass(`crop`),dropzone:this.naming.getSubClass(`dropzone`),actions:this.naming.getSubClass(`actions`)}}initExpose(){return{...this.item.i(`value`).expose(),...this.item.i(`validation`).expose(),toFocus:()=>this.item.focus(),open:this.item.i(`eventItem`).open,clear:this.item.clear}}initRender(){return f(`div`,ie(this.getAttrs(),this.item.aria,this.getRootBindings()),[...this.item.i(`label`).render(this.slots),...this.renderBody(),...this.item.callInstance(`actions`,e=>this.item.i(`files`).hasImage()&&!this.props.disabled&&!this.props.readonly?e.render(void 0,{class:this.classes?.value.actions}):[],[]),...this.item.i(`message`).render()])}},E={accept:`image/*`,counterType:`auto`}})))()}var h,k;function A(){return(A=H((()=>{D(),h={size:[`sm`,`md`,`lg`]},k={...E,iconUpload:`edit`,iconClose:`close`,size:`md`}})))()}var j;function M(){return(M=H((()=>{c(),b(),D(),u(),ei(),cr(),nr(),or(),A(),j=rr({name:`D1InputImage`,inheritAttrs:!1,__name:`D1InputImage`,props:dr({actionsHide:{type:Boolean},actionsAttrs:{},dropzoneLabel:{},dropzoneDescription:{},dropzoneIcon:{},dropzoneAttrs:{},readonly:{type:Boolean},disabled:{type:Boolean},modelValue:{},"onUpdate:value":{type:[Function,Array]},"onUpdate:modelValue":{type:[Function,Array]},placeholder:{},value:{},detail:{},name:{},id:{},required:{type:Boolean},autofocus:{type:Boolean},tabindex:{},form:{},validationCode:{},validationMessage:{},match:{},inputAttrs:{},minlength:{},maxlength:{},autocomplete:{},autocapitalize:{},inputMode:{},enterKeyHint:{},spellcheck:{type:[Boolean,String]},autocorrect:{},multiple:{type:Boolean},accept:{},capture:{type:[String,Boolean]},maxFileSize:{},label:{},labelId:{},counter:{},counterShow:{type:Boolean},counterTemplate:{},counterId:{},fieldCounterAttrs:{},fieldLabelAttrs:{},forceShowMessage:{type:Boolean},hasHtmlCode:{type:Boolean},warning:{type:Boolean},helperMessage:{},warningMessage:{},fieldMessageAttrs:{},helperId:{},warningId:{},validationId:{},imageCropAttrs:{},isSkeleton:{type:Boolean},textCancel:{type:[String,Function]},textChange:{type:[String,Function]},counterType:{},crop:{},maxPixel:{},iconUpload:{},iconClose:{},size:{}},k),emits:[`update:value`,`update:modelValue`,`input`,`inputLite`,`change`,`changeLite`,`focus`,`blur`],setup(e,{expose:t,emit:n}){let r=e,O=l(()=>({main:{"d1-inputImage":!0,"d1-inputImage--disabled":r.disabled,"d1-inputImage--readonly":r.readonly,[`d1-inputImage--size--${r.size}`]:ee(h.size,r.size)}})),_=l(()=>({})),v=new T(`d1.inputImage`,r,{emits:n,classes:O,styles:_,components:{actions:dn,dropzone:ti,fieldLabel:lr,fieldMessage:se,imageCrop:sr},compMod:{actions:{flexible:`adaptiveSm`,buttonAttrs:{size:`xs`,secondary:!0,palette:`neutral`},paddingByIndent:!1}}}),g=v.render();return t(v.expose()),g}})})))()}var N;function P(){return(P=H((()=>{M(),N=j})))()}var F,I,L,R;function z(){return(z=H((()=>{y(),A(),F=[{name:`accept`,type:`string`},{name:`actionsAttrs`,type:`ConstrBind<ActionsProps>`},{name:`actionsHide`,type:`boolean`},{name:`autocapitalize`,type:`string`,option:[`off`,`none`,`sentences`,`words`,`characters`]},{name:`autocomplete`,type:`string`},{name:`autocorrect`,type:`string`,option:[`on`,`off`]},{name:`autofocus`,type:`boolean`},{name:`capture`,type:`string | boolean`},{name:`counter`,type:`string | number`},{name:`counterId`,type:`string`},{name:`counterShow`,type:`boolean`},{name:`counterTemplate`,type:`string`},{name:`counterType`,type:`string`,option:[`auto`,`pixel`,`size`,`hide`]},{name:`crop`,type:`CropAreaCoordinator`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`dropzoneAttrs`,type:`ConstrBind<DropzoneProps>`},{name:`dropzoneDescription`,type:`NumberOrString`},{name:`dropzoneIcon`,type:`IconValue<IconProps>`},{name:`dropzoneLabel`,type:`NumberOrString`},{name:`enterKeyHint`,type:`string`,option:[`enter`,`done`,`go`,`next`,`previous`,`search`,`send`]},{name:`fieldCounterAttrs`,type:`ConstrBind<FieldCounterProps>`},{name:`fieldLabelAttrs`,type:`ConstrBind<FieldLabelProps>`},{name:`fieldMessageAttrs`,type:`ConstrBind<FieldMessageProps>`},{name:`forceShowMessage`,type:`boolean`},{name:`form`,type:`string`},{name:`hasHtmlCode`,type:`boolean`},{name:`helperId`,type:`string`},{name:`helperMessage`,type:`string`},{name:`iconClose`,type:`string`},{name:`iconUpload`,type:`string`},{name:`id`,type:`string | number`},{name:`imageCropAttrs`,type:`ConstrBind<ImageCropProps>`},{name:`inputAttrs`,type:`ConstrBind<Record<string, any>>`},{name:`inputMode`,type:`string`,option:[`none`,`text`,`decimal`,`numeric`,`tel`,`search`,`email`,`url`]},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`match`,type:`FieldMatch`},{name:`maxFileSize`,type:`number`},{name:`maxlength`,type:`string | number`},{name:`maxPixel`,type:`number`},{name:`minlength`,type:`NumberOrString`},{name:`modelValue`,type:`InputImageItem`},{name:`multiple`,type:`boolean`},{name:`name`,type:`string`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<InputImageItem>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<InputImageItem>`},{name:`placeholder`,type:`string`},{name:`readonly`,type:`boolean`},{name:`required`,type:`boolean`},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]},{name:`spellcheck`,type:`string`,option:[`true`,`false`]},{name:`tabindex`,type:`number`},{name:`textCancel`,type:`TextValue`},{name:`textChange`,type:`TextValue`},{name:`validationCode`,type:`FieldValidityCode`},{name:`validationId`,type:`string`},{name:`validationMessage`,type:`string`},{name:`value`,type:`InputImageItem`},{name:`warning`,type:`boolean`},{name:`warningId`,type:`string`},{name:`warningMessage`,type:`string`}],I=[{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]}],L=[{name:`blur`,description:`Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`change`,description:`Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<FieldFileValue>`}]},{name:`changeLite`,description:`Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<FieldFileValue>`}]},{name:`focus`,description:`Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`input`,description:`Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<FieldFileValue>`}]},{name:`inputLite`,description:`Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<FieldFileValue>`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`FieldFileValue`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`FieldFileValue`}]}],R={component:`InputImage`,props:F,slots:I,events:L,defaults:k,wikiDesign:un}})))()}var B;function V(){return(V=H((()=>{cn(),o(),z(),B=new sn(R.component,R.props,R.defaults,R.wikiDesign,ln,de)})))()}var t=e({InputImage:()=>q,InputImageSkeleton:()=>Y,InputImageSlots:()=>X,InputImageTestStatesAndExpose:()=>Z,InputImageVModel:()=>J,__namedExportsOrder:()=>Q,default:()=>K}),U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=H((()=>{le(),P(),V(),er(),c(),o(),ne(),{expect:U,within:W,userEvent:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/InputImage`,component:N,parameters:{design:`d1`,docs:{description:{component:B.getDescription()}}},argTypes:B.getWiki(),args:B.getValues()},q={render:e=>({components:{D1InputImage:N},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
        <D1InputImage v-bind="args"/>
      </div>
    `})},J={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1InputImage:N},setup(){return{image1:a,value:_({value:a,crop:[10,15,10,15]})}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="input-image-crop">Current crop: {{ value?.crop }}</span>
            <button type="button" class="wiki-storybook-button" @click="value = undefined">Clear</button>
            <button type="button" class="wiki-storybook-button" @click="value = { value: image1, crop: [20, 20, 20, 20] }">Reset crop</button>
          </div>

          <D1InputImage
            label="User avatar"
            helperMessage="Drop an image here or click to select"
            v-model="value"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=W(e);await U(t.getByTestId(`input-image-crop`)).toHaveTextContent(`[ 10, 15, 10, 15 ]`),await G.click(t.getByRole(`button`,{name:`Clear`})),await U(t.getByTestId(`input-image-crop`)).toHaveTextContent(`Current crop:`),await G.click(t.getByRole(`button`,{name:`Reset crop`})),await U(t.getByTestId(`input-image-crop`)).toHaveTextContent(`[ 20, 20, 20, 20 ]`)}},Y={name:`Скелетон`,render:()=>({components:{D1InputImage:N,D1Skeleton:tr},template:`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
            <D1InputImage isSkeleton />
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`input[type="file"]`);await U(t).toBeInTheDocument()}},X={name:`Использование слотов`,render:()=>({components:{D1InputImage:N},template:`
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
          <D1InputImage label="Image label">
            <template #label>
              <strong>Custom Image Uploader Label</strong>
            </template>
          </D1InputImage>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=W(e);await U(t.getByText(`Custom Image Uploader Label`)).toBeInTheDocument()}},Z={name:`Тест: Состояния, валидация, counterType и методы expose`,render:()=>({components:{D1InputImage:N},setup(){let e=_(null),t=_({value:a,crop:[0,0,0,0]}),n=_(``),r=_(``);return{imageRef:e,val:t,snapshot:n,validResult:r,setSample:()=>{e.value?.setValue({value:a,crop:[12,12,12,12]}),n.value=JSON.stringify(e.value?.getValue()?.crop??null)},clearSample:()=>{e.value?.clear(),n.value=String(e.value?.getValue()??`empty`)},checkSample:()=>{let t=e.value?.checkValidity(),n=e.value?.getValidationMessage()??``;r.value=t?`valid`:`invalid:`+n}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="setSample">Set via expose</button>
            <button type="button" class="wiki-storybook-button" @click="clearSample">Clear via expose</button>
            <button type="button" class="wiki-storybook-button" @click="checkSample">Check validity</button>
            <span data-testid="input-image-test-snapshot">{{ snapshot }}</span>
            <span data-testid="input-image-test-validity">{{ validResult }}</span>
          </div>
          <D1InputImage
            ref="imageRef"
            data-testid="input-image-test-expose"
            label="Expose field"
            textChange="Replace"
            textCancel="Remove"
            counterType="hide"
            v-model="val"
          />
          <D1InputImage
            data-testid="input-image-test-validation"
            label="Required image"
            :required="true"
            validationMessage="Image is required"
          />
          <D1InputImage data-testid="input-image-test-disabled" :disabled="true" label="Disabled image" />
          <D1InputImage data-testid="input-image-test-readonly" :readonly="true" label="Readonly image" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=W(e),n=t.getByTestId(`input-image-test-validation`);await U(n).toHaveAttribute(`aria-describedby`),await U(t.getByText(`Image is required`)).toBeInTheDocument(),await G.click(t.getByRole(`button`,{name:`Set via expose`})),await U(t.getByTestId(`input-image-test-snapshot`)).toHaveTextContent(`[12,12,12,12]`),await G.click(t.getByRole(`button`,{name:`Clear via expose`})),await U(t.getByTestId(`input-image-test-snapshot`)).toHaveTextContent(`empty`),await G.click(t.getByRole(`button`,{name:`Check validity`})),await U(t.getByTestId(`input-image-test-validity`)).toHaveTextContent(`valid`)}},Q=[`InputImage`,`InputImageVModel`,`InputImageSkeleton`,`InputImageSlots`,`InputImageTestStatesAndExpose`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1InputImage },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
        <D1InputImage v-bind="args"/>
      </div>
    \`
  })
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1InputImage },
    setup() {
      return {
        image1,
        value: ref<InputImageItem | undefined>({
          value: image1,
          crop: [10, 15, 10, 15]
        })
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="input-image-crop">Current crop: {{ value?.crop }}</span>
            <button type="button" class="wiki-storybook-button" @click="value = undefined">Clear</button>
            <button type="button" class="wiki-storybook-button" @click="value = { value: image1, crop: [20, 20, 20, 20] }">Reset crop</button>
          </div>

          <D1InputImage
            label="User avatar"
            helperMessage="Drop an image here or click to select"
            v-model="value"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('input-image-crop')).toHaveTextContent('[ 10, 15, 10, 15 ]')
    await userEvent.click(canvas.getByRole('button', { name: 'Clear' }))
    await expect(canvas.getByTestId('input-image-crop')).toHaveTextContent('Current crop:')
    await userEvent.click(canvas.getByRole('button', { name: 'Reset crop' }))
    await expect(canvas.getByTestId('input-image-crop')).toHaveTextContent('[ 20, 20, 20, 20 ]')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1InputImage, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
            <D1InputImage isSkeleton />
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const fileInput = canvasElement.querySelector('input[type="file"]')
    await expect(fileInput).toBeInTheDocument()
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1InputImage },
    template: \`
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
          <D1InputImage label="Image label">
            <template #label>
              <strong>Custom Image Uploader Label</strong>
            </template>
          </D1InputImage>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Custom Image Uploader Label')).toBeInTheDocument()
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояния, валидация, counterType и методы expose',
  render: () => ({
    components: { D1InputImage },
    setup() {
      const imageRef = ref<InputImageExpose | null>(null)
      const val = ref<InputImageItem | undefined>({ value: image1, crop: [0, 0, 0, 0] })
      const snapshot = ref('')
      const validResult = ref('')
      const setSample = () => {
        imageRef.value?.setValue({ value: image1, crop: [12, 12, 12, 12] })
        snapshot.value = JSON.stringify(imageRef.value?.getValue()?.crop ?? null)
      }
      const clearSample = () => {
        imageRef.value?.clear()
        snapshot.value = String(imageRef.value?.getValue() ?? 'empty')
      }
      const checkSample = () => {
        const ok = imageRef.value?.checkValidity()
        const msg = imageRef.value?.getValidationMessage() ?? ''
        validResult.value = ok ? 'valid' : 'invalid:' + msg
      }
      return {
        imageRef,
        val,
        snapshot,
        validResult,
        setSample,
        clearSample,
        checkSample
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="setSample">Set via expose</button>
            <button type="button" class="wiki-storybook-button" @click="clearSample">Clear via expose</button>
            <button type="button" class="wiki-storybook-button" @click="checkSample">Check validity</button>
            <span data-testid="input-image-test-snapshot">{{ snapshot }}</span>
            <span data-testid="input-image-test-validity">{{ validResult }}</span>
          </div>
          <D1InputImage
            ref="imageRef"
            data-testid="input-image-test-expose"
            label="Expose field"
            textChange="Replace"
            textCancel="Remove"
            counterType="hide"
            v-model="val"
          />
          <D1InputImage
            data-testid="input-image-test-validation"
            label="Required image"
            :required="true"
            validationMessage="Image is required"
          />
          <D1InputImage data-testid="input-image-test-disabled" :disabled="true" label="Disabled image" />
          <D1InputImage data-testid="input-image-test-readonly" :readonly="true" label="Readonly image" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const validationEl = canvas.getByTestId('input-image-test-validation')
    await expect(validationEl).toHaveAttribute('aria-describedby')
    await expect(canvas.getByText('Image is required')).toBeInTheDocument()

    await userEvent.click(canvas.getByRole('button', { name: 'Set via expose' }))
    await expect(canvas.getByTestId('input-image-test-snapshot')).toHaveTextContent('[12,12,12,12]')

    await userEvent.click(canvas.getByRole('button', { name: 'Clear via expose' }))
    await expect(canvas.getByTestId('input-image-test-snapshot')).toHaveTextContent('empty')

    await userEvent.click(canvas.getByRole('button', { name: 'Check validity' }))
    await expect(canvas.getByTestId('input-image-test-validity')).toHaveTextContent('valid')
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{J as a,V as c,X as i,q as n,$ as o,Y as r,B as s,t};