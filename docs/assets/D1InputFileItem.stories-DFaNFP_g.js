import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,E as r,En as i,Ht as a,Rn as o,Tn as s,bn as c,f as l,gn as u,jn as ee,ln as te,mn as d,s as ne,u as re,un as ie,vn as ae,vr as oe,y as se,yr as ce,z as le}from"./iframe-DVSrIVEG.js";import{t as ue}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as f,t as de}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{n as et,t as p}from"./SkeletonInclude-CZnE6LyT-CzNBgJUs.js";import{n as tt,t as nt}from"./CaptionInclude-Drt0n6go-VvFEZzSf.js";import{n as rt,t as it}from"./EnabledInclude-nCwjOf_B-D8jy_00d.js";import{n as at,t as ot}from"./LabelInclude-BRtY_5wC-CwoejsAw.js";import{c as st,s as ct}from"./D1Icon-C25Ab_cT.js";import{a as lt,o as ut}from"./D1Progress-CvBxElAi.js";import{a as dt,o as en}from"./D1Image-BLp3Hu1M.js";import{n as tn,t as nn}from"./Image-D-vSlNal.js";import{n as rn,t as an}from"./TextInclude-HgYkUT2Z-CbQvfI5b.js";import{d as on,f as sn,l as cn,n as ln,o as m,s as un,t as dn}from"./wiki-DjMatuzr.js";import{a as er,o as h}from"./D1Button-DbGFmBiT.js";import{n as tr,t as nr}from"./Button-D1hyZswr.js";import{n as rr,t as ir}from"./Icon-CXIToPBF.js";import{n as ar,t as or}from"./D1Skeleton-F1XB6x8C.js";import{n as sr,t as cr}from"./Progress-BHvHh7xh.js";import{n as lr,t as ur}from"./D1Dialog-BmAnE-a2.js";import{a as dr,o as ei}from"./D1ImageCrop-CwclI0Jr.js";import{n as ti,t as ni}from"./ImageCrop-DUA143MM.js";var g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{de(),d(),l(),te(),nt(),it(),at(),rn(),er(),st(),en(),dr(),lt(),et(),g=class{props;constructor(e){this.props=e}get(){return this.props.appearance??`list`}is(e){return this.get()===e}isCircular(){return this.isCompact()||this.isTile()}isCompact(){return this.is(`compact`)}isList(){return this.is(`list`)}isTile(){return this.is(`tile`)}},_=class{props;event;text;constructor(e,t,n){this.props=e,this.event=t,this.text=n}get crop(){return this.getButton(this.text.crop,this.props.iconCrop)}get delete(){return this.getButton(this.text.delete,this.props.iconDelete,this.props.confirmDelete===!1?this.event.onDelete:void 0)}get retry(){return this.getButton(this.text.retry,this.props.iconRetry,this.event.onRetry)}getButton(e,t,n){let r={title:e,icon:t,disabled:this.props.disabled,readonly:this.props.readonly,...f.label(e),...f.disabled(!!this.props.disabled),...f.readonly(!!this.props.readonly)};return n&&(r.onClick=n),r}},v=class extends re{props;text;onCrop;current=o();value=o();constructor(e,t,n){super(),this.props=e,this.text=t,this.onCrop=n,this.updateCoordinator(e.value?.crop)}get coordinator(){return this.value.value??this.props.value?.crop}get dialog(){return{label:this.text.crop,closeButton:!0,clickOkAndClose:!0,beforeOpening:this.reset,onOk:this.onSave}}is(){return!!this.props.crop}onResize=e=>{this.current.value=e.coordinator};updateCoordinator(e=this.props.value?.crop){return this.value.value=e,this.current.value=e,this}reset=()=>(this.current.value=this.value.value,!0);onMounted=()=>{this.updateCoordinator(this.props.value?.crop),this.stopWatch(),this.registerWatch(ee(()=>this.props.value?.crop,e=>this.updateCoordinator(e)))};onSave=()=>{this.value.value=this.current.value,this.onCrop?.()}},y=class{props;event;text;constructor(e,t,n){this.props=e,this.event=t,this.text=n}get dialog(){return{icon:this.props.iconWarning,description:this.text.deleteConfirm,clickOkAndClose:!0,onOk:this.event.onDelete}}is(){return this.props.confirmDelete!==!1}},b=class{props;file;emits;constructor(e,t,n){this.props=e,this.file=t,this.emits=n}onCrop=()=>{this.emits?.(`crop`,this.file.get())};onDelete=e=>{e?.stopPropagation(),this.emits?.(`delete`,this.file.get())};onRetry=e=>{e?.stopPropagation(),this.emits?.(`retry`,this.file.get())}},x=class{props;crop;constructor(e,t){this.props=e,this.crop=t}mediaFile=u(()=>{let e=this.getSource();if(e)return new ie(e,e===this.thumbnail?void 0:this.getFile()?.type||this.props.value?.type)});get image(){return this.imageOriginal??this.getIcon()}get imageOriginal(){if(this.props.image)return this.props.image;if(this.thumbnail)return this.thumbnail;if(this.isImage())return this.src||this.getFile()}get name(){return this.getFile()?.name||this.props.value?.name||``}get size(){return r(this.getFile()?.size??this.props.value?.size??0)}get sizeFormatted(){return new le().sizeFile(this.size)}get src(){return this.props.value?.value}get thumbnail(){return this.props.value?.thumbnail}isImage(){let e=(this.getFile()?.type||this.props.value?.type)?.toLowerCase();return!!(this.mediaFile.value?.isImage()||e?.startsWith(`image/`))}get(){let e=this.getFile(),t=this.crop.coordinator;if(e)return{...this.props.value,file:e,...t===void 0?{}:{crop:t},name:e.name||this.props.value?.name,size:e.size,type:e.type||this.props.value?.type||void 0,lastModified:e.lastModified||this.props.value?.lastModified};if(this.props.value)return{...this.props.value,...t===void 0?{}:{crop:t}}}getFile(){return this.props.file??this.props.value?.file}getIcon(){return this.mediaFile.value?.icon}getSource(){return this.thumbnail||this.getFile()||this.src||this.name||void 0}},S=class{props;file;appearance;status;constructor(e,t,n,r){this.props=e,this.file=t,this.appearance=n,this.status=r}get max(){return this.file.size}get progressProps(){let e={visible:this.status.isUploading()};return this.appearance.isTile()||(e.position=`static`),this.isDeterminate()&&(e.value=this.value,e.max=this.max),this.appearance.isCircular()?{...e,circular:!0}:{...e,linear:!0}}get value(){return a(this.props.loading)&&`value`in this.props.loading?r(this.props.loading.value??0):0}isDeterminate(){return a(this.props.loading)&&`value`in this.props.loading}},C=class{props;file;text;constructor(e,t,n){this.props=e,this.file=t,this.text=n}get message(){return this.isUploading()?this.text.loadingFile:this.isUploaded()?this.text.uploadSuccess:this.isError()?this.text.error:this.file.sizeFormatted}get status(){return this.props.loading?`uploading`:this.props.status??`idle`}is(e){return this.status===e}isError(){return this.is(`error`)}isIdle(){return this.is(`idle`)}isUploaded(){return this.is(`uploaded`)}isUploading(){return this.is(`uploading`)}},w=class extends se{constructorItems={appearance:{item:g,parameters:()=>[this.props]},button:{item:_,parameters:()=>[this.props,this.i(`event`),this.i(`text`)]},buttonCrop:{item:h,canCreate:()=>!this.props.readonly&&this.i(`crop`).is(),parameters:()=>[this.props,this.naming,this.components,()=>this.i(`button`).crop,`buttonCrop`]},buttonDelete:{item:h,canCreate:()=>!this.props.readonly,parameters:()=>[this.props,this.naming,this.components,()=>this.i(`button`).delete,`buttonDelete`]},buttonRetry:{item:h,canCreate:()=>!this.props.readonly&&this.i(`status`).isError(),parameters:()=>[this.props,this.naming,this.components,()=>this.i(`button`).retry,`buttonRetry`]},caption:{item:tt,parameters:()=>[{},this.naming]},crop:{item:v,parameters:()=>[this.props,this.i(`text`),()=>this.i(`event`).onCrop()]},delete:{item:y,parameters:()=>[this.props,this.i(`event`),this.i(`text`)]},enabled:{item:rt,parameters:()=>[this.props]},event:{item:b,parameters:()=>[this.props,this.i(`file`),this.emits]},file:{item:x,parameters:()=>[this.props,this.i(`crop`)]},iconStatus:{item:ct,canCreate:()=>this.i(`status`).isUploaded()||this.i(`status`).isError(),parameters:()=>[()=>({selected:this.i(`status`).isUploaded(),icon:{icon:this.props.iconError,iconActive:this.props.iconSuccess,success:this.i(`status`).isUploaded(),error:this.i(`status`).isError()}}),this.naming,this.components]},image:{item:dt,parameters:()=>[()=>({...this.props,image:this.i(`file`).image,coordinator:this.i(`crop`).coordinator}),this.naming,this.components,void 0,()=>({alt:this.i(`file`).name})]},imageCrop:{item:ei,canCreate:()=>!this.props.readonly&&this.i(`crop`).is(),parameters:()=>[this.props,this.naming,this.components,()=>({coordinator:this.i(`crop`).coordinator,image:this.i(`file`).imageOriginal,onResize:this.i(`crop`).onResize})]},label:{item:ot,parameters:()=>[()=>({label:this.i(`file`).name}),this.naming]},progress:{item:ut,canCreate:()=>this.i(`status`).isUploading(),parameters:()=>[()=>({...this.props,loading:this.props.loading??this.i(`status`).isUploading()}),this.naming,this.components,()=>this.i(`progressValue`).progressProps]},progressValue:{item:S,parameters:()=>[this.props,this.i(`file`),this.i(`appearance`),this.i(`status`)]},skeleton:{item:p,canCreate:()=>p.is(this.props),parameters:()=>[this.props,this.naming,[`classBackground`]]},status:{item:C,parameters:()=>[this.props,this.i(`file`),this.i(`text`)]},text:{item:an,parameters:()=>[this.props]}};constructor(e,t,n,r,i,a,o){super(e,t,n,r,i,a,o)}get aria(){return{...f.disabled(!!this.props.disabled),...f.busy(this.i(`status`).isUploading())}}get classes(){return this.callInstance(`skeleton`,e=>e.classes,{})}get expose(){return{getFile:()=>this.i(`file`).getFile(),getStatus:()=>this.i(`status`).status,getCrop:()=>this.i(`crop`).coordinator,delete:()=>this.i(`event`).onDelete(),retry:()=>this.i(`event`).onRetry()}}},T=class extends ne{item;constructor(e,t,n,r=w){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return this.item.expose}initClasses(){return{main:this.item.classes,thumbnail:this.naming.getSubClass(`thumbnail`),body:this.naming.getSubClass(`body`),label:this.naming.getSubClass(`label`),caption:this.naming.getSubClass(`caption`),progress:this.naming.getSubClass(`progress`),actions:this.naming.getSubClass(`actions`),buttonCrop:this.naming.getSubClass(`buttonCrop`),buttonDelete:this.naming.getSubClass(`buttonDelete`),buttonRetry:this.naming.getSubClass(`buttonRetry`)}}initStyles(){return{}}initRender(){return c(`div`,i(this.getAttrs(),{ref:this.element,class:this.classes?.value.main,style:this.styles?.value,...this.item.aria}),this.renderChildren())}renderChildren=()=>{let e=this.item.i(`appearance`);return e.isTile()?this.renderTile():e.isCompact()?this.renderCompact():this.renderList()};renderTile=()=>[...this.renderThumbnail(),...this.renderProgress(),...this.renderActions()];renderCompact=()=>[...this.item.i(`label`).render(),...this.renderStatus(),...this.renderActions()];renderList=()=>[...this.renderThumbnail(),...this.renderBody(),...this.renderActions()];renderActions=()=>this.props.readonly?[]:[c(`div`,{class:this.classes?.value.actions},[...this.renderButtonRetry(),...this.renderDialogCrop(),...this.renderDialog()])];renderBody=()=>[c(`div`,{class:this.classes?.value.body},[...this.item.i(`label`).render(),...this.renderProgress(),...this.renderCaption()])];renderButtonCrop=e=>this.item.callInstance(`buttonCrop`,t=>t.render(void 0,i(e?.binds??{},{class:this.classes?.value.buttonCrop})),[]);renderButtonDelete=e=>this.item.callInstance(`buttonDelete`,t=>t.render(void 0,i(e?.binds??{},{class:this.classes?.value.buttonDelete})),[]);renderButtonRetry=()=>this.item.i(`status`).isError()?this.item.callInstance(`buttonRetry`,e=>e.render(void 0,{class:this.classes?.value.buttonRetry}),[]):[];renderCaption=()=>this.item.i(`caption`).render([...this.renderStatus(),this.item.i(`status`).message]);renderCrop=()=>this.item.callInstance(`imageCrop`,e=>e.render(),[]);renderDialog=()=>{let e=this.item.i(`delete`);return e.is()&&this.components?.is(`dialog`)?this.components.render(`dialog`,e.dialog,{control:this.renderButtonDelete}):this.renderButtonDelete()};renderDialogCrop=()=>{let e=this.item.i(`crop`);return e.is()&&this.components?.is(`dialog`)?this.components.render(`dialog`,e.dialog,{default:this.renderCrop,control:this.renderButtonCrop}):[]};renderProgress=()=>this.item.i(`status`).isUploading()?this.item.callInstance(`progress`,e=>e.render(void 0,{class:this.classes?.value.progress}),[]):[];renderStatus=()=>{let e=this.item.i(`status`);return e.isUploaded()||e.isError()?this.item.callInstance(`iconStatus`,e=>e.renderIcon(),[]):[]};renderThumbnail=()=>[c(`div`,{class:this.classes?.value.thumbnail},this.item.i(`image`).render())]},E={confirmDelete:!0,crop:!0,appearance:`list`,status:`idle`}})))()}var O;function k(){return(k=e((()=>{lr(),O=ur})))()}var A,j;function M(){return(M=e((()=>{D(),A={appearance:[`list`,`compact`,`tile`],status:[`uploading`,`uploaded`,`error`,`idle`],palette:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},j={...E,iconCrop:`crop`,iconDelete:`delete`,iconRetry:`refresh`,iconSuccess:`check_circle`,iconError:`cancel`,iconWarning:`error`,appearance:`list`,status:`idle`}})))()}var N;function P(){return(P=e((()=>{d(),l(),D(),tr(),k(),rr(),tn(),ti(),sr(),M(),N=ae({name:`D1InputFileItem`,inheritAttrs:!1,__name:`D1InputFileItem`,props:s({readonly:{type:Boolean},disabled:{type:Boolean},image:{},imageAttrs:{},imageCropAttrs:{},loading:{type:[Boolean,Object]},buttonAttrs:{},isSkeleton:{type:Boolean},textCrop:{type:[String,Function]},textDeleteConfirm:{type:[String,Function]},textDelete:{type:[String,Function]},textError:{type:[String,Function]},textLoadingFile:{type:[String,Function]},textRetry:{type:[String,Function]},textUploadSuccess:{type:[String,Function]},selected:{type:Boolean},value:{},file:{},crop:{type:Boolean},confirmDelete:{type:Boolean},iconCrop:{},iconDelete:{},iconRetry:{},iconSuccess:{},iconError:{},iconWarning:{},focus:{type:Boolean},appearance:{},status:{},palette:{}},j),emits:[`crop`,`delete`,`retry`],setup(e,{expose:t,emit:r}){let i=r,a=e,o=u(()=>({main:{"d1-inputFileItem":!0,"d1-inputFileItem--focus":a.focus,"d1-inputFileItem--selected":a.selected,"d1-inputFileItem--disabled":a.disabled,"d1-inputFileItem--readonly":a.readonly,[`d1-inputFileItem--appearance--${a.appearance}`]:n(A.appearance,a.appearance),[`d1-inputFileItem--status--${a.status}`]:n(A.status,a.status),[`d1-palette d1-palette--${a.palette}`]:n(A.palette,a.palette)}})),s=u(()=>({})),c=new T(`d1.inputFileItem`,a,{emits:i,classes:o,styles:s,components:{button:nr,dialog:O,icon:ir,image:nn,imageCrop:ni,progress:cr},compMod:{buttonCrop:u(()=>({secondary:!0,roundedFull:!0,size:`xs`,palette:`neutral`,inverse:a.appearance===`tile`})),buttonDelete:u(()=>({secondary:!0,roundedFull:!0,size:`xs`,palette:`neutral`,inverse:a.appearance===`tile`})),buttonRetry:u(()=>({secondary:!0,roundedFull:!0,size:`xs`,palette:`neutral`,inverse:a.appearance===`tile`}))}}),l=c.render();return t(c.expose()),l}})})))()}var F;function I(){return(I=e((()=>{P(),F=N})))()}var L,R,z,B;function V(){return(V=e((()=>{dn(),M(),L=[{name:`appearance`,type:`string`,option:[`list`,`compact`,`tile`]},{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`confirmDelete`,type:`boolean`},{name:`crop`,type:`boolean`},{name:`disabled`,type:`boolean`},{name:`file`,type:`File`},{name:`focus`,type:`boolean`},{name:`iconCrop`,type:`string`},{name:`iconDelete`,type:`string`},{name:`iconError`,type:`string`},{name:`iconRetry`,type:`string`},{name:`iconSuccess`,type:`string`},{name:`iconWarning`,type:`string`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`imageCropAttrs`,type:`ConstrBind<ImageCropProps>`},{name:`isSkeleton`,type:`boolean`},{name:`loading`,type:`boolean | ConstrBind<ProgressProps>`},{name:`palette`,type:`string`,option:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},{name:`readonly`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`status`,type:`string`,option:[`uploading`,`uploaded`,`error`,`idle`]},{name:`textCrop`,type:`TextValue`},{name:`textDelete`,type:`TextValue`},{name:`textDeleteConfirm`,type:`TextValue`},{name:`textError`,type:`TextValue`},{name:`textLoadingFile`,type:`TextValue`},{name:`textRetry`,type:`TextValue`},{name:`textUploadSuccess`,type:`TextValue`},{name:`value`,type:`FieldFileValue`}],R=[{name:`actions`,description:`Actions slot / Слот действий`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Default slot / Слот по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`thumbnail`,description:`Thumbnail slot / Слот миниатюры`,properties:[{name:`props`,type:`(any) | undefined`}]}],z=[{name:`crop`,description:`Crop event / Событие кадрирования`,properties:[{name:`file?`,type:`FieldFileValue | undefined`}]},{name:`delete`,description:`Delete event / Событие удаления`,properties:[{name:`file?`,type:`FieldFileValue | undefined`}]},{name:`retry`,description:`Retry event / Событие повтора`,properties:[{name:`file?`,type:`FieldFileValue | undefined`}]}],B={component:`InputFileItem`,props:L,slots:R,events:z,defaults:j,wikiDesign:ln}})))()}var H;function U(){return(U=e((()=>{sn(),m(),V(),H=new on(B.component,B.props,B.defaults,B.wikiDesign,un,ue)})))()}var ri=t({InputFileItem:()=>J,InputFileItemAppearance:()=>Y,InputFileItemSkeleton:()=>X,InputFileItemTestExposeAndEvents:()=>Z,__namedExportsOrder:()=>Q,default:()=>q}),W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{oe(),I(),U(),ar(),d(),m(),ce(),{expect:W,within:G,userEvent:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/InputFileItem`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},J={},Y={name:`Режимы отображения и состояния`,render:()=>({components:{D1InputFileItem:F},setup(){return{image1:cn}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <span class="wiki-storybook-item__label wiki-storybook-item__label--static">List appearance:</span>
            <div class="wiki-storybook-flex-column">
              <D1InputFileItem
                appearance="list"
                status="idle"
                :value="{ name: 'document-contract.pdf', size: 1048576 }"
              />
              <D1InputFileItem
                appearance="list"
                status="uploading"
                :loading="{ visible: true, value: 1400000 }"
                :value="{ name: 'image.jpg', size: 2097152, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="list"
                status="uploaded"
                :value="{ name: 'photo.jpg', size: 3145728, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="list"
                status="error"
                :value="{ name: 'archive-backup.zip', size: 5242880 }"
              />
            </div>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <span class="wiki-storybook-item__label wiki-storybook-item__label--static">Compact appearance:</span>
            <div class="wiki-storybook-column">
              <D1InputFileItem
                appearance="compact"
                status="idle"
                :value="{ name: 'document.pdf', size: 1048576 }"
              />
              <D1InputFileItem
                appearance="compact"
                status="uploading"
                :loading="{ visible: true, value: 500000 }"
                :value="{ name: 'archive.zip', size: 1048576 }"
              />
              <D1InputFileItem
                appearance="compact"
                status="uploaded"
                :value="{ name: 'avatar.png', size: 512000 }"
              />
              <D1InputFileItem
                appearance="compact"
                status="error"
                :value="{ name: 'invoice.pdf', size: 120000 }"
              />
            </div>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <span class="wiki-storybook-item__label wiki-storybook-item__label--static">Tile appearance:</span>
            <div class="wiki-storybook-flex">
              <D1InputFileItem
                appearance="tile"
                status="idle"
                :value="{ name: 'scenery.jpg', size: 4194304, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="uploading"
                :loading="{ visible: true, value: 1400000 }"
                :value="{ name: 'uploading.jpg', size: 2097152, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="uploaded"
                :value="{ name: 'photo.jpg', size: 3145728, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="error"
                :value="{ name: 'corrupted.jpg', size: 1048576, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="idle"
                :value="{ name: 'document.pdf', size: 1048576 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="uploading"
                :loading="{ visible: true, value: 650000 }"
                :value="{ name: 'archive.zip', size: 2097152 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="uploaded"
                :value="{ name: 'spreadsheet.xlsx', size: 524288 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="error"
                :value="{ name: 'presentation.key', size: 8388608 }"
              />
            </div>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <span class="wiki-storybook-item__label wiki-storybook-item__label--static">States:</span>
            <div class="wiki-storybook-flex-column">
              <D1InputFileItem
                selected
                :value="{ name: 'selected-item.pdf', size: 854000 }"
              />
              <D1InputFileItem
                disabled
                :value="{ name: 'disabled-file.docx', size: 420000 }"
              />
              <D1InputFileItem
                readonly
                :value="{ name: 'readonly-record.pdf', size: 1250000 }"
              />
            </div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=G(e);await W(t.getByText(`document-contract.pdf`)).toBeInTheDocument(),await W(t.getByText(`disabled-file.docx`)).toBeInTheDocument()}},X={name:`Скелетон`,render:()=>({components:{D1InputFileItem:F,D1Skeleton:or},template:`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex-column">
            <D1InputFileItem isSkeleton :value="{ name: 'loading-file.pdf', size: 1048576 }" />
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[aria-busy]`);await W(t).toBeInTheDocument()}},Z={name:`Тест: Expose API, delete, retry и crop`,render:()=>({components:{D1InputFileItem:F},setup(){let e=o(null),t=o(``),n=o(``);return{fileItemReference:e,statusText:t,eventText:n,testFile:new File([`abc`],`contract-draft.pdf`,{type:`application/pdf`}),inspectItem:()=>{t.value=String(e.value?.getStatus()??``)+`:`+String(e.value?.getFile()?.name??``)},callRetry:()=>e.value?.retry(),callDelete:()=>e.value?.delete(),onRetry:()=>{n.value=`retry`},onDelete:()=>{n.value=`delete`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="inspectItem">Inspect</button>
            <button type="button" class="wiki-storybook-button" @click="callRetry">Call retry()</button>
            <button type="button" class="wiki-storybook-button" @click="callDelete">Call delete()</button>
            <span data-testid="ifi-test-status">{{ statusText }}</span>
            <span data-testid="ifi-test-event">{{ eventText }}</span>
          </div>
          <D1InputFileItem
            ref="fileItemReference"
            status="error"
            :file="testFile"
            :confirmDelete="false"
            :crop="true"
            :value="{ name: 'contract-draft.pdf', size: 3, crop: [10, 10, 10, 10] }"
            @retry="onRetry"
            @delete="onDelete"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=G(e);await K.click(t.getByRole(`button`,{name:`Inspect`})),await W(t.getByTestId(`ifi-test-status`)).toHaveTextContent(`error:contract-draft.pdf`),await K.click(t.getByRole(`button`,{name:`Call retry()`})),await W(t.getByTestId(`ifi-test-event`)).toHaveTextContent(`retry`),await K.click(t.getByRole(`button`,{name:`Call delete()`})),await W(t.getByTestId(`ifi-test-event`)).toHaveTextContent(`delete`)}},Q=[`InputFileItem`,`InputFileItemAppearance`,`InputFileItemSkeleton`,`InputFileItemTestExposeAndEvents`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Режимы отображения и состояния',
  render: () => ({
    components: { D1InputFileItem },
    setup() {
      return {
        image1
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <span class="wiki-storybook-item__label wiki-storybook-item__label--static">List appearance:</span>
            <div class="wiki-storybook-flex-column">
              <D1InputFileItem
                appearance="list"
                status="idle"
                :value="{ name: 'document-contract.pdf', size: 1048576 }"
              />
              <D1InputFileItem
                appearance="list"
                status="uploading"
                :loading="{ visible: true, value: 1400000 }"
                :value="{ name: 'image.jpg', size: 2097152, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="list"
                status="uploaded"
                :value="{ name: 'photo.jpg', size: 3145728, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="list"
                status="error"
                :value="{ name: 'archive-backup.zip', size: 5242880 }"
              />
            </div>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <span class="wiki-storybook-item__label wiki-storybook-item__label--static">Compact appearance:</span>
            <div class="wiki-storybook-column">
              <D1InputFileItem
                appearance="compact"
                status="idle"
                :value="{ name: 'document.pdf', size: 1048576 }"
              />
              <D1InputFileItem
                appearance="compact"
                status="uploading"
                :loading="{ visible: true, value: 500000 }"
                :value="{ name: 'archive.zip', size: 1048576 }"
              />
              <D1InputFileItem
                appearance="compact"
                status="uploaded"
                :value="{ name: 'avatar.png', size: 512000 }"
              />
              <D1InputFileItem
                appearance="compact"
                status="error"
                :value="{ name: 'invoice.pdf', size: 120000 }"
              />
            </div>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <span class="wiki-storybook-item__label wiki-storybook-item__label--static">Tile appearance:</span>
            <div class="wiki-storybook-flex">
              <D1InputFileItem
                appearance="tile"
                status="idle"
                :value="{ name: 'scenery.jpg', size: 4194304, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="uploading"
                :loading="{ visible: true, value: 1400000 }"
                :value="{ name: 'uploading.jpg', size: 2097152, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="uploaded"
                :value="{ name: 'photo.jpg', size: 3145728, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="error"
                :value="{ name: 'corrupted.jpg', size: 1048576, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="idle"
                :value="{ name: 'document.pdf', size: 1048576 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="uploading"
                :loading="{ visible: true, value: 650000 }"
                :value="{ name: 'archive.zip', size: 2097152 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="uploaded"
                :value="{ name: 'spreadsheet.xlsx', size: 524288 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="error"
                :value="{ name: 'presentation.key', size: 8388608 }"
              />
            </div>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <span class="wiki-storybook-item__label wiki-storybook-item__label--static">States:</span>
            <div class="wiki-storybook-flex-column">
              <D1InputFileItem
                selected
                :value="{ name: 'selected-item.pdf', size: 854000 }"
              />
              <D1InputFileItem
                disabled
                :value="{ name: 'disabled-file.docx', size: 420000 }"
              />
              <D1InputFileItem
                readonly
                :value="{ name: 'readonly-record.pdf', size: 1250000 }"
              />
            </div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('document-contract.pdf')).toBeInTheDocument()
    await expect(canvas.getByText('disabled-file.docx')).toBeInTheDocument()
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1InputFileItem, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex-column">
            <D1InputFileItem isSkeleton :value="{ name: 'loading-file.pdf', size: 1048576 }" />
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const item = canvasElement.querySelector('[aria-busy]')
    await expect(item).toBeInTheDocument()
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Expose API, delete, retry и crop',
  render: () => ({
    components: { D1InputFileItem },
    setup() {
      const fileItemReference = ref<InputFileItemExpose | null>(null)
      const statusText = ref('')
      const eventText = ref('')
      const testFile = new File(['abc'], 'contract-draft.pdf', { type: 'application/pdf' })
      return {
        fileItemReference,
        statusText,
        eventText,
        testFile,
        inspectItem: () => {
          statusText.value = String(fileItemReference.value?.getStatus() ?? '') + ':' + String(fileItemReference.value?.getFile()?.name ?? '')
        },
        callRetry: () => fileItemReference.value?.retry(),
        callDelete: () => fileItemReference.value?.delete(),
        onRetry: () => { eventText.value = 'retry' },
        onDelete: () => { eventText.value = 'delete' }
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="inspectItem">Inspect</button>
            <button type="button" class="wiki-storybook-button" @click="callRetry">Call retry()</button>
            <button type="button" class="wiki-storybook-button" @click="callDelete">Call delete()</button>
            <span data-testid="ifi-test-status">{{ statusText }}</span>
            <span data-testid="ifi-test-event">{{ eventText }}</span>
          </div>
          <D1InputFileItem
            ref="fileItemReference"
            status="error"
            :file="testFile"
            :confirmDelete="false"
            :crop="true"
            :value="{ name: 'contract-draft.pdf', size: 3, crop: [10, 10, 10, 10] }"
            @retry="onRetry"
            @delete="onDelete"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Inspect' }))
    await expect(canvas.getByTestId('ifi-test-status')).toHaveTextContent('error:contract-draft.pdf')

    await userEvent.click(canvas.getByRole('button', { name: 'Call retry()' }))
    await expect(canvas.getByTestId('ifi-test-event')).toHaveTextContent('retry')

    await userEvent.click(canvas.getByRole('button', { name: 'Call delete()' }))
    await expect(canvas.getByTestId('ifi-test-event')).toHaveTextContent('delete')
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,X as i,J as n,H as o,Y as r,U as s,ri as t};