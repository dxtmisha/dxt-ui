import{n as z,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{At as n,Gt as r,J,O,Pr as o,V as ee,Vn as s,Yn as te,Yt as ne,at as c,b,dr,fr as u,i as ie,jn as d,or as f,pr as ae,rr,vi as se,yi as ce}from"./iframe-iCmjGDZ9.js";import{t as le}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{n as p,t as ue}from"./AriaStaticInclude-BETaxNx0-CArOb73m.js";import{n as de,t as et}from"./TextInclude-BohJ98qL-BY9XCQfV.js";import{n as tt,t as nt}from"./ComponentIncludeAbstract-CkGDcozH-B_MabFf6.js";import{a as rt,c as it,i as at,l as ot,n as st,o as ct,r as m,s as lt,t as ut,u as dt}from"./FieldElementInclude-CaOPoU2O-QHtbFEL_.js";import{a,i as en}from"./fieldLabel-CJWhAwrg.js";import{a as tn,i as nn}from"./fieldMessage-CEx6DptZ.js";import{d as rn,f as an,n as on,o as sn,s as cn,t as ln}from"./wiki-DYkaeY2K.js";import{n as un,t as dn}from"./D1Skeleton-Th4b0LdO.js";import{n as er,t as tr}from"./FieldMessage-D74L8bKL.js";import{n as nr,t as oe}from"./InputFileItem-0s6qXB8J.js";import{n as ir,t as ar}from"./FieldLabel-D9q-pRwA.js";import{a as or,n as sr,o as cr,t as lr}from"./D1InputFileDropzone-Dd5xf6A6.js";var g,_,v,y,l,x,S,C;function w(){return(w=z((()=>{b(),s(),nt(),ot(),ue(),ut(),et(),en(),nn(),or(),g=class{props;files;text;constructor(e,t,n){this.props=e,this.files=t,this.text=n}getMessageProps=()=>this.props.counterShow?{...this.props,counter:this.props.counter??this.files().list.length,fieldCounterAttrs:{textCharacterLimit:this.text().fileLimit,textCharacterWords:this.text().fileWords,...this.props.fieldCounterAttrs}}:this.props},_=class{dropzone;event;files;focusItem;emits;constructor(e,t,n,r,J){this.dropzone=e,this.event=t,this.files=n,this.focusItem=r,this.emits=J}onAdd=e=>{if(!this.event().isEnabled())return;let{list:t,added:n,rejected:r}=this.files().add(e);n.length>0&&(this.event().onValue(t),this.emits?.(`add`,this.files().getByItems(n))),r.length>0&&this.onReject(r)};onCrop=(e,t)=>{if(!this.event().isEnabled())return;let n=this.files().setCrop(e,t);if(n){this.event().onValue(n.list);let e=this.files().list[n.index];e&&this.emits?.(`crop`,e)}};onDelete=e=>{if(!this.event().isEnabled())return;let t=this.files().getIndex(e),n=this.files().remove(e);n&&(this.event().onValue(n),this.emits?.(`delete`,e),this.focusItem(t))};onReject=e=>{this.emits?.(`reject`,e)};onRetry=e=>{if(this.event().isEnabled()){let t=this.files().getIndex(e);this.emits?.(`retry`,e),this.focusItem(t)}};open=()=>{this.event().isEnabled()&&this.dropzone().expose.open()}},v=class{props;value;idPrefix;count=0;constructor(e,t,n){this.props=e,this.value=t,this.idPrefix=n}get list(){let e=this.value().item.value;return d(e)?e:[]}isImage(e){return!!(e.file?.type||e.type)?.toLowerCase().startsWith(`image/`)}hasFiles(){return this.list.length>0}getByItems(e){let t=new Set(e.map(e=>e.id));return this.list.filter(e=>t.has(e.id))}getIndex(e){let t=this.list,n=t.indexOf(e);return n!==-1||e.id===void 0?n:t.findIndex(t=>t.id===e.id)}setCrop(e,t){let n=this.getIndex(e);if(n!==-1)return{list:this.list.map((e,r)=>r===n?{...e,crop:t}:e),index:n}}add(e){let t=this.props.multiple?this.list:[],n=this.getAvailableCount(t.length,e.length),r=e.slice(0,n).map(e=>this.toItem(e));return{list:[...t,...r],added:r,rejected:e.slice(n)}}remove(e){let t=this.getIndex(e);if(t!==-1)return this.list.filter((e,n)=>n!==t)}getAvailableCount(e,t){if(!this.props.multiple)return Math.min(t,1);let n=J(this.props.maxlength);return n>0?Math.min(t,Math.max(n-e,0)):t}toItem(e){return{id:`${this.idPrefix}-${Date.now().toString(36)}-${this.count++}`,name:e.name,size:e.size,type:e.type,lastModified:e.lastModified,file:e}}},y=class extends tt{event;files;hasInitElement=!1;name=`inputFileItem`;propsAttrsName=`inputFileItemAttrs`;keys=new WeakMap;keyCount=0;constructor(e,t,n,r,J){super(e,t,n),this.event=r,this.files=J}get is(){return this.files().hasFiles()}getItemAttrs(e){return c({value:e,status:e.status,loading:e.loading,crop:!!this.getProps().crop&&this.files().isImage(e),onCrop:t=>this.event().onCrop(e,t?.crop),onDelete:()=>this.event().onDelete(e),onRetry:()=>this.event().onRetry(e)})}getKey(e){if(e.id!==void 0)return`inputFileItem-${e.id}`;let t=this.keys.get(e);return t||(t=`inputFileItem--${this.keyCount++}`,this.keys.set(e,t)),t}getSharedAttrs(e){let t=this.getProps();return u(c({appearance:t.appearance,confirmDelete:t.confirmDelete,disabled:t.disabled,readonly:t.readonly,isSkeleton:t.isSkeleton,role:`listitem`,tabindex:-1,class:this.naming.getSubClass(`item`)}),c(this.getPropsAttrs()??{}),c(e??{}))}initRender(e,t,n=()=>this.is){let r=[];if(this.components&&n()){let n=this.getSharedAttrs(t);for(let t of this.files().list)this.components.renderAdd(r,this.name,u(n,this.getItemAttrs(t)),e,this.getKey(t))}return r}},l=class extends m{checkItem(){let e=this.value().item.value;if(!(d(e)&&e.length>0))return super.checkItem()}},x=class extends ie{inputId=ne();constructorItems={attributes:{item:at,parameters:()=>[this.props,void 0,void 0,void 0,`file`]},change:{item:rt,parameters:()=>[this.props]},code:{item:ct,parameters:()=>[this.props]},counter:{item:g,parameters:()=>[this.props,()=>this.i(`files`),()=>this.i(`text`)]},dropzone:{item:cr,parameters:()=>[this.props,this.naming,this.components,()=>this.getDropzoneExtra()]},elementItem:{item:st,parameters:()=>[this.props,this.element]},event:lt.getConstrItem(this.props,this.i.bind(this),this.emits,()=>this.callInstance(`form`,e=>e)),eventItem:{item:_,parameters:()=>[()=>this.i(`dropzone`),()=>this.i(`event`),()=>this.i(`files`),this.focusItem,this.emits]},files:{item:v,parameters:()=>[this.props,()=>this.i(`value`),this.inputId]},form:dt.getConstrItem(this.props,this.i.bind(this),()=>this.focus()),label:{item:a,parameters:()=>[this.props,this.naming,this.components,()=>({isSkeleton:this.props.isSkeleton}),void 0,()=>this.getInputId()]},list:{item:y,parameters:()=>[this.props,this.naming,this.components,()=>this.i(`eventItem`),()=>this.i(`files`)]},message:{item:tn,parameters:()=>[this.i(`counter`).getMessageProps,this.naming,this.components,void 0,void 0,()=>this.i(`validation`).message,!0]},text:de.getConstrItem(this.props),validation:{...m.getConstrItem(this.props,this.i.bind(this),this.isMounted),item:l},value:{item:it,parameters:()=>[this.props,()=>this.i(`elementItem`),void 0,!1]}};constructor(e,t,n,r,J,O,o){super(e,t,n,r,J,O,o),this.i(`event`),this.i(`validation`),this.callInstance(`form`,e=>e)}get aria(){let e=a.is(this.props,void 0,this.slots);return{...p.role(`group`),...p.labelledby(e?this.i(`label`).labelId:void 0),...p.describedby(this.i(`message`).id)}}clear=()=>{this.i(`event`).onValue([])};focus(){this.i(`elementItem`).focus(`input[type="file"]`)}focusItem=async e=>{await ae();let t=this.element.value?.querySelectorAll(`.${this.naming.getSubClass(`item`)}`),n=t?.[Math.min(e,t.length-1)];n?n.focus():this.focus()};getDropzoneExtra(){return c({disabled:this.props.disabled,readonly:this.props.readonly,isSkeleton:this.props.isSkeleton,dropzoneLabel:this.props.dropzoneLabel,dropzoneDescription:this.props.dropzoneDescription,dropzoneIcon:this.props.dropzoneIcon,dropzoneAttrs:u(this.props.dropzoneAttrs??{},{inputAttrs:this.getInputAttrs()}),onAdd:this.i(`eventItem`).onAdd,onReject:this.i(`eventItem`).onReject})}getInputAttrs(){let e=this.i(`attributes`).listForInput,t=e.required;return delete e.name,delete e.required,u(e,c({id:this.inputId,"aria-required":t?`true`:void 0,"aria-describedby":this.i(`message`).id||void 0,"aria-invalid":this.i(`validation`).message?`true`:void 0,onFocus:this.i(`event`).onFocus,onBlur:this.i(`event`).onBlur}),this.props.dropzoneAttrs?.inputAttrs??{})}getInputId(){let e=this.props.dropzoneAttrs?.inputAttrs?.id;return n(e)&&r(e)?e:this.inputId}},S=class extends O{item;constructor(e,t,n,r=x){super(e,t,n),this.item=this.createLogic(r)}renderList=()=>{let e=this.item.i(`list`);return e.is?[f(`div`,{...this.getKeyClass(`list`),role:`list`},e.render())]:[]};initExpose(){return{...this.item.i(`value`).expose(),...this.item.i(`validation`).expose(),toFocus:()=>this.item.focus(),open:this.item.i(`eventItem`).open,clear:this.item.clear}}initClasses(){return{main:{},dropzone:this.naming.getSubClass(`dropzone`),list:this.naming.getSubClass(`list`),item:this.naming.getSubClass(`item`)}}initRender(){return f(`div`,u(this.getAttrs(),this.item.aria,this.getRootBindings()),[...this.item.i(`label`).render(this.slots?.label?{label:this.slots.label}:void 0),...this.item.i(`dropzone`).render(this.slots?.default?{default:this.slots.default}:void 0,{class:this.classes?.value.dropzone}),...this.item.i(`message`).render(),...this.renderList()])}},C={multiple:!0,confirmDelete:!0,appearance:`list`}})))()}var T;function E(){return(E=z((()=>{sr(),T=lr})))()}var D,h;function k(){return(k=z((()=>{w(),D={appearance:[`list`,`compact`,`tile`]},h={...C,appearance:`list`}})))()}var A;function j(){return(j=z((()=>{s(),b(),w(),ir(),er(),E(),nr(),k(),A=rr({name:`D1InputFile`,inheritAttrs:!1,__name:`D1InputFile`,props:dr({dropzoneLabel:{},dropzoneDescription:{},dropzoneIcon:{},dropzoneAttrs:{},readonly:{type:Boolean},disabled:{type:Boolean},modelValue:{},"onUpdate:value":{type:[Function,Array]},"onUpdate:modelValue":{type:[Function,Array]},placeholder:{},value:{},detail:{},name:{},id:{},required:{type:Boolean},autofocus:{type:Boolean},tabindex:{},form:{},validationCode:{},validationMessage:{},match:{},inputAttrs:{},maxlength:{},autocomplete:{},autocapitalize:{},inputMode:{},enterKeyHint:{},spellcheck:{type:[Boolean,String]},autocorrect:{},multiple:{type:Boolean},accept:{},capture:{type:[String,Boolean]},maxFileSize:{},label:{},labelId:{},counter:{},counterShow:{type:Boolean},counterTemplate:{},counterId:{},fieldCounterAttrs:{},fieldLabelAttrs:{},forceShowMessage:{type:Boolean},hasHtmlCode:{type:Boolean},warning:{type:Boolean},helperMessage:{},warningMessage:{},fieldMessageAttrs:{},helperId:{},warningId:{},validationId:{},textDropzone:{type:[String,Function]},inputFileDropzoneAttrs:{},inputFileItemAttrs:{},isSkeleton:{type:Boolean},textFileLimit:{type:[String,Function]},textFileWords:{type:[String,Function]},crop:{type:Boolean},confirmDelete:{type:Boolean},appearance:{}},h),emits:[`update:value`,`update:modelValue`,`input`,`inputLite`,`change`,`changeLite`,`focus`,`blur`,`add`,`reject`,`delete`,`retry`,`crop`],setup(e,{expose:t,emit:n}){let r=e,J=te(()=>({main:{"d1-inputFile":!0,"d1-inputFile--disabled":r.disabled,"d1-inputFile--readonly":r.readonly,[`d1-inputFile--appearance--${r.appearance}`]:ee(D.appearance,r.appearance)}})),O=te(()=>({})),o=new S(`d1.inputFile`,r,{emits:n,classes:J,styles:O,components:{fieldLabel:ar,fieldMessage:tr,inputFileDropzone:T,inputFileItem:oe}}),s=o.render();return t(o.expose()),s}})})))()}var M;function N(){return(N=z((()=>{j(),M=A})))()}var P,F,ur,I;function re(){return(re=z((()=>{ln(),k(),P=[{name:`accept`,type:`string`},{name:`appearance`,type:`string`,option:[`list`,`compact`,`tile`]},{name:`autocapitalize`,type:`string`,option:[`off`,`none`,`sentences`,`words`,`characters`]},{name:`autocomplete`,type:`string`},{name:`autocorrect`,type:`string`,option:[`on`,`off`]},{name:`autofocus`,type:`boolean`},{name:`capture`,type:`string | boolean`},{name:`confirmDelete`,type:`boolean`},{name:`counter`,type:`string | number`},{name:`counterId`,type:`string`},{name:`counterShow`,type:`boolean`},{name:`counterTemplate`,type:`string`},{name:`crop`,type:`boolean`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`dropzoneAttrs`,type:`ConstrBind<DropzoneProps>`},{name:`dropzoneDescription`,type:`NumberOrString`},{name:`dropzoneIcon`,type:`IconValue<IconProps>`},{name:`dropzoneLabel`,type:`NumberOrString`},{name:`enterKeyHint`,type:`string`,option:[`enter`,`done`,`go`,`next`,`previous`,`search`,`send`]},{name:`fieldCounterAttrs`,type:`ConstrBind<FieldCounterProps>`},{name:`fieldLabelAttrs`,type:`ConstrBind<FieldLabelProps>`},{name:`fieldMessageAttrs`,type:`ConstrBind<FieldMessageProps>`},{name:`forceShowMessage`,type:`boolean`},{name:`form`,type:`string`},{name:`hasHtmlCode`,type:`boolean`},{name:`helperId`,type:`string`},{name:`helperMessage`,type:`string`},{name:`id`,type:`string | number`},{name:`inputAttrs`,type:`ConstrBind<Record<string, any>>`},{name:`inputFileDropzoneAttrs`,type:`ConstrBind<InputFileDropzoneProps>`},{name:`inputFileItemAttrs`,type:`ConstrBind<InputFileItemProps>`},{name:`inputMode`,type:`string`,option:[`none`,`text`,`decimal`,`numeric`,`tel`,`search`,`email`,`url`]},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`match`,type:`FieldMatch`},{name:`maxFileSize`,type:`number`},{name:`maxlength`,type:`string | number`},{name:`modelValue`,type:`InputFileValue`},{name:`multiple`,type:`boolean`},{name:`name`,type:`string`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<InputFileValue>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<InputFileValue>`},{name:`placeholder`,type:`string`},{name:`readonly`,type:`boolean`},{name:`required`,type:`boolean`},{name:`spellcheck`,type:`string`,option:[`true`,`false`]},{name:`tabindex`,type:`number`},{name:`textDropzone`,type:`TextValue`},{name:`textFileLimit`,type:`TextValue`},{name:`textFileWords`,type:`TextValue`},{name:`validationCode`,type:`FieldValidityCode`},{name:`validationId`,type:`string`},{name:`validationMessage`,type:`string`},{name:`value`,type:`InputFileValue`},{name:`warning`,type:`boolean`},{name:`warningId`,type:`string`},{name:`warningMessage`,type:`string`}],F=[{name:`default`,description:`Content of the drop zone / Содержимое области сброса`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]}],ur=[{name:`add`,description:`Files were added to the list / Файлы добавлены в список`,properties:[{name:`items`,type:`InputFileValueItem[]`}]},{name:`blur`,description:`Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`change`,description:`Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<InputFileValue>`}]},{name:`changeLite`,description:`Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<InputFileValue>`}]},{name:`crop`,description:`Crop area of an image was changed / Изменена область кадрирования изображения`,properties:[{name:`item`,type:`InputFileValueItem`}]},{name:`delete`,description:`A file was removed from the list / Файл удалён из списка`,properties:[{name:`item`,type:`InputFileValueItem`}]},{name:`focus`,description:`Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`input`,description:`Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<InputFileValue>`}]},{name:`inputLite`,description:`Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<InputFileValue>`}]},{name:`reject`,description:`Files were rejected by maxFileSize or maxlength / Файлы отклонены из-за maxFileSize или maxlength`,properties:[{name:`files`,type:`File[]`}]},{name:`retry`,description:`Repeated upload of a file was requested / Запрошена повторная загрузка файла`,properties:[{name:`item`,type:`InputFileValueItem`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`InputFileValue`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`InputFileValue`}]}],I={component:`InputFile`,props:P,slots:F,events:ur,defaults:h,wikiDesign:on}})))()}var L;function R(){return(R=z((()=>{an(),sn(),re(),L=new rn(I.component,I.props,I.defaults,I.wikiDesign,cn,le)})))()}var t=e({InputFile:()=>W,InputFileAppearance:()=>G,InputFileCrop:()=>q,InputFileDeletion:()=>Y,InputFileExposeMethods:()=>Q,InputFileLimits:()=>i,InputFileSkeleton:()=>X,InputFileSlots:()=>Z,InputFileStatuses:()=>K,InputFileTestStates:()=>$,__namedExportsOrder:()=>ti,default:()=>ei}),B,V,H,U,ei,W,G,K,q,i,Y,X,Z,Q,$,ti;function ni(){return(ni=z((()=>{se(),N(),R(),un(),s(),ce(),{expect:B,within:V,userEvent:H,waitFor:U}=__STORYBOOK_MODULE_TEST__,ei={title:`Ui/InputFile`,component:M,parameters:{design:`d1`,docs:{description:{component:L.getDescription()}}},argTypes:L.getWiki(),args:L.getValues()},W={render:e=>({components:{D1InputFile:M},setup:()=>({args:e}),template:`
      <D1InputFile v-bind="args"/>
    `}),play:async({canvasElement:e})=>{await B(e.querySelector(`input[type="file"]`)).toBeInTheDocument()}},G={name:`Вид списка`,render:()=>({components:{D1InputFile:M},setup(){let e=()=>[{id:`contract`,name:`contract.pdf`,type:`application/pdf`,size:245760},{id:`notes`,name:`notes.txt`,type:`text/plain`,size:1024}];return{listFiles:o(e()),compactFiles:o(e()),tileFiles:o(e())}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputFile v-model="listFiles" label="list" appearance="list"/>
          <D1InputFile v-model="compactFiles" label="compact" appearance="compact"/>
          <D1InputFile v-model="tileFiles" label="tile" appearance="tile"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{await B(e.querySelectorAll(`[role="listitem"]`).length).toBe(6)}},K={name:`Статусы загрузки`,render:()=>({components:{D1InputFile:M},setup(){return{files:o([{id:`waiting`,name:`waiting.txt`,size:120},{id:`progress`,name:`progress.mp4`,size:0xa00000,status:`uploading`,loading:{value:65,max:100}},{id:`done`,name:`uploaded.pdf`,size:245760,status:`uploaded`},{id:`broken`,name:`broken.zip`,size:4096,status:`error`}])}},template:`
        
        <D1InputFile v-model="files" label="Uploads"/>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[role="listitem"]`);await B(t.length).toBe(4),await B(t[1]).toHaveAttribute(`aria-busy`,`true`)}},q={name:`Кадрирование изображений`,render:()=>({components:{D1InputFile:M},setup(){return``+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#2563eb"/><circle cx="200" cy="180" r="90" fill="#93c5fd"/></svg>`),{files:o([{id:`photo`,name:`landscape.svg`,type:`image/svg+xml`,value:`data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22400%22%3E%3Crect%20width%3D%22600%22%20height%3D%22400%22%20fill%3D%22%232563eb%22%2F%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22180%22%20r%3D%2290%22%20fill%3D%22%2393c5fd%22%2F%3E%3C%2Fsvg%3E`},{id:`notes`,name:`notes.txt`,type:`text/plain`}])}},template:`
        
        <D1InputFile v-model="files" label="Images can be cropped" crop/>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[role="listitem"]`);await B(t[0].querySelectorAll(`button`).length).toBe(2),await B(t[1].querySelectorAll(`button`).length).toBe(1)}},i={name:`Ограничения и режим одного файла`,render:()=>({components:{D1InputFile:M},setup(){return{limited:o([]),single:o([])}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputFile v-model="limited" data-testid="input-file-limited" label="Up to 2 text files" accept=".txt" :maxlength="2" counter-show/>
          <D1InputFile v-model="single" data-testid="input-file-single" label="One file" :multiple="false"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=V(e),n=t.getByTestId(`input-file-limited`),r=t.getByTestId(`input-file-single`),J=e=>new File([`text`],e,{type:`text/plain`});await H.upload(n.querySelector(`input[type="file"]`),[J(`1.txt`),J(`2.txt`),J(`3.txt`)]),await U(()=>B(n.querySelectorAll(`[role="listitem"]`).length).toBe(2)),await B(V(n).getByText(`2 / 2`)).toBeInTheDocument(),await H.upload(r.querySelector(`input[type="file"]`),J(`first.txt`)),await H.upload(r.querySelector(`input[type="file"]`),J(`second.txt`)),await U(()=>B(r.querySelectorAll(`[role="listitem"]`).length).toBe(1)),await B(V(r).getByText(`second.txt`)).toBeInTheDocument()}},Y={name:`Удаление без подтверждения`,render:()=>({components:{D1InputFile:M},setup(){return{files:o([{id:`first`,name:`first.txt`,size:10},{id:`second`,name:`second.txt`,size:20}])}},template:`
        
        <D1InputFile v-model="files" label="Deleted at once" :confirmDelete="false"/>
      
    `}),play:async({canvasElement:e})=>{await H.click(e.querySelector(`[role="listitem"] button`)),await U(()=>B(e.querySelectorAll(`[role="listitem"]`).length).toBe(1)),await U(()=>B(document.activeElement).toBe(e.querySelector(`[role="listitem"]`)))}},X={name:`Скелетон`,render:()=>({components:{D1InputFile:M,D1Skeleton:dn},template:`
        
        <D1Skeleton :active="true">
          <D1InputFile isSkeleton label="Attachments"/>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{await B(e.querySelector(`input[type="file"]`)).toBeInTheDocument()}},Z={name:`Использование слотов`,render:()=>({components:{D1InputFile:M},template:`
        
        <D1InputFile>
          <template #label>
            <strong>Custom label slot</strong>
          </template>
          <template #default>
            <em>Custom drop zone content</em>
          </template>
        </D1InputFile>
      
    `}),play:async({canvasElement:e})=>{let t=V(e);await B(t.getByText(`Custom drop zone content`)).toBeInTheDocument()}},Q={name:`Программное управление`,render:()=>({components:{D1InputFile:M},setup(){let e=o(null);return{inputFile:e,files:o([]),fill:()=>e.value?.setValue([{id:`saved`,name:`saved.pdf`,size:2048}]),clear:()=>e.value?.clear(),open:()=>e.value?.open()}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="fill">setValue()</button>
            <button type="button" class="wiki-storybook-button" @click="clear">clear()</button>
            <button type="button" class="wiki-storybook-button" @click="open">open()</button>
          </div>
          <D1InputFile ref="inputFile" v-model="files" label="Controlled from outside"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=V(e);await H.click(t.getByRole(`button`,{name:`setValue()`})),await U(()=>B(e.querySelectorAll(`[role="listitem"]`).length).toBe(1)),await H.click(t.getByRole(`button`,{name:`clear()`})),await U(()=>B(e.querySelectorAll(`[role="listitem"]`).length).toBe(0))}},$={name:`Тест: Disabled, readonly, required и сообщение валидации`,render:()=>({components:{D1InputFile:M},setup(){let e=()=>[{id:`saved`,name:`saved.pdf`,size:2048}];return{disabledFiles:o(e()),readonlyFiles:o(e())}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputFile v-model="disabledFiles" data-testid="input-file-disabled" label="Disabled" :disabled="true"/>
          <D1InputFile v-model="readonlyFiles" data-testid="input-file-readonly" label="Readonly" :readonly="true"/>
          <D1InputFile data-testid="input-file-required" label="Required" name="attachments" :required="true" validationMessage="Add a file"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=V(e),n=t.getByTestId(`input-file-disabled`),r=t.getByTestId(`input-file-readonly`),J=t.getByTestId(`input-file-required`).querySelector(`input[type="file"]`);await B(n.querySelector(`input[type="file"]`)).toBeDisabled(),await B(n.querySelector(`[role="listitem"] button`)).toBeDisabled(),await B(r.querySelector(`input[type="file"]`)).toBeDisabled(),await B(r.querySelector(`[role="listitem"] button`)).toBeNull(),await B(J).toHaveAttribute(`aria-required`,`true`),await B(J).toHaveAttribute(`aria-invalid`,`true`),await B(J).not.toHaveAttribute(`name`)}},ti=[`InputFile`,`InputFileAppearance`,`InputFileStatuses`,`InputFileCrop`,`InputFileLimits`,`InputFileDeletion`,`InputFileSkeleton`,`InputFileSlots`,`InputFileExposeMethods`,`InputFileTestStates`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1InputFile },
    setup: () => ({ args }),
    template: \`
      <D1InputFile v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('input[type="file"]')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Вид списка',
  render: () => ({
    components: { D1InputFile },
    setup() {
      const createFiles = (): InputFileValue => [
        { id: 'contract', name: 'contract.pdf', type: 'application/pdf', size: 245760 },
        { id: 'notes', name: 'notes.txt', type: 'text/plain', size: 1024 }
      ]
      return { listFiles: ref(createFiles()), compactFiles: ref(createFiles()), tileFiles: ref(createFiles()) }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1InputFile v-model="listFiles" label="list" appearance="list"/>
          <D1InputFile v-model="compactFiles" label="compact" appearance="compact"/>
          <D1InputFile v-model="tileFiles" label="tile" appearance="tile"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('[role="listitem"]').length).toBe(6)
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Статусы загрузки',
  render: () => ({
    components: { D1InputFile },
    setup() {
      const files = ref<InputFileValue>([
        { id: 'waiting', name: 'waiting.txt', size: 120 },
        { id: 'progress', name: 'progress.mp4', size: 10485760, status: 'uploading', loading: { value: 65, max: 100 } },
        { id: 'done', name: 'uploaded.pdf', size: 245760, status: 'uploaded' },
        { id: 'broken', name: 'broken.zip', size: 4096, status: 'error' }
      ])
      return { files }
    },
    template: \`
        
        <D1InputFile v-model="files" label="Uploads"/>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('[role="listitem"]')
    await expect(items.length).toBe(4)
    await expect(items[1]).toHaveAttribute('aria-busy', 'true')
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Кадрирование изображений',
  render: () => ({
    components: { D1InputFile },
    setup() {
      const image = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#2563eb"/><circle cx="200" cy="180" r="90" fill="#93c5fd"/></svg>')
      const files = ref<InputFileValue>([
        { id: 'photo', name: 'landscape.svg', type: 'image/svg+xml', value: image },
        { id: 'notes', name: 'notes.txt', type: 'text/plain' }
      ])
      return { files }
    },
    template: \`
        
        <D1InputFile v-model="files" label="Images can be cropped" crop/>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('[role="listitem"]')
    await expect(items[0].querySelectorAll('button').length).toBe(2)
    await expect(items[1].querySelectorAll('button').length).toBe(1)
  }
}`,...q.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Ограничения и режим одного файла',
  render: () => ({
    components: { D1InputFile },
    setup() {
      const limited = ref<InputFileValue>([])
      const single = ref<InputFileValue>([])
      return { limited, single }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1InputFile v-model="limited" data-testid="input-file-limited" label="Up to 2 text files" accept=".txt" :maxlength="2" counter-show/>
          <D1InputFile v-model="single" data-testid="input-file-single" label="One file" :multiple="false"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const limited = canvas.getByTestId('input-file-limited')
    const single = canvas.getByTestId('input-file-single')
    const createFile = (name: string) => new File(['text'], name, { type: 'text/plain' })

    await userEvent.upload(limited.querySelector('input[type="file"]') as HTMLInputElement, [createFile('1.txt'), createFile('2.txt'), createFile('3.txt')])
    await waitFor(() => expect(limited.querySelectorAll('[role="listitem"]').length).toBe(2))
    await expect(within(limited).getByText('2 / 2')).toBeInTheDocument()

    await userEvent.upload(single.querySelector('input[type="file"]') as HTMLInputElement, createFile('first.txt'))
    await userEvent.upload(single.querySelector('input[type="file"]') as HTMLInputElement, createFile('second.txt'))
    await waitFor(() => expect(single.querySelectorAll('[role="listitem"]').length).toBe(1))
    await expect(within(single).getByText('second.txt')).toBeInTheDocument()
  }
}`,...i.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Удаление без подтверждения',
  render: () => ({
    components: { D1InputFile },
    setup() {
      const files = ref<InputFileValue>([
        { id: 'first', name: 'first.txt', size: 10 },
        { id: 'second', name: 'second.txt', size: 20 }
      ])
      return { files }
    },
    template: \`
        
        <D1InputFile v-model="files" label="Deleted at once" :confirmDelete="false"/>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('[role="listitem"] button') as HTMLButtonElement)
    await waitFor(() => expect(canvasElement.querySelectorAll('[role="listitem"]').length).toBe(1))
    await waitFor(() => expect(document.activeElement).toBe(canvasElement.querySelector('[role="listitem"]')))
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1InputFile, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <D1InputFile isSkeleton label="Attachments"/>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('input[type="file"]')).toBeInTheDocument()
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1InputFile },
    template: \`
        
        <D1InputFile>
          <template #label>
            <strong>Custom label slot</strong>
          </template>
          <template #default>
            <em>Custom drop zone content</em>
          </template>
        </D1InputFile>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Custom drop zone content')).toBeInTheDocument()
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Программное управление',
  render: () => ({
    components: { D1InputFile },
    setup() {
      const inputFile = ref<InputFileExpose | null>(null)
      const files = ref<InputFileValue>([])
      const fill = () => inputFile.value?.setValue([{ id: 'saved', name: 'saved.pdf', size: 2048 }])
      const clear = () => inputFile.value?.clear()
      const open = () => inputFile.value?.open()
      return { inputFile, files, fill, clear, open }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="fill">setValue()</button>
            <button type="button" class="wiki-storybook-button" @click="clear">clear()</button>
            <button type="button" class="wiki-storybook-button" @click="open">open()</button>
          </div>
          <D1InputFile ref="inputFile" v-model="files" label="Controlled from outside"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'setValue()' }))
    await waitFor(() => expect(canvasElement.querySelectorAll('[role="listitem"]').length).toBe(1))
    await userEvent.click(canvas.getByRole('button', { name: 'clear()' }))
    await waitFor(() => expect(canvasElement.querySelectorAll('[role="listitem"]').length).toBe(0))
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Disabled, readonly, required и сообщение валидации',
  render: () => ({
    components: { D1InputFile },
    setup() {
      const createFiles = (): InputFileValue => [{ id: 'saved', name: 'saved.pdf', size: 2048 }]
      return { disabledFiles: ref(createFiles()), readonlyFiles: ref(createFiles()) }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1InputFile v-model="disabledFiles" data-testid="input-file-disabled" label="Disabled" :disabled="true"/>
          <D1InputFile v-model="readonlyFiles" data-testid="input-file-readonly" label="Readonly" :readonly="true"/>
          <D1InputFile data-testid="input-file-required" label="Required" name="attachments" :required="true" validationMessage="Add a file"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const disabled = canvas.getByTestId('input-file-disabled')
    const readonly = canvas.getByTestId('input-file-readonly')
    const required = canvas.getByTestId('input-file-required').querySelector('input[type="file"]')

    await expect(disabled.querySelector('input[type="file"]')).toBeDisabled()
    await expect(disabled.querySelector('[role="listitem"] button')).toBeDisabled()
    await expect(readonly.querySelector('input[type="file"]')).toBeDisabled()
    await expect(readonly.querySelector('[role="listitem"] button')).toBeNull()
    await expect(required).toHaveAttribute('aria-required', 'true')
    await expect(required).toHaveAttribute('aria-invalid', 'true')
    await expect(required).not.toHaveAttribute('name')
  }
}`,...$.parameters?.docs?.source}}}})))()}export{Y as a,X as c,ni as d,L as f,q as i,Z as l,W as n,Q as o,R as p,G as r,i as s,t,K as u};