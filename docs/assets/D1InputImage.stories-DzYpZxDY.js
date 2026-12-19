import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,Ct as r,En as i,Ht as a,Rn as o,Tn as s,at as c,bn as l,f as u,ft as ee,gn as d,jn as te,kt as ne,mn as f,s as re,u as ie,vn as ae,vr as oe,y as se,yr as ce}from"./iframe-DVSrIVEG.js";import{t as le}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as p,t as ue}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{c as m,s as de}from"./D1Image-BLp3Hu1M.js";import{n as et,t as tt}from"./TextInclude-HgYkUT2Z-CbQvfI5b.js";import{d as nt,f as rt,l as h,n as it,o as g,s as at,t as ot}from"./wiki-DjMatuzr.js";import{a as st,o as ct}from"./D1Actions-7B9bCKCh.js";import{n as lt,t as ut}from"./Actions-pSXSPSae.js";import{a as dt,c as _,i as en,n as tn,o as nn,r as rn,s as an,t as on}from"./FieldValueInclude-S8eTHCVt-BOQ75YtJ.js";import{n as sn,t as cn}from"./FieldElementInclude-B-epH1KH-DDe2n_yu.js";import{n as ln,t as un}from"./D1Skeleton-F1XB6x8C.js";import{a as dn,o as v}from"./D1FieldMessage-Ciq21YUq.js";import{n as y,t as er}from"./FieldMessage-DS--Z2fC.js";import{a as tr,o as nr}from"./D1Dropzone-C7k5otfg.js";import{a as rr,o as ir}from"./D1FieldLabel-DmLhBA8N.js";import{n as ar,t as or}from"./FieldLabel-D-blRTIS.js";import{a as sr,o as b}from"./D1ImageCrop-CwclI0Jr.js";import{n as cr,t as lr}from"./Dropzone-D1nfzl_p.js";import{n as ur,t as dr}from"./ImageCrop-DUA143MM.js";var x,S,C,w,T,E;function D(){return(D=e((()=>{f(),u(),de(),ue(),an(),sn(),et(),st(),tr(),rr(),dn(),sr(),x=class{dropzone;event;files;constructor(e,t,n){this.dropzone=e,this.event=t,this.files=n}onCropResize=e=>{this.files().setCrop(e.coordinator),this.event().onValue()};onDropzoneInput=async(e,t)=>{await this.files().setFiles(t.value),this.event().onAndChange(e)};open=()=>{this.dropzone().expose.open?.()}},S=class{props;value;activeFileRequest=0;constructor(e,t){this.props=e,this.value=t}file=o();get crop(){return this.get()?.crop}get src(){return this.get()?.value}hasImage(){return!!this.src}get(){let e=this.value().item.value;if(ee(e)&&e)return{value:e,crop:this.props.crop};if(a(e))return e}setCrop(e){let t=this.get();t&&this.updateValue({...t,crop:e})}async setFile(e){let t=++this.activeFileRequest;if(this.file.value=e,!e)return;let n=await this.processFile(e);if(t===this.activeFileRequest){if(n){let r=await this.getDimensions(n);return t===this.activeFileRequest?(this.updateValue({value:n,name:e.name,type:e.type,size:e.size,width:r?.width,height:r?.height,lastModified:e.lastModified,crop:this.props.crop,file:e}),n):void 0}this.file.value=void 0}}async setFiles(e){if(e&&e.length>0)return this.setFile(e[0])}async getDimensions(e){let t=await m.createImage(e);if(a(t)&&`width`in t&&`height`in t)return{width:t.width,height:t.height}}async processFile(e){if(!m.isImage(e)||this.props.maxFileSize&&e.size>this.props.maxFileSize)return;let t=await m.getImageDataUrl(e);if(t)return ne(t,this.props.maxPixel??1280)}updateValue(e){this.value().item.value=e}},C=class extends ie{props;files;updateToken=0;constructor(e,t){super(),this.props=e,this.files=t}fileSize=o();item=o();isCounter(){switch(this.props.counterType){case`hide`:return!1;case`pixel`:return!!this.props.maxPixel||!c(this.get());case`size`:return!!this.props.maxFileSize||!c(this.getFileSize());default:return this.isFileSize()?!!this.props.maxFileSize||!c(this.getFileSize()):!!this.props.maxPixel||!c(this.get())||!c(this.getFileSize())}}isFileSize(){return!(!this.props.maxFileSize||this.props.maxPixel)}get(){return this.item.value}getCounter(){switch(this.props.counterType){case`hide`:return;case`pixel`:return this.get();case`size`:return this.getFileSize();default:return this.isFileSize()?this.getFileSize():this.get()??this.getFileSize()}}getExtra(){return{counter:this.getCounter(),maxlength:this.getMaxlength(),counterShow:this.isCounter()}}getFileSize(){return this.fileSize.value}getMaxlength(){switch(this.props.counterType){case`hide`:return;case`pixel`:return this.props.maxPixel;case`size`:return this.props.maxFileSize;default:return this.isFileSize()?this.props.maxFileSize:this.props.maxPixel}}update=async e=>{let t=++this.updateToken,n=this.files(),[r,i]=e??[n.src,n.file.value];this.setFileSize(r,i),await this.setSize(r,t)};onMounted=()=>{this.stopWatch(),this.registerWatch(te([()=>this.files().src,()=>this.files().file.value],this.update)),this.update()};onUnmounted=()=>{this.stopWatch(),this.updateToken+=1};setFileSize(e,t){if(!e)this.fileSize.value=void 0;else if(t)this.fileSize.value=t.size;else{if(e?.startsWith(`data:`)){let t=e.indexOf(`,`);if(t!==-1){let n=e.slice(0,t).toLowerCase(),r=e.slice(t+1);if(r&&n.includes(`;base64`)){let e=r.endsWith(`==`)?2:+!!r.endsWith(`=`);this.fileSize.value=Math.max(0,Math.floor(r.length*3/4)-e);return}}}this.fileSize.value=void 0}}async setSize(e,t=this.updateToken){if(e&&r())try{let n=await m.createImage(e);if(t!==this.updateToken)return;if(a(n)&&`width`in n&&`height`in n){this.item.value=Math.max(n.width,n.height);return}}catch{}t===this.updateToken&&(this.item.value=void 0)}},w=class extends se{constructorItems={actions:{item:ct,canCreate:()=>this.i(`files`).hasImage()&&!this.props.disabled&&!this.props.readonly,parameters:()=>[this.props,this.naming,this.components,()=>({list:[{icon:this.props.iconUpload,label:this.i(`text`).change,onClick:this.i(`eventItem`).open},{icon:this.props.iconClose,label:this.i(`text`).cancel,onClick:this.i(`event`).onClear}]})]},attributes:{item:tn,parameters:()=>[this.props,void 0,void 0,void 0,`file`]},change:{item:rn,parameters:()=>[this.props]},code:{item:en,parameters:()=>[this.props]},dropzone:{item:nr,parameters:()=>[this.props,this.naming,this.components,()=>({accept:this.props.accept,disabled:this.props.disabled,readonly:this.props.readonly,isSkeleton:this.props.isSkeleton,inputAttrs:this.i(`attributes`).listForInput,onInput:this.i(`eventItem`).onDropzoneInput,onFocus:this.i(`event`).onFocus,onBlur:this.i(`event`).onBlur})]},elementItem:{item:cn,parameters:()=>[this.props,this.element]},event:{item:dt,parameters:()=>[this.props,()=>this.i(`change`),()=>this.i(`value`),()=>this.i(`validation`),this.emits,()=>this.callInstance(`form`,e=>e)]},eventItem:{item:x,parameters:()=>[()=>this.i(`dropzone`),()=>this.i(`event`),()=>this.i(`files`)]},files:{item:S,parameters:()=>[this.props,()=>this.i(`value`)]},form:{item:_,canCreate:()=>_.is(this.props),parameters:()=>[this.props,()=>this.i(`value`),()=>this.i(`validation`)]},imageCrop:{item:b,canCreate:()=>this.i(`files`).hasImage(),parameters:()=>[this.props,this.naming,this.components,()=>({value:this.i(`files`).crop,image:this.i(`files`).src,disabled:this.props.disabled,readonly:this.props.readonly,onResize:this.i(`eventItem`).onCropResize})]},label:{item:ir,parameters:()=>[this.props,this.naming,this.components,()=>({...this.i(`size`).getExtra(),isSkeleton:this.props.isSkeleton}),void 0,void 0,()=>this.i(`size`).isCounter()]},message:{item:v,parameters:()=>[this.props,this.naming,this.components,void 0,void 0,()=>this.i(`validation`).message]},size:{item:C,parameters:()=>[this.props,()=>this.i(`files`)]},text:{item:tt,parameters:()=>[this.props]},validation:{item:on,parameters:()=>[this.props,()=>this.i(`attributes`),()=>this.i(`value`),()=>this.i(`change`),()=>this.i(`code`),void 0,this.isMounted]},value:{item:nn,parameters:()=>[this.props,()=>this.i(`elementItem`)]}};constructor(e,t,n,r,i,a,o){super(e,t,n,r,i,a,o),this.i(`event`),this.i(`validation`),this.callInstance(`form`,e=>e)}get aria(){return{...p.labelledby(this.i(`label`).id),...p.describedby(this.i(`message`).id)}}get classes(){return{[this.naming.getStatusClass(`hasImage`)]:this.i(`files`).hasImage()}}},T=class extends re{item;constructor(e,t,n,r=w){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}renderBody=()=>[l(`div`,{class:this.classes?.value.body},[...this.item.callInstance(`imageCrop`,e=>this.item.i(`files`).hasImage()?e.render(void 0,{class:this.classes?.value.crop}):[],[]),...this.item.i(`dropzone`).render(void 0,{class:this.classes?.value.dropzone})])];initClasses(){return{main:this.item.classes,body:this.naming.getSubClass(`body`),crop:this.naming.getSubClass(`crop`),dropzone:this.naming.getSubClass(`dropzone`),actions:this.naming.getSubClass(`actions`)}}initExpose(){return{...this.item.i(`value`).expose(),...this.item.i(`validation`).expose(),open:this.item.i(`eventItem`).open,clear:()=>this.item.i(`event`).onClear()}}initRender(){return l(`div`,i(this.getAttrs(),this.item.aria,{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),[...this.item.i(`label`).render(this.slots),...this.renderBody(),...this.item.callInstance(`actions`,e=>this.item.i(`files`).hasImage()&&!this.props.disabled&&!this.props.readonly?e.render(void 0,{class:this.classes?.value.actions}):[],[]),...this.item.i(`message`).render()])}initStyles(){return{}}},E={accept:`image/*`,counterType:`auto`}})))()}var O,k;function A(){return(A=e((()=>{D(),O={size:[`sm`,`md`,`lg`]},k={...E,iconUpload:`edit`,iconClose:`close`,size:`md`}})))()}var j;function M(){return(M=e((()=>{f(),u(),D(),lt(),cr(),ar(),y(),ur(),A(),j=ae({name:`D1InputImage`,inheritAttrs:!1,__name:`D1InputImage`,props:s({actionsHide:{type:Boolean},actionsAttrs:{},dropzoneLabel:{},dropzoneDescription:{},dropzoneIcon:{},dropzoneAttrs:{},readonly:{type:Boolean},disabled:{type:Boolean},modelValue:{},"onUpdate:value":{type:Function},"onUpdate:modelValue":{type:Function},placeholder:{},value:{},detail:{},name:{},id:{},required:{type:Boolean},autofocus:{type:Boolean},tabindex:{},form:{},validationCode:{},validationMessage:{},match:{},inputAttrs:{},minlength:{},maxlength:{},autocomplete:{},autocapitalize:{},inputMode:{},enterKeyHint:{},spellcheck:{type:[Boolean,String]},autocorrect:{},multiple:{type:Boolean},accept:{},capture:{type:[String,Boolean]},maxFileSize:{},label:{},labelId:{},counter:{},counterShow:{type:Boolean},counterTemplate:{},counterId:{},fieldCounterAttrs:{},fieldLabelAttrs:{},forceShowMessage:{type:Boolean},hasHtmlCode:{type:Boolean},warning:{type:Boolean},helperMessage:{},warningMessage:{},fieldMessageAttrs:{},helperId:{},warningId:{},validationId:{},imageCropAttrs:{},isSkeleton:{type:Boolean},textCancel:{type:[String,Function]},textChange:{type:[String,Function]},counterType:{},crop:{},maxPixel:{},iconUpload:{},iconClose:{},size:{}},k),emits:[`update:value`,`update:modelValue`,`input`,`inputLite`,`change`,`changeLite`,`focus`,`blur`],setup(e,{expose:t,emit:r}){let i=r,a=e,o=d(()=>({main:{"d1-inputImage":!0,"d1-inputImage--disabled":a.disabled,"d1-inputImage--readonly":a.readonly,[`d1-inputImage--size--${a.size}`]:n(O.size,a.size)}})),s=d(()=>({})),c=new T(`d1.inputImage`,a,{emits:i,classes:o,styles:s,components:{actions:ut,dropzone:lr,fieldLabel:or,fieldMessage:er,imageCrop:dr},compMod:{actions:{flexible:`adaptiveSm`,buttonAttrs:{size:`xs`,secondary:!0,palette:`neutral`},paddingByIndent:!1}}}),l=c.render();return t(c.expose()),l}})})))()}var N;function P(){return(P=e((()=>{M(),N=j})))()}var F,I,L,R;function z(){return(z=e((()=>{ot(),A(),F=[{name:`accept`,type:`string`},{name:`actionsAttrs`,type:`ConstrBind<ActionsProps>`},{name:`actionsHide`,type:`boolean`},{name:`autocapitalize`,type:`string`,option:[`off`,`none`,`sentences`,`words`,`characters`]},{name:`autocomplete`,type:`string`},{name:`autocorrect`,type:`string`,option:[`on`,`off`]},{name:`autofocus`,type:`boolean`},{name:`capture`,type:`string | boolean`},{name:`counter`,type:`string | number`},{name:`counterId`,type:`string`},{name:`counterShow`,type:`boolean`},{name:`counterTemplate`,type:`string`},{name:`counterType`,type:`string`,option:[`auto`,`pixel`,`size`,`hide`]},{name:`crop`,type:`CropAreaCoordinator`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`dropzoneAttrs`,type:`ConstrBind<DropzoneProps>`},{name:`dropzoneDescription`,type:`string | number`},{name:`dropzoneIcon`,type:`IconValue<IconProps>`},{name:`dropzoneLabel`,type:`NumberOrString`},{name:`enterKeyHint`,type:`string`,option:[`enter`,`done`,`go`,`next`,`previous`,`search`,`send`]},{name:`fieldCounterAttrs`,type:`ConstrBind<FieldCounterProps>`},{name:`fieldLabelAttrs`,type:`ConstrBind<FieldLabelProps>`},{name:`fieldMessageAttrs`,type:`ConstrBind<FieldMessageProps>`},{name:`forceShowMessage`,type:`boolean`},{name:`form`,type:`string`},{name:`hasHtmlCode`,type:`boolean`},{name:`helperId`,type:`string`},{name:`helperMessage`,type:`string`},{name:`iconClose`,type:`string`},{name:`iconUpload`,type:`string`},{name:`id`,type:`string | number`},{name:`imageCropAttrs`,type:`ConstrBind<ImageCropProps>`},{name:`inputAttrs`,type:`ConstrBind<Record<string, any>>`},{name:`inputMode`,type:`string`,option:[`none`,`text`,`decimal`,`numeric`,`tel`,`search`,`email`,`url`]},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`match`,type:`FieldMatch`},{name:`maxFileSize`,type:`number`},{name:`maxlength`,type:`string | number`},{name:`maxPixel`,type:`number`},{name:`minlength`,type:`NumberOrString`},{name:`modelValue`,type:`InputImageItem`},{name:`multiple`,type:`boolean`},{name:`name`,type:`string`},{name:`onUpdate:modelValue`,type:`((value: InputImageItem) => void)`},{name:`onUpdate:value`,type:`((value: InputImageItem) => void)`},{name:`placeholder`,type:`string`},{name:`readonly`,type:`boolean`},{name:`required`,type:`boolean`},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]},{name:`spellcheck`,type:`string`,option:[`true`,`false`]},{name:`tabindex`,type:`number`},{name:`textCancel`,type:`TextValue`},{name:`textChange`,type:`TextValue`},{name:`validationCode`,type:`FieldValidityCode`},{name:`validationId`,type:`string`},{name:`validationMessage`,type:`string`},{name:`value`,type:`InputImageItem`},{name:`warning`,type:`boolean`},{name:`warningId`,type:`string`},{name:`warningMessage`,type:`string`}],I=[{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]}],L=[{name:`blur`,description:`Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`change`,description:`Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<FieldFileValue>`}]},{name:`changeLite`,description:`Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<FieldFileValue>`}]},{name:`focus`,description:`Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`input`,description:`Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<FieldFileValue>`}]},{name:`inputLite`,description:`Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<FieldFileValue>`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`FieldFileValue`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`FieldFileValue`}]}],R={component:`InputImage`,props:F,slots:I,events:L,defaults:k,wikiDesign:it}})))()}var B;function V(){return(V=e((()=>{rt(),g(),z(),B=new nt(R.component,R.props,R.defaults,R.wikiDesign,at,le)})))()}var ei=t({InputImage:()=>K,InputImageCounter:()=>J,InputImageSkeleton:()=>Y,InputImageSlots:()=>X,InputImageTestStatesAndExpose:()=>Z,InputImageVModel:()=>q,__namedExportsOrder:()=>Q,default:()=>G}),H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{oe(),P(),V(),ln(),f(),g(),ce(),{expect:H,within:U,userEvent:W}=__STORYBOOK_MODULE_TEST__,G={title:`Ui/InputImage`,component:N,parameters:{design:`d1`,docs:{description:{component:B.getDescription()}}},argTypes:B.getWiki(),args:B.getValues()},K={render:e=>({components:{D1InputImage:N},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
        <D1InputImage v-bind="args"/>
      </div>
    `})},q={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1InputImage:N},setup(){return{image1:h,value:o({value:h,crop:[10,15,10,15]})}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=U(e);await H(t.getByTestId(`input-image-crop`)).toHaveTextContent(`[ 10, 15, 10, 15 ]`),await W.click(t.getByRole(`button`,{name:`Clear`})),await H(t.getByTestId(`input-image-crop`)).toHaveTextContent(`Current crop:`),await W.click(t.getByRole(`button`,{name:`Reset crop`})),await H(t.getByTestId(`input-image-crop`)).toHaveTextContent(`[ 20, 20, 20, 20 ]`)}},J={name:`Счетчик и ограничения`,render:()=>({components:{D1InputImage:N},setup(){return{image1:h,pixelValue:o({value:h,crop:[5,5,5,5]}),sizeValue:o({value:h,crop:[10,10,10,10]})}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputImage
            label="Pixel dimension counter (max 1920px)"
            helperMessage="Displays image pixel dimension and maxPixel limit"
            counterType="pixel"
            :maxPixel="1920"
            v-model="pixelValue"
          />
          <D1InputImage
            label="File size counter (max 5MB)"
            helperMessage="Displays file size in bytes and maxFileSize limit"
            counterType="size"
            :maxFileSize="5242880"
            v-model="sizeValue"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=U(e);await H(t.getByText(`Pixel dimension counter (max 1920px)`)).toBeInTheDocument(),await H(t.getByText(`File size counter (max 5MB)`)).toBeInTheDocument()}},Y={name:`Скелетон`,render:()=>({components:{D1InputImage:N,D1Skeleton:un},template:`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
            <D1InputImage isSkeleton />
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`input[type="file"]`);await H(t).toBeInTheDocument()}},X={name:`Использование слотов`,render:()=>({components:{D1InputImage:N},template:`
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--borderNone">
          <D1InputImage label="Image label">
            <template #label>
              <strong>Custom Image Uploader Label</strong>
            </template>
          </D1InputImage>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=U(e);await H(t.getByText(`Custom Image Uploader Label`)).toBeInTheDocument()}},Z={name:`Тест: Состояния, валидация, counterType и методы expose`,render:()=>({components:{D1InputImage:N},setup(){let e=o(null),t=o({value:h,crop:[0,0,0,0]}),n=o(``),r=o(``);return{imageRef:e,val:t,snapshot:n,validResult:r,setSample:()=>{e.value?.setValue({value:h,crop:[12,12,12,12]}),n.value=JSON.stringify(e.value?.getValue()?.crop??null)},clearSample:()=>{e.value?.clear(),n.value=String(e.value?.getValue()??`empty`)},checkSample:()=>{let t=e.value?.checkValidity(),n=e.value?.getValidationMessage()??``;r.value=t?`valid`:`invalid:`+n}}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=U(e),n=t.getByTestId(`input-image-test-validation`);await H(n).toHaveAttribute(`aria-describedby`),await H(t.getByText(`Image is required`)).toBeInTheDocument(),await W.click(t.getByRole(`button`,{name:`Set via expose`})),await H(t.getByTestId(`input-image-test-snapshot`)).toHaveTextContent(`[12,12,12,12]`),await W.click(t.getByRole(`button`,{name:`Clear via expose`})),await H(t.getByTestId(`input-image-test-snapshot`)).toHaveTextContent(`empty`),await W.click(t.getByRole(`button`,{name:`Check validity`})),await H(t.getByTestId(`input-image-test-validity`)).toHaveTextContent(`valid`)}},Q=[`InputImage`,`InputImageVModel`,`InputImageCounter`,`InputImageSkeleton`,`InputImageSlots`,`InputImageTestStatesAndExpose`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Счетчик и ограничения',
  render: () => ({
    components: { D1InputImage },
    setup() {
      return {
        image1,
        pixelValue: ref({
          value: image1,
          crop: [5, 5, 5, 5]
        }),
        sizeValue: ref({
          value: image1,
          crop: [10, 10, 10, 10]
        })
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1InputImage
            label="Pixel dimension counter (max 1920px)"
            helperMessage="Displays image pixel dimension and maxPixel limit"
            counterType="pixel"
            :maxPixel="1920"
            v-model="pixelValue"
          />
          <D1InputImage
            label="File size counter (max 5MB)"
            helperMessage="Displays file size in bytes and maxFileSize limit"
            counterType="size"
            :maxFileSize="5242880"
            v-model="sizeValue"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Pixel dimension counter (max 1920px)')).toBeInTheDocument()
    await expect(canvas.getByText('File size counter (max 5MB)')).toBeInTheDocument()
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
}`,...Z.parameters?.docs?.source}}}})))()}export{X as a,B as c,Y as i,V as l,K as n,q as o,J as r,$ as s,ei as t};