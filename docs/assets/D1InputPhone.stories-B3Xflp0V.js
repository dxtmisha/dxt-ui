import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{D as n,Dn as r,En as i,Jt as a,Qt as o,Rn as s,Rt as c,T as l,Tn as ee,X as u,an as d,bn as te,f as ne,ft as f,gn as p,gt as re,jn as m,mn as h,on as ie,s as ae,u as oe,vn as se,vr as ce,vt as le,wt as ue,y as de,yr as et}from"./iframe-DVSrIVEG.js";import{t as tt}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as g,t as nt}from"./ModelInclude-DKfzDxuS-DHVMNB59.js";import{n as rt,t as it}from"./TextInclude-HgYkUT2Z-CbQvfI5b.js";import{d as at,f as ot,n as st,o as ct,s as lt,t as ut}from"./wiki-DjMatuzr.js";import{n as dt,t as en}from"./FieldInputCheckInclude-BT3Wb_xQ-wFrHecll.js";import{a as tn,c as _,i as nn,n as rn,o as an,r as on,s as sn,t as cn}from"./FieldValueInclude-S8eTHCVt-BOQ75YtJ.js";import{n as ln,t as un}from"./FieldElementInclude-B-epH1KH-DDe2n_yu.js";import{a as dn,o as er}from"./D1Field-B9ghvgfh.js";import{a as tr,o as nr}from"./D1Mask-CbeU2SIc.js";import{n as rr,t as ir}from"./Mask-VMms81m_.js";import{n as ar,t as or}from"./Field-B-Qb7KEv.js";import{a as sr,n as cr,o as lr,t as ur}from"./D1InputPhoneDialCode-DCS4NNJQ.js";var v,y,b,x,S,C,w,T,E,D,O,k,A,dr;function j(){return(j=e((()=>{ne(),h(),sn(),en(),ln(),nt(),rt(),dn(),sr(),nr(),v=class{country;event;paste;constructor(e,t,n){this.country=e,this.event=t,this.paste=n}onAnimationstart=e=>{if(!this.event().isEnabled()||!e.animationName.includes(`autofill`))return;let t=e.target;t?.value&&this.handleAutofill(e,t.value)};onInput=e=>{if(!this.event().isEnabled())return;let t=e.target;t&&this.isAutofillInput(e,t)&&this.handleAutofill(e,t.value)};isAutofillInput(e,t){if(ue(e,t))return!0;let n=`inputType`in e&&f(e.inputType)?e.inputType:``;if(n===`insertFromPaste`)return!0;if(n===`insertText`||n===`insertCompositionText`){let t=`data`in e&&f(e.data)?e.data:``;return a.cleanPhone(t).length>1}return!1}handleAutofill(e,t){let n=`data`in e&&f(e.data)?e.data:void 0,r=((n?a.cleanPhone(n):``).length>1?this.resolveAutofill(n):void 0)??this.resolveAutofill(t);this.paste().applyResolved(e,r)}resolveAutofill(e){let t=e.match(/^[^\d+]*\+?\d+[^\d+]*(\+[\d\s()-]+)$/)?.[1];if(t){let e=this.paste().resolveFull(a.cleanPhone(t));if(e)return e}let n=a.cleanPhone(e);if(!n)return;let r=this.paste().resolveFull(n);if(r)return r;let i=this.country().toPhone();if(i&&n.startsWith(i))return this.paste().resolveFull(n.slice(i.length))}},y=class extends oe{props;data;event;list;value;modelCountry;item=s(l.getCountry());constructor(e,t,n,r,i,a){super(),this.props=e,this.data=t,this.event=n,this.list=r,this.value=i,this.modelCountry=a,this.initItem()}active=p(()=>this.isSameGroup()?this.item.value:this.list().resolveAllowed(this.data().valueItem.value)??this.item.value);activeDialCode=p(()=>{let e=this.active.value,t=a.getCodes(e);if(t.length>1){let n=this.value().item.value,r=n?a.cleanPhone(n):``,i=t.length;for(let n=1;n<i;n++){let i=t[n];if(i&&r.startsWith(a.cleanPhone(i)))return`${e}-${i}`}}return e});isPhonePrefix(e,t=this.item.value){return e===this.toPhone(t)||a.getCodes(t).some(t=>a.cleanPhone(t)===e)}update(){let e=this.list().resolveAllowed(this.data().valueItem.value);e&&!this.isSameGroup()&&(this.item.value=e)}onCountry=(e,t)=>{if(t&&!o(t.value)&&c(t.value)){let e=String(t.detail?.country??t.value);if(!this.list().isAllowed(e))return;let n=t.detail?.phone?String(t.detail.phone):this.toPhone(e);this.item.value=e,this.value().setFull(!1),this.event().onValue(n)}};onMounted=()=>{this.stopWatch(),this.updateDefault(),this.update();let e=this.props.country??this.props.modelCountry;e!==void 0&&e!==this.active.value&&this.modelCountry?.().emit(this.active.value),this.registerWatch(m(this.active,e=>this.modelCountry?.().emit(e)),m(()=>this.props.country??this.props.modelCountry,e=>this.updateByProp(e)),m(()=>this.props.countryDefault,()=>this.updateDefault()),m(this.list().item,()=>this.updateByAllowed()))};toPhone(e=this.item.value){return(a.get(e)?.phone??1).toString()}isMatchingValue(e){let t=this.value().item.value;if(!t)return!1;if(this.isPhonePrefix(a.cleanPhone(t),e))return!0;let n=a.getByPhone(t)?.item;return n?n.value===e||n.items.some(t=>t.value===e):!1}isSameGroup(){let e=this.data().valueItem.value,t=this.value().item.value;if(!e||!t)return!0;let n=this.item.value,r=a.cleanPhone(t);return this.isPhonePrefix(r,n)||e.items.some(e=>e.value===n)}updateByAllowed(){if(!this.list().isAllowed(this.item.value)){let e=this.list().getFirst();e&&(this.item.value=e,this.isMatchingValue(e)||(this.value().setFull(!1),this.event().onValue(this.toPhone(e))))}}updateByProp(e){e&&e!==this.active.value&&this.list().isAllowed(e)&&(this.item.value=e,this.isMatchingValue(e)||(this.value().setFull(!1),this.event().onValue(this.toPhone(e))))}updateDefault(){let e=this.props.countryDefault;e&&!this.props.country&&!this.props.modelCountry&&e!==this.item.value&&this.item.value===l.getCountry()&&this.list().isAllowed(e)&&(this.item.value=e,this.value().set(this.toPhone(e)),this.value().setFull(!1))}initItem(){let e=this.props.country??this.props.modelCountry??this.props.countryDefault;if(e&&this.list().isAllowed(e))this.item.value=e;else if(!this.list().isAllowed(this.item.value)){let e=this.list().getFirst();e&&(this.item.value=e)}}},b=class{props;constructor(e){this.props=e}item=p(()=>{let e=this.props.countryList??this.props.inputPhoneDialCodeAttrs?.countryList??this.props.inputPhoneDialCodeAttrs?.menuCountryAttrs?.list;if(o(e)&&e.length>0)return e.map(e=>a.get(e)?.value??e)});isAllowed(e){let t=this.item.value;if(!t)return!0;if(!e)return!1;let n=a.get(e)?.value??e;return t.includes(n)}getFirst(){return this.item.value?.[0]}resolveAllowed(e){if(e)return e.value&&this.isAllowed(e.value)?e.value:e.items.find(e=>this.isAllowed(e.value))?.value}},x=class extends oe{props;country;countryList;element;value;constructor(e,t,n,r,i){super(),this.props=e,this.country=t,this.countryList=n,this.element=r,this.value=i}item=p(()=>this.valueItem.value??a.getByCode(this.country().item.value));valueItem=p(()=>{let e=this.value().item.value;if(!this.props.countryBlock&&e){let t=a.getByPhone(e)?.item;if(t&&this.countryList().resolveAllowed(t))return t}});valueDefault=p(()=>this.country().toPhone());e164=p(()=>{if(this.value().isFull.value&&this.value().item.value)return this.getDetail().e164||void 0});digits=p(()=>{if(this.value().isFull.value&&this.value().item.value)return this.getDetail().digits||void 0});isBarePrefix(e){return this.country().isPhonePrefix(e,this.country().active.value)}getDetail(e){let t=n(e===void 0?this.value().item.value:e),r=this.country().active.value,i=this.getPhoneInfo(t,r),a=this.resolveActiveItem(i.item,r);return{...i,item:a,phone:i.phone??``,isFull:this.value().isFull.value}}focus(){this.element().get()?.focus()}onMounted=()=>{this.stopWatch(),this.value().boolean||(this.value().set(this.valueDefault.value),this.value().setFull(!1)),this.registerWatch(m([this.valueItem,()=>this.value().item.value],()=>{this.country().update(),this.syncFullState()},{flush:`sync`}))};onWindow=e=>{e.open||r(()=>{this.focus()})};isPrefixedFullPhone(e,t){let n=a.getByPhoneFull(e);if(!(n.item?.value&&n.format!==e))return!1;let r=`${t}${e}`,i=a.getByPhoneFull(r);return!(i.item?.value&&i.format!==r)}getPhoneInfo(e,t){let n=a.cleanPhone(e);if(!n)return{item:a.getByCode(t),phone:``,full:``,format:``,mask:``,e164:``,digits:``};if(this.props.countryBlock){let r=this.country().toPhone(t);if(!(r&&n.startsWith(r)&&(e.trim().startsWith(`+`)||n===r||this.isPrefixedFullPhone(n,r))))return a.getByPhoneFull(`${r}${n}`,!0)}return a.getByPhoneFull(e,!0)}resolveActiveItem(e,t){return e?e.value===t?e:a.getByCode(t)||e:a.getByCode(t)}syncFullState(){if(this.props.countryBlock)return;let e=this.value().item.value;if(!e)return;let t=a.cleanPhone(e);if(this.isBarePrefix(t))this.value().setFull(!1);else if(!this.value().isFull.value&&t){let e=a.getByPhoneFull(t);e.item?.value&&e.format!==t&&this.countryList().resolveAllowed(e.item)&&this.value().setFull(!0)}}},S=class extends tn{data;modelE164;modelDigits;constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,i,a,o),this.data=r,this.modelE164=s,this.modelDigits=c}onMounted=()=>{this.stopWatch(),this.registerWatch(m(this.value().itemByFull,e=>{this.model.emit(e)}),m(this.data().e164,e=>{this.modelE164?.().emit(e)}),m(this.data().digits,e=>{this.modelDigits?.().emit(e)}))};getData(){return{...super.getData(),detail:{...this.data().getDetail(),...this.props.detail}}}emitModel(){super.emitModel(),this.modelE164?.().emit(this.data().e164.value),this.modelDigits?.().emit(this.data().digits.value)}},C=class{props;country;data;value;constructor(e,t,n,r){this.props=e,this.country=t,this.data=n,this.value=r}item=p(()=>{let e=this.value().item.value;return e?this.props.countryBlock?this.formatByCountry(e):a.getByPhoneFull(e,!0).format:``});formatByCountry(e){let t=this.data().valueDefault.value,n=a.cleanPhone(e),r=a.getByPhoneFull(e,!0);if(n&&(r.item?.value!==this.country().item.value||!n.startsWith(t))){let e=`${t}${n}`,r=a.getByPhoneFull(e,!0);if(r.format!==e)return r.format}return r.format}},w={$:{match:/[123567890]/,pattern:`[123567890]+`},"~":{match:/[123456790]/,pattern:`[123456790]+`},"=":{match:/[123456789]/,pattern:`[123456789]+`},"?":{match:/[0-9]/,pattern:`^(?!06)[0-9]+$`},"*":{match:/[0-9]/}},T=class{props;data;value;constructor(e,t,n){this.props=e,this.data=t,this.value=n}mask=p(()=>{let e=this.data().item.value?.[this.props.countryBlock?`mask`:`maskFull`];return e&&e.length>0?e:`+************`});maskProps=p(()=>{let e=this.mask.value;return{modelValue:this.props.modelValue,value:this.value().item.value??this.data().valueDefault.value,mask:{mask:e,visiblePartly:!0,groupSave:!1,special:w,check:`.{7,}`},maskVisible:o(e)&&e.length<2,maskAttrs:this.props.maskAttrs}})},E=class{props;country;countryList;element;event;value;constructor(e,t,n,r,i,a){this.props=e,this.country=t,this.countryList=n,this.element=r,this.event=i,this.value=a}applyResolved(e,t){t&&this.isAllowedPaste(t.country,t.format)&&(ie(e),this.applyFullPaste(t.country,t.format))}onPaste=e=>{if(!this.event().isEnabled()||this.hasSelection(e))return;let t=e.clipboardData?.getData(`text`),n=t?a.cleanPhone(t):``;n&&this.applyResolved(e,this.resolveFull(n))};resolveFull(e){let t=this.getFullInfo(e);if(t?.item?.value)return{country:this.countryList().resolveAllowed(t.item)??t.item.value,format:t.format};let n=this.country().active.value,r=a.get(n)?.within;if(!r||!e.startsWith(r))return;let i=this.getFullInfo(`${this.country().toPhone(n)}${e.slice(r.length)}`);if(i?.item?.items.some(e=>e.value===n))return{country:n,format:i.format}}isAllowedPaste(e,t){return this.countryList().isAllowed(e)?!this.props.countryBlock||a.cleanPhone(t).startsWith(this.country().toPhone()):!1}hasSelection(e){let t=e.target,n=t?.selectionStart??0,r=t?.selectionEnd??0;return n!==r&&(n>0||r<(t?.value.length??0))}getFullInfo(e){let t=a.getByPhoneFull(e);if(t.item?.value&&t.format!==e)return t}async applyFullPaste(e,t){this.props.countryBlock||(this.country().item.value=e),this.value().setFull(!0),this.event().onValue(t),await r();let n=this.element().getElement().value;n&&`setValue`in n&&d(n.setValue)&&n.setValue(t)}},D=class extends cn{props;countryList;data;text;constructor(e,t,n,r,i,a,o,s,c,l){super(e,t,n,a,o,s,l),this.props=e,this.countryList=r,this.data=i,this.text=c}set(e){return`status`in e&&e.status===!0?(this.validation.value=void 0,this):super.set(e)}isAllowedByCountryList(e){if(this.props.countryBlock||!this.countryList().item.value)return!0;let t=a.getByPhone(e)?.item;return t?!!this.countryList().resolveAllowed(t):!1}isBareDefaultPrefix(e){return!this.props.countryBlock&&this.data().isBarePrefix(e)}getPhoneMatchRule(e,t){if(d(e)||f(e)||le(e))return e;if(t&&re(e)){if(u(e,t))return e[t];let n=t.toUpperCase();if(u(e,n))return e[n];let r=t.toLowerCase();if(u(e,r))return e[r]}}checkByInput(e){let t=a.cleanPhone(n(e));if(!t||this.isBareDefaultPrefix(t))return super.checkByInput(``);let r=super.checkByInput(e);return r&&!r.status?r:!this.value().isFull.value||!this.isAllowedByCountryList(t)?this.checkIncomplete(e):this.checkPhoneMatch(e)||r}checkIncomplete(e,t){return{group:dt,status:!1,validationMessage:t??this.text?.().invalidPhone??``,value:e}}checkPhoneMatch(e){let t=this.props.phoneMatch;if(!t)return;let r={...this.data().getDetail(e),value:n(e)},i=r.item?.value??``,a=this.getPhoneMatchRule(t,i);if(a)return this.evaluatePhoneMatchRule(a,e,r)}evaluatePhoneMatchRule(e,t,n){if(d(e)){let r=e(n);return r===!1?this.checkIncomplete(t):f(r)&&r.length>0?this.checkIncomplete(t,r):void 0}let r=n.phone??``;if(le(e))return new RegExp(e.source,e.flags.replace(/[gy]/g,``)).test(r)?void 0:this.checkIncomplete(t);try{if(!new RegExp(e).test(r))return this.checkIncomplete(t)}catch{return this.checkIncomplete(t)}}},O=class extends an{props;data;constructor(e,t,n,r){super(e,n,r),this.props=e,this.data=t}itemByFull=p(()=>{if(this.isFull.value){let e=this.item.value;return!e||!this.props.formatOutput||this.props.formatOutput===`mask`?e:this.data().getDetail(e)[this.props.formatOutput]||void 0}});onMounted=()=>{this.stopWatch(),this.registerWatch(m([()=>this.props.value,()=>this.props.modelValue],this.update),m(()=>this.props.e164??this.props.modelE164,e=>{this.isExternalFormatEdit(`e164`,e)&&this.set(e)}),m(()=>this.props.digits??this.props.modelDigits,e=>{this.isExternalFormatEdit(`digits`,e)&&this.set(e)}))};isEdit(e){return e!==void 0&&(this.props.formatOutput===`e164`||this.props.formatOutput===`digits`)&&n(e)===this.data().getDetail(this.string)[this.props.formatOutput]?!1:super.isEdit(e)}isExternalFormatEdit(e,t){return t!==void 0&&n(t)!==this.data().getDetail(this.string)[e]}getOriginal(){let e=super.getOriginal();return c(e)?e:this.props.e164??this.props.modelE164??this.props.digits??this.props.modelDigits??e}},k=class extends de{constructorItems={attributes:{item:rn,parameters:()=>[this.props]},autofill:{item:v,parameters:()=>[()=>this.i(`country`),()=>this.i(`event`),()=>this.i(`paste`)]},change:{item:on,parameters:()=>[this.props]},code:{item:nn,parameters:()=>[this.props]},country:{item:y,parameters:()=>[this.props,()=>this.i(`data`),()=>this.i(`event`),()=>this.i(`countryList`),()=>this.i(`value`),()=>this.i(`modelCountry`)]},countryList:{item:b,parameters:()=>[this.props]},data:{item:x,parameters:()=>[this.props,()=>this.i(`country`),()=>this.i(`countryList`),()=>this.i(`elementItem`),()=>this.i(`value`)]},dialCode:{item:lr,canCreate:()=>!this.props.countryBlock,parameters:()=>[this.props,this.naming,this.components,()=>({value:this.i(`country`).activeDialCode.value,...this.props.countryReadonly?{readonly:!0}:{},onClick:this.i(`country`).onCountry,onWindow:this.i(`data`).onWindow})]},elementItem:{item:un,parameters:()=>[this.props,this.element]},event:{item:S,parameters:()=>[this.props,()=>this.i(`change`),()=>this.i(`value`),()=>this.i(`data`),()=>this.i(`validation`),this.emits,()=>this.callInstance(`form`,e=>e),()=>this.i(`modelE164`),()=>this.i(`modelDigits`)]},field:{item:er,parameters:()=>[this.props,this.naming,this.components,void 0,void 0,()=>this.i(`value`),()=>this.i(`event`)]},form:{item:_,canCreate:()=>_.is(this.props),parameters:()=>[this.props,()=>this.i(`value`),()=>this.i(`validation`)]},format:{item:C,parameters:()=>[this.props,()=>this.i(`country`),()=>this.i(`data`),()=>this.i(`value`)]},mask:{item:tr,parameters:()=>[()=>this.i(`phoneMask`).maskProps.value,this.naming,this.components,void 0,void 0,()=>this.i(`value`),()=>this.i(`data`).valueDefault.value]},modelCountry:{item:g,parameters:()=>[`country`,this.emits]},modelDigits:{item:g,parameters:()=>[`digits`,this.emits]},modelE164:{item:g,parameters:()=>[`e164`,this.emits]},paste:{item:E,parameters:()=>[this.props,()=>this.i(`country`),()=>this.i(`countryList`),()=>this.i(`elementItem`),()=>this.i(`event`),()=>this.i(`value`)]},phoneMask:{item:T,parameters:()=>[this.props,()=>this.i(`data`),()=>this.i(`value`)]},text:{item:it,parameters:()=>[this.props]},validation:{item:D,parameters:()=>[this.props,()=>this.i(`attributes`),()=>this.i(`value`),()=>this.i(`countryList`),()=>this.i(`data`),()=>this.i(`change`),()=>this.i(`code`),void 0,()=>this.i(`text`),this.isMounted]},value:{item:O,parameters:()=>[this.props,()=>this.i(`data`),()=>this.i(`elementItem`)]}};constructor(e,t,n,r,i,a,o){super(e,t,n,r,i,a,o),this.i(`country`),this.i(`data`),this.i(`event`),this.i(`validation`),this.callInstance(`form`,e=>e)}},A={autocomplete:`tel`,formatOutput:`mask`},dr=class extends ae{item;constructor(e,t,n,r=k){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return{...this.item.i(`value`).expose(),...this.item.i(`validation`).expose(),getDetail:()=>this.item.i(`data`).getDetail()}}initClasses(){return{main:{}}}initStyles(){return{}}initRender(){return this.item.i(`field`).render({...this.slots,...this.renderDialCodeSlot(),default:this.renderInput},i(this.getAttrs(),{class:this.classes?.value.main,style:this.styles?.value,validationMessage:this.item.i(`validation`).message}))}renderDialCodeSlot=()=>this.props.countryBlock?{}:{leading:()=>this.item.callInstance(`dialCode`,e=>e.render(),[])};renderInput=e=>this.props.disabled||this.props.readonly?this.renderInputPlain(e):this.renderMask(e);renderInputPlain=e=>{let t=this.item.i(`event`);return[te(`input`,i({autocomplete:`tel`,inputMode:`tel`,onFocus:t.onFocus,onBlur:t.onBlur},this.item.i(`attributes`).listForInput,e.binds,{ref:this.element,value:this.item.i(`format`).item.value}))]};renderMask=e=>{let t=this.item.i(`autofill`),n=this.item.i(`event`),r=this.item.i(`paste`);return this.item.i(`mask`).render(void 0,{ref:this.element,class:e.className,align:this.props.align,inputAttrs:i({autocomplete:`tel`,inputMode:`tel`,onInput:t.onInput,onPaste:r.onPaste,onAnimationstart:t.onAnimationstart},this.item.i(`attributes`).listForInput,e.binds),onFocus:n.onFocus,onBlur:n.onBlur,onInput:n.onInput,onChange:n.onChange})}}})))()}var ei;function ti(){return(ti=e((()=>{cr(),ei=ur})))()}var M;function N(){return(N=e((()=>{j(),M={...A}})))()}var ni;function ri(){return(ri=e((()=>{h(),j(),ar(),ti(),rr(),N(),ni=se({name:`D1InputPhone`,inheritAttrs:!1,__name:`D1InputPhone`,props:ee({disabled:{type:Boolean},readonly:{type:Boolean},countryList:{},inputPhoneDialCodeAttrs:{},icon:{},selected:{type:Boolean},iconTurn:{type:Boolean},iconHide:{type:Boolean},iconDir:{type:Boolean},iconPalette:{type:Boolean},iconAttrs:{},iconTrailing:{},iconTrailingTurnOnly:{type:Boolean},iconTrailingDirOnly:{type:Boolean},iconTrailingPalette:{type:Boolean},prefix:{},prefixId:{},suffix:{},suffixId:{},captionDecorative:{type:Boolean},label:{},labelId:{},counterId:{},fieldCounterAttrs:{},required:{type:Boolean},fieldLabelAttrs:{},forceShowMessage:{type:Boolean},hasHtmlCode:{type:Boolean},warning:{type:Boolean},helperMessage:{},warningMessage:{},validationMessage:{},fieldMessageAttrs:{},helperId:{},warningId:{},validationId:{},loading:{type:[Boolean,Object]},href:{},detail:{},index:{},isSkeleton:{type:Boolean},textCancel:{type:[String,Function]},id:{},focus:{type:Boolean},align:{},cancel:{},fieldAttrs:{},modelValue:{},"onUpdate:value":{type:Function},"onUpdate:modelValue":{type:Function},placeholder:{},value:{},type:{},name:{},autofocus:{type:Boolean},tabindex:{},form:{},validationCode:{},inputAttrs:{},pattern:{},autocomplete:{},country:{},modelCountry:{},"onUpdate:country":{type:Function},"onUpdate:modelCountry":{type:Function},digits:{},modelDigits:{},"onUpdate:digits":{type:Function},"onUpdate:modelDigits":{type:Function},e164:{},modelE164:{},"onUpdate:e164":{type:Function},"onUpdate:modelE164":{type:Function},textInvalidPhone:{type:[String,Function]},countryDefault:{},countryReadonly:{type:Boolean},countryBlock:{type:Boolean},formatOutput:{},phoneMatch:{type:[String,Function,Object]},maskAttrs:{}},M),emits:[`update:value`,`update:modelValue`,`input`,`inputLite`,`change`,`changeLite`,`focus`,`blur`,`update:country`,`update:modelCountry`,`update:digits`,`update:modelDigits`,`update:e164`,`update:modelE164`],setup(e,{expose:t,emit:n}){let r=n,i=e,a=p(()=>({main:{"d1-inputPhone":!0}})),o=p(()=>({})),s=new dr(`d1.inputPhone`,i,{emits:r,classes:a,styles:o,components:{mask:ir,inputPhoneDialCode:ei,field:or}}),c=s.render();return t(s.expose()),c}})})))()}var P;function ii(){return(ii=e((()=>{ri(),P=ni})))()}var ai,oi,si,F;function ci(){return(ci=e((()=>{ut(),N(),ai=[{name:`align`,type:`string`,option:[`center`,`right`,`left`]},{name:`autocomplete`,type:`string`},{name:`autofocus`,type:`boolean`},{name:`cancel`,type:`string`,option:[`none`,`auto`,`always`]},{name:`captionDecorative`,type:`boolean`},{name:`counterId`,type:`string`},{name:`country`,type:`string`},{name:`countryBlock`,type:`boolean`},{name:`countryDefault`,type:`string`},{name:`countryList`,type:`string[]`},{name:`countryReadonly`,type:`boolean`},{name:`detail`,type:`Record<string, any>`},{name:`digits`,type:`string`},{name:`disabled`,type:`boolean`},{name:`e164`,type:`string`},{name:`fieldAttrs`,type:`ConstrBind<FieldProps>`},{name:`fieldCounterAttrs`,type:`ConstrBind<FieldCounterProps>`},{name:`fieldLabelAttrs`,type:`ConstrBind<FieldLabelProps>`},{name:`fieldMessageAttrs`,type:`ConstrBind<FieldMessageProps>`},{name:`focus`,type:`boolean`},{name:`forceShowMessage`,type:`boolean`},{name:`form`,type:`string`},{name:`formatOutput`,type:`string`,option:[`mask`,`e164`,`digits`]},{name:`hasHtmlCode`,type:`boolean`},{name:`helperId`,type:`string`},{name:`helperMessage`,type:`string`},{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconProps>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`id`,type:`string | number`},{name:`index`,type:`string | number`},{name:`inputAttrs`,type:`ConstrBind<Record<string, any>>`},{name:`inputPhoneDialCodeAttrs`,type:`ConstrBind<InputPhoneDialCodeProps>`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`loading`,type:`boolean | ConstrBind<ProgressProps>`},{name:`maskAttrs`,type:`ConstrBind<MaskProps>`},{name:`modelCountry`,type:`string`},{name:`modelDigits`,type:`string`},{name:`modelE164`,type:`string`},{name:`modelValue`,type:`string`},{name:`name`,type:`string`},{name:`onUpdate:country`,type:`((value: string) => void)`},{name:`onUpdate:digits`,type:`((value: string ) => void) | undefined`},{name:`onUpdate:e164`,type:`((value: string ) => void) | undefined`},{name:`onUpdate:modelCountry`,type:`((value: string) => void)`},{name:`onUpdate:modelDigits`,type:`((value: string ) => void) | undefined`},{name:`onUpdate:modelE164`,type:`((value: string ) => void) | undefined`},{name:`onUpdate:modelValue`,type:`((value: string) => void)`},{name:`onUpdate:value`,type:`((value: string) => void)`},{name:`pattern`,type:`string`},{name:`phoneMatch`,type:`InputPhoneMatch`},{name:`placeholder`,type:`string`},{name:`prefix`,type:`string | number`},{name:`prefixId`,type:`string`},{name:`readonly`,type:`boolean`},{name:`required`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`suffix`,type:`string | number`},{name:`suffixId`,type:`string`},{name:`tabindex`,type:`number`},{name:`textCancel`,type:`TextValue`},{name:`textInvalidPhone`,type:`TextValue`},{name:`type`,type:`string`,option:[`number`,`currency`,`checkbox`,`radio`,`search`,`text`,`number-format`,`email`,`password`,`datetime`,`date`,`year-month`,`time`,`hour-minute`,`tel`,`url`]},{name:`validationCode`,type:`FieldValidityCode`},{name:`validationId`,type:`string`},{name:`validationMessage`,type:`string`},{name:`value`,type:`string`},{name:`warning`,type:`boolean`},{name:`warningId`,type:`string`},{name:`warningMessage`,type:`string`}],oi=[{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`leading`,description:`Slot for displaying content before the input area / Слот для отображения контента перед областью ввода`,properties:[{name:`props`,type:`(FieldControl) | undefined`}]},{name:`prefix`,description:`Prefix slot/ Слот префикса`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`suffix`,description:`Suffix slot/ Слот суффикса`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for displaying content after the input area / Слот для отображения контента после области ввода`,properties:[{name:`props`,type:`(FieldControl) | undefined`}]}],si=[{name:`blur`,description:`Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`change`,description:`Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<any>`}]},{name:`changeLite`,description:`Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<any>`}]},{name:`focus`,description:`Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`input`,description:`Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<any>`}]},{name:`inputLite`,description:`Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<any>`}]},{name:`update:country`,description:`Update country event/ Событие обновления страны`,properties:[{name:`value`,type:`string`}]},{name:`update:digits`,description:`Update digits event/ Событие обновления цифр номера`,properties:[{name:`value`,type:`string | undefined`}]},{name:`update:e164`,description:`Update E.164 event/ Событие обновления номера E.164`,properties:[{name:`value`,type:`string | undefined`}]},{name:`update:modelCountry`,description:`Update model country event/ Событие обновления страны модели`,properties:[{name:`value`,type:`string`}]},{name:`update:modelDigits`,description:`Update model digits event/ Событие обновления цифр номера модели`,properties:[{name:`value`,type:`string | undefined`}]},{name:`update:modelE164`,description:`Update model E.164 event/ Событие обновления номера E.164 модели`,properties:[{name:`value`,type:`string | undefined`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`any`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`any`}]}],F={component:`InputPhone`,props:ai,slots:oi,events:si,defaults:M,wikiDesign:st}})))()}var I;function L(){return(L=e((()=>{ot(),ct(),ci(),I=new at(F.component,F.props,F.defaults,F.wikiDesign,lt,tt)})))()}var li=t({InputPhone:()=>B,InputPhoneCountryBlock:()=>H,InputPhoneCountryReadonly:()=>U,InputPhoneExpose:()=>K,InputPhoneSkeleton:()=>G,InputPhoneTestDialCodeAndDetection:()=>q,InputPhoneTestOutputFormatsAndMultiModel:()=>J,InputPhoneTestPhoneMatchAndAutocomplete:()=>Y,InputPhoneTestSlotsAndEvents:()=>Q,InputPhoneTestStatesAndCancel:()=>Z,InputPhoneTestValidation:()=>X,InputPhoneVModel:()=>V,InputPhoneWarning:()=>W,__namedExportsOrder:()=>di,default:()=>ui}),R,z,ui,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,di;function $(){return($=e((()=>{ce(),ii(),L(),h(),et(),{expect:R,userEvent:z}=__STORYBOOK_MODULE_TEST__,ui={title:`Ui/InputPhone`,component:P,parameters:{design:`d1`,docs:{description:{component:I.getDescription()}}},argTypes:I.getWiki(),args:I.getValues()},B={render:e=>({components:{D1InputPhone:P},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-group">
        <D1InputPhone
          class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding"
          v-bind="args"
        />
      </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-inputPhone`),n=e.querySelector(`input`);await R(t).toBeInTheDocument(),await R(n).toBeInTheDocument(),await R(n).toHaveAttribute(`inputmode`,`tel`)}},V={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1InputPhone:P},setup(){return{phone:s(`12025550147`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-gap">
            <button data-testid="btn-phone-us" class="wiki-storybook-button" @click="phone = '12025550147'">US (+1)</button>
            <button data-testid="btn-phone-ru" class="wiki-storybook-button" @click="phone = '79001234567'">RU (+7)</button>
            <span data-testid="phone-model-value">{{ phone }}</span>
          </div>

          <D1InputPhone
            v-model:value="phone"
            label="Phone number"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`input`),r=e.querySelector(`[data-testid="phone-model-value"]`),i=e.querySelector(`[data-testid="btn-phone-ru"]`),a=e.querySelector(`[data-testid="btn-phone-us"]`);await R(n?.value).toBe(`+1-202-555-0147`),await t(`Switch bound value to RU number`,async()=>{await z.click(i),await new Promise(e=>setTimeout(e,60))}),await R(r).toHaveTextContent(`79001234567`),await R(n?.value).toBe(`+7-900-123-45-67`),await t(`Switch bound value back to US number`,async()=>{await z.click(a),await new Promise(e=>setTimeout(e,60))}),await R(n?.value).toBe(`+1-202-555-0147`)}},H={name:`Блокировка страны`,render:()=>({components:{D1InputPhone:P},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputPhone
            country-default="DE"
            :country-block="true"
            label="Locked to Germany (DE)"
          />
          <D1InputPhone
            country-default="US"
            :country-block="false"
            label="Country selection enabled (US)"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[aria-haspopup="listbox"]`);await R(t.length).toBe(1);let n=e.querySelectorAll(`input`);await R(n.length).toBe(2),await R(n[0].value).toContain(`+49`),await R(n[1].value).toContain(`+1`)}},U={name:`Блокировка селектора страны (countryReadonly)`,render:()=>({components:{D1InputPhone:P},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputPhone
            country-default="RU"
            :country-readonly="true"
            value="79001234567"
            label="Country selector locked (RU)"
          />
          <D1InputPhone
            country-default="RU"
            :country-list="['RU']"
            value="79001234567"
            label="Single-country list auto-lock (RU)"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`input`);await R(t.length).toBe(2),await R(t[0]).not.toHaveAttribute(`readonly`),await R(t[0].value).toBe(`+7-900-123-45-67`),await R(t[1].value).toBe(`+7-900-123-45-67`)}},W={name:`Состояние предупреждения (warning)`,render:()=>({components:{D1InputPhone:P},template:`
        
        <D1InputPhone
          country-default="XK"
          value="38344123456"
          :warning="true"
          warning-message="Phone number from legacy profile needs confirmation"
          label="Contact phone (XK)"
        />
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-inputPhone`);await R(t).toBeInTheDocument(),await R(e.textContent).toContain(`Phone number from legacy profile needs confirmation`);let n=e.querySelector(`input`);await R(n?.value).toBe(`+383-44-123-456`)}},G={name:`Состояние скелетона`,render:()=>({components:{D1InputPhone:P},template:`
        
        <D1InputPhone
          :is-skeleton="true"
          label="Phone number"
        />
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-inputPhone`);await R(t).toBeInTheDocument()}},K={name:`Программный API (expose)`,render:()=>({components:{D1InputPhone:P},setup(){let e=s(null),t=s(`12025550147`),n=s(`ready`);return{phoneRef:e,phoneValue:t,exposeStatus:n,runReadState:()=>{let t=e.value?.getDetail?.();n.value=String(e.value?.getValue?.())+`|`+String(e.value?.checkValidity?.())+`|`+String(t?.e164??``)+`|`+String(e.value?.isChanged?.())},runSetValue:()=>{e.value?.setValue?.(`79001234567`);let t=e.value?.getDetail?.();n.value=`set:`+String(e.value?.getValue?.())+`|`+String(e.value?.checkValidity?.())+`|`+String(t?.item?.value??``)},runClear:()=>{e.value?.clear?.(),n.value=`cleared:`+String(e.value?.getValue?.())}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputPhone
            ref="phoneRef"
            v-model:value="phoneValue"
            required
            label="Expose demo"
          />
          <div class="wiki-storybook-flex wiki-storybook-gap">
            <button data-testid="btn-expose-read" class="wiki-storybook-button" @click="runReadState">getValue</button>
            <button data-testid="btn-expose-set" class="wiki-storybook-button" @click="runSetValue">setValue</button>
            <button data-testid="btn-expose-clear" class="wiki-storybook-button" @click="runClear">clear</button>
            <span data-testid="expose-status">{{ exposeStatus }}</span>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`[data-testid="expose-status"]`);await t(`Call exposed getValue, checkValidity, getDetail, and isChanged`,async()=>{await z.click(e.querySelector(`[data-testid="btn-expose-read"]`)),await new Promise(e=>setTimeout(e,40))}),await R(n).toHaveTextContent(`12025550147|true|+12025550147|true`),await t(`Call exposed setValue and clear methods`,async()=>{await z.click(e.querySelector(`[data-testid="btn-expose-set"]`)),await new Promise(e=>setTimeout(e,40)),await R(n).toHaveTextContent(`set:79001234567|true|RU`),await z.click(e.querySelector(`[data-testid="btn-expose-clear"]`)),await new Promise(e=>setTimeout(e,40))}),await R(n).toHaveTextContent(`cleared:`)}},q={name:`Тест: Селектор кода страны и автоопределение`,render:()=>({components:{D1InputPhone:P},setup(){return{detectedPhone:s(``)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputPhone
            v-model="detectedPhone"
            country-default="US"
            :input-phone-dial-code-attrs="{ labelType: 'code', menuCountryAttrs: { list: ['US', 'VN', 'RU'] } }"
            :mask-attrs="{ view: '_' }"
            label="Dial code selector"
          />
          <span data-testid="detected-value">{{ detectedPhone }}</span>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`[aria-haspopup="listbox"]`),r=e.querySelector(`input`),i=e.querySelector(`[data-testid="detected-value"]`);await R(n).toBeInTheDocument(),await R(n?.textContent).toContain(`+1`),await t(`Open country menu and select Vietnam (+84)`,async()=>{await z.click(n),await new Promise(e=>setTimeout(e,120));let e=Array.from(document.querySelectorAll(`[role="option"]`)).find(e=>e.textContent?.includes(`+84`));await R(e).toBeTruthy(),await z.click(e),await new Promise(e=>setTimeout(e,100))}),await R(n?.textContent).toContain(`+84`),await R(r?.value).toContain(`+84`),await t(`Enter complete +84 phone digits and verify v-model output`,async()=>{await z.click(r),await z.type(r,`912345678`),await new Promise(e=>setTimeout(e,60))}),await R(i).toHaveTextContent(`+84-91-2345-678`)}},J={name:`Тест: formatOutput, мульти-модель и countryList`,render:()=>({components:{D1InputPhone:P},setup(){return{phoneMask:s(`79001234567`),phoneE164:s(`+79001234567`),phoneDigits:s(`79001234567`),phoneCountry:s(`RU`),formatE164Value:s(`12025550147`),formatDigitsValue:s(`84912345678`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputPhone
            v-model="phoneMask"
            v-model:e164="phoneE164"
            v-model:digits="phoneDigits"
            v-model:country="phoneCountry"
            :country-list="['RU', 'VN', 'DE']"
            label="Multi-model phone"
          />
          <div class="wiki-storybook-flex wiki-storybook-gap">
            <button data-testid="btn-set-e164" class="wiki-storybook-button" @click="phoneE164 = '+84912345678'">Set VN e164</button>
            <button data-testid="btn-set-digits" class="wiki-storybook-button" @click="phoneDigits = '493012345678'">Set DE digits</button>
            <span data-testid="multi-model-summary">{{ phoneE164 }}|{{ phoneDigits }}|{{ phoneCountry }}</span>
          </div>
          <D1InputPhone
            v-model="formatE164Value"
            format-output="e164"
            label="E.164 format output"
          />
          <D1InputPhone
            v-model="formatDigitsValue"
            format-output="digits"
            label="Digits format output"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`[data-testid="multi-model-summary"]`),r=e.querySelectorAll(`input`);await R(r.length).toBe(3),await R(r[0].value).toBe(`+7-900-123-45-67`),await t(`Update e164 binding and verify synchronized input, digits, and country`,async()=>{await z.click(e.querySelector(`[data-testid="btn-set-e164"]`)),await new Promise(e=>setTimeout(e,60))}),await R(r[0].value).toBe(`+84-91-2345-678`),await R(n).toHaveTextContent(`+84912345678|84912345678|VN`),await t(`Update digits binding and verify synchronized input, e164, and country`,async()=>{await z.click(e.querySelector(`[data-testid="btn-set-digits"]`)),await new Promise(e=>setTimeout(e,60))}),await R(r[0].value).toBe(`+49-301-234-5678`),await R(n).toHaveTextContent(`+493012345678|493012345678|DE`)}},Y={name:`Тест: правила phoneMatch, textInvalidPhone и autocomplete`,render:()=>({components:{D1InputPhone:P},setup(){let e=s(null),t=s(null),n=s(`74951234567`),r=s(`12025550147`),i=s(`idle`);return{mapPhoneRef:e,callbackPhoneRef:t,mapPhoneValue:n,callbackPhoneValue:r,matchSummary:i,countryMatchMap:{RU:/^9/,VN:/^9/},customValidator:e=>e.phone?.endsWith(`0`)?!0:`Phone must end with 0`,checkBoth:()=>{i.value=String(e.value?.checkValidity?.())+`|`+String(e.value?.getValidationMessage?.())+`|`+String(t.value?.checkValidity?.())+`|`+String(t.value?.getValidationMessage?.())},setValidNumbers:()=>{n.value=`79001234567`,r.value=`12025550140`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputPhone
            ref="mapPhoneRef"
            v-model:value="mapPhoneValue"
            country-default="RU"
            autocomplete="tel-national"
            text-invalid-phone="Mobile prefix required"
            :phone-match="countryMatchMap"
            :force-show-message="true"
            label="Country map phoneMatch"
          />
          <D1InputPhone
            ref="callbackPhoneRef"
            v-model:value="callbackPhoneValue"
            country-default="US"
            :phone-match="customValidator"
            :force-show-message="true"
            label="Callback phoneMatch"
          />
          <div class="wiki-storybook-flex wiki-storybook-gap">
            <button data-testid="btn-check-match" class="wiki-storybook-button" @click="checkBoth">Check</button>
            <button data-testid="btn-fix-match" class="wiki-storybook-button" @click="setValidNumbers">Fix</button>
            <span data-testid="match-summary">{{ matchSummary }}</span>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelectorAll(`input`),r=e.querySelector(`[data-testid="match-summary"]`);await R(n[0]).toHaveAttribute(`autocomplete`,`tel-national`),await t(`Verify initial invalid phoneMatch states`,async()=>{await z.click(e.querySelector(`[data-testid="btn-check-match"]`)),await new Promise(e=>setTimeout(e,50))}),await R(r).toHaveTextContent(`false|Mobile prefix required|false|Phone must end with 0`),await t(`Apply valid numbers and verify phoneMatch passes`,async()=>{await z.click(e.querySelector(`[data-testid="btn-fix-match"]`)),await new Promise(e=>setTimeout(e,60)),await z.click(e.querySelector(`[data-testid="btn-check-match"]`)),await new Promise(e=>setTimeout(e,50))}),await R(r).toHaveTextContent(`true||true|`)}},X={name:`Тест: Валидация, pattern и пользовательское сообщение`,render:()=>({components:{D1InputPhone:P},setup(){let e=s(null),t=s(`none`);return{validationTargetRef:e,validationSummary:t,triggerCheck:()=>{t.value=String(e.value?.checkValidity?.())+`|`+String(e.value?.getValidationMessage?.())}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputPhone
            ref="validationTargetRef"
            country-default="RU"
            value="123"
            pattern="^7[0-9]{10}$"
            :validation-code="{ patternMismatch: 'Enter 11 digits starting with 7' }"
            :force-show-message="true"
            label="Pattern phone"
            helper-message="Helper text"
          />
          <D1InputPhone
            validation-message="Forced error text"
            :force-show-message="true"
            value="123"
            label="Forced message"
          />
          <div class="wiki-storybook-flex wiki-storybook-gap">
            <button data-testid="btn-check-validity" class="wiki-storybook-button" @click="triggerCheck">checkValidity</button>
            <span data-testid="validation-summary">{{ validationSummary }}</span>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{await R(e.textContent).toContain(`Enter 11 digits starting with 7`),await R(e.textContent).toContain(`Forced error text`),await t(`Verify validation expose result`,async()=>{await z.click(e.querySelector(`[data-testid="btn-check-validity"]`)),await new Promise(e=>setTimeout(e,40))}),await R(e.querySelector(`[data-testid="validation-summary"]`)).toHaveTextContent(`false|Enter 11 digits starting with 7`)}},Z={name:`Тест: Disabled, readonly, loading и cancel`,render:()=>({components:{D1InputPhone:P},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputPhone
            label="Disabled"
            :disabled="true"
            value="79001234567"
          />
          <D1InputPhone
            label="Readonly"
            :readonly="true"
            value="79001234567"
          />
          <D1InputPhone
            label="Loading and trailing"
            :loading="true"
            icon-trailing="call"
            value="12025550147"
          />
          <D1InputPhone
            label="Cancel none"
            cancel="none"
            align="center"
            :focus="true"
            :selected="true"
            value="12025550147"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`input`);await R(t.length).toBe(4),await R(t[0]).toBeDisabled(),await R(t[0].value).toBe(`+7-900-123-45-67`),await R(t[1]).toHaveAttribute(`readonly`),await R(t[1].value).toBe(`+7-900-123-45-67`)}},Q={name:`Тест: Слоты, атрибуты и события`,render:()=>({components:{D1InputPhone:P},setup(){let e=s(`idle`);return{eventTracker:e,trackedValue:s(`12025550147`),onInput:(t,n)=>{e.value=`input:`+String(n.value)},onChange:(t,n)=>{e.value=`change:`+String(n.value)},onFocus:()=>{e.value=`focus`},onBlur:()=>{e.value=`blur`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputPhone
            v-model:value="trackedValue"
            id="phone-slots-id"
            name="phone-slots-name"
            placeholder="Phone"
            :tabindex="0"
            :detail="{ source: 'story' }"
            :field-attrs="{ 'data-test-field': 'true' }"
            :input-attrs="{ 'data-test-input': 'true' }"
            label="Phone"
            helper-message="Hint"
            @input="onInput"
            @change="onChange"
            @focus="onFocus"
            @blur="onBlur"
          >
            <template #label>
              <span>[LABEL]</span>
            </template>
            <template #prefix>
              <span>Tel:</span>
            </template>
            <template #suffix>
              <span>EXT</span>
            </template>
            <template #trailing>
              <span>[OK]</span>
            </template>
          </D1InputPhone>
          <span data-testid="event-tracker">{{ eventTracker }}</span>
        </div>
      
    `}),play:async({canvasElement:e})=>{await R(e.textContent).toContain(`[LABEL]`),await R(e.textContent).toContain(`Tel:`),await R(e.textContent).toContain(`EXT`),await R(e.textContent).toContain(`[OK]`),await R(e.textContent).toContain(`Hint`),await R(e.querySelector(`[data-test-field="true"]`)).toBeInTheDocument(),await R(e.querySelector(`[data-test-input="true"]`)).toBeInTheDocument(),await R(e.querySelector(`input[name="phone-slots-name"]`)).toBeInTheDocument();let t=e.querySelector(`input`);await z.click(t),await R(e.querySelector(`[data-testid="event-tracker"]`)).toHaveTextContent(`focus`)}},di=[`InputPhone`,`InputPhoneVModel`,`InputPhoneCountryBlock`,`InputPhoneCountryReadonly`,`InputPhoneWarning`,`InputPhoneSkeleton`,`InputPhoneExpose`,`InputPhoneTestDialCodeAndDetection`,`InputPhoneTestOutputFormatsAndMultiModel`,`InputPhoneTestPhoneMatchAndAutocomplete`,`InputPhoneTestValidation`,`InputPhoneTestStatesAndCancel`,`InputPhoneTestSlotsAndEvents`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1InputPhone },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-group">
        <D1InputPhone
          class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding"
          v-bind="args"
        />
      </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-inputPhone')
    const inputElement = canvasElement.querySelector<HTMLInputElement>('input')
    await expect(component).toBeInTheDocument()
    await expect(inputElement).toBeInTheDocument()
    await expect(inputElement).toHaveAttribute('inputmode', 'tel')
  }
  // :story-main [!] System label / Системная метка
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1InputPhone },
    setup() {
      const phone = ref('12025550147')
      return { phone }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-gap">
            <button data-testid="btn-phone-us" class="wiki-storybook-button" @click="phone = '12025550147'">US (+1)</button>
            <button data-testid="btn-phone-ru" class="wiki-storybook-button" @click="phone = '79001234567'">RU (+7)</button>
            <span data-testid="phone-model-value">{{ phone }}</span>
          </div>

          <D1InputPhone
            v-model:value="phone"
            label="Phone number"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const inputElement = canvasElement.querySelector<HTMLInputElement>('input')
    const valueOutput = canvasElement.querySelector<HTMLElement>('[data-testid="phone-model-value"]')
    const russiaButton = canvasElement.querySelector<HTMLElement>('[data-testid="btn-phone-ru"]')
    const unitedStatesButton = canvasElement.querySelector<HTMLElement>('[data-testid="btn-phone-us"]')

    await expect(inputElement?.value).toBe('+1-202-555-0147')
    await step('Switch bound value to RU number', async () => {
      await userEvent.click(russiaButton!)
      await new Promise(resolve => setTimeout(resolve, 60))
    })
    await expect(valueOutput).toHaveTextContent('79001234567')
    await expect(inputElement?.value).toBe('+7-900-123-45-67')

    await step('Switch bound value back to US number', async () => {
      await userEvent.click(unitedStatesButton!)
      await new Promise(resolve => setTimeout(resolve, 60))
    })
    await expect(inputElement?.value).toBe('+1-202-555-0147')
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Блокировка страны',
  render: () => ({
    components: { D1InputPhone },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1InputPhone
            country-default="DE"
            :country-block="true"
            label="Locked to Germany (DE)"
          />
          <D1InputPhone
            country-default="US"
            :country-block="false"
            label="Country selection enabled (US)"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const popupTriggers = canvasElement.querySelectorAll('[aria-haspopup="listbox"]')
    await expect(popupTriggers.length).toBe(1)
    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('input')
    await expect(inputs.length).toBe(2)
    await expect(inputs[0].value).toContain('+49')
    await expect(inputs[1].value).toContain('+1')
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Блокировка селектора страны (countryReadonly)',
  render: () => ({
    components: { D1InputPhone },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1InputPhone
            country-default="RU"
            :country-readonly="true"
            value="79001234567"
            label="Country selector locked (RU)"
          />
          <D1InputPhone
            country-default="RU"
            :country-list="['RU']"
            value="79001234567"
            label="Single-country list auto-lock (RU)"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('input')
    await expect(inputs.length).toBe(2)
    await expect(inputs[0]).not.toHaveAttribute('readonly')
    await expect(inputs[0].value).toBe('+7-900-123-45-67')
    await expect(inputs[1].value).toBe('+7-900-123-45-67')
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Состояние предупреждения (warning)',
  render: () => ({
    components: { D1InputPhone },
    template: \`
        
        <D1InputPhone
          country-default="XK"
          value="38344123456"
          :warning="true"
          warning-message="Phone number from legacy profile needs confirmation"
          label="Contact phone (XK)"
        />
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-inputPhone')
    await expect(component).toBeInTheDocument()
    await expect(canvasElement.textContent).toContain('Phone number from legacy profile needs confirmation')
    const inputElement = canvasElement.querySelector<HTMLInputElement>('input')
    await expect(inputElement?.value).toBe('+383-44-123-456')
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Состояние скелетона',
  render: () => ({
    components: { D1InputPhone },
    template: \`
        
        <D1InputPhone
          :is-skeleton="true"
          label="Phone number"
        />
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-inputPhone')
    await expect(component).toBeInTheDocument()
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Программный API (expose)',
  render: () => ({
    components: { D1InputPhone },
    setup() {
      const phoneRef = ref<InputPhoneExposeType | null>(null)
      const phoneValue = ref<string>('12025550147')
      const exposeStatus = ref<string>('ready')

      const runReadState = () => {
        const detail = phoneRef.value?.getDetail?.()
        exposeStatus.value = String(phoneRef.value?.getValue?.())
          + '|' + String(phoneRef.value?.checkValidity?.())
          + '|' + String(detail?.e164 ?? '')
          + '|' + String(phoneRef.value?.isChanged?.())
      }

      const runSetValue = () => {
        phoneRef.value?.setValue?.('79001234567')
        const detail = phoneRef.value?.getDetail?.()
        exposeStatus.value = 'set:' + String(phoneRef.value?.getValue?.())
          + '|' + String(phoneRef.value?.checkValidity?.())
          + '|' + String(detail?.item?.value ?? '')
      }

      const runClear = () => {
        phoneRef.value?.clear?.()
        exposeStatus.value = 'cleared:' + String(phoneRef.value?.getValue?.())
      }

      return {
        phoneRef,
        phoneValue,
        exposeStatus,
        runReadState,
        runSetValue,
        runClear
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1InputPhone
            ref="phoneRef"
            v-model:value="phoneValue"
            required
            label="Expose demo"
          />
          <div class="wiki-storybook-flex wiki-storybook-gap">
            <button data-testid="btn-expose-read" class="wiki-storybook-button" @click="runReadState">getValue</button>
            <button data-testid="btn-expose-set" class="wiki-storybook-button" @click="runSetValue">setValue</button>
            <button data-testid="btn-expose-clear" class="wiki-storybook-button" @click="runClear">clear</button>
            <span data-testid="expose-status">{{ exposeStatus }}</span>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const statusOutput = canvasElement.querySelector<HTMLElement>('[data-testid="expose-status"]')

    await step('Call exposed getValue, checkValidity, getDetail, and isChanged', async () => {
      await userEvent.click(canvasElement.querySelector('[data-testid="btn-expose-read"]')!)
      await new Promise(resolve => setTimeout(resolve, 40))
    })
    await expect(statusOutput).toHaveTextContent('12025550147|true|+12025550147|true')

    await step('Call exposed setValue and clear methods', async () => {
      await userEvent.click(canvasElement.querySelector('[data-testid="btn-expose-set"]')!)
      await new Promise(resolve => setTimeout(resolve, 40))
      await expect(statusOutput).toHaveTextContent('set:79001234567|true|RU')

      await userEvent.click(canvasElement.querySelector('[data-testid="btn-expose-clear"]')!)
      await new Promise(resolve => setTimeout(resolve, 40))
    })
    await expect(statusOutput).toHaveTextContent('cleared:')
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Селектор кода страны и автоопределение',
  render: () => ({
    components: { D1InputPhone },
    setup() {
      const detectedPhone = ref('')
      return { detectedPhone }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1InputPhone
            v-model="detectedPhone"
            country-default="US"
            :input-phone-dial-code-attrs="{ labelType: 'code', menuCountryAttrs: { list: ['US', 'VN', 'RU'] } }"
            :mask-attrs="{ view: '_' }"
            label="Dial code selector"
          />
          <span data-testid="detected-value">{{ detectedPhone }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const dialButton = canvasElement.querySelector<HTMLElement>('[aria-haspopup="listbox"]')
    const inputElement = canvasElement.querySelector<HTMLInputElement>('input')
    const valueDisplay = canvasElement.querySelector<HTMLElement>('[data-testid="detected-value"]')
    await expect(dialButton).toBeInTheDocument()
    await expect(dialButton?.textContent).toContain('+1')

    await step('Open country menu and select Vietnam (+84)', async () => {
      await userEvent.click(dialButton!)
      await new Promise(resolve => setTimeout(resolve, 120))
      const optionList = Array.from(document.querySelectorAll<HTMLElement>('[role="option"]'))
      const vietnamOption = optionList.find(optionItem => optionItem.textContent?.includes('+84'))
      await expect(vietnamOption).toBeTruthy()
      await userEvent.click(vietnamOption!)
      await new Promise(resolve => setTimeout(resolve, 100))
    })
    await expect(dialButton?.textContent).toContain('+84')
    await expect(inputElement?.value).toContain('+84')

    await step('Enter complete +84 phone digits and verify v-model output', async () => {
      await userEvent.click(inputElement!)
      await userEvent.type(inputElement!, '912345678')
      await new Promise(resolve => setTimeout(resolve, 60))
    })
    await expect(valueDisplay).toHaveTextContent('+84-91-2345-678')
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Тест: formatOutput, мульти-модель и countryList',
  render: () => ({
    components: { D1InputPhone },
    setup() {
      const phoneMask = ref<string>('79001234567')
      const phoneE164 = ref<string | undefined>('+79001234567')
      const phoneDigits = ref<string | undefined>('79001234567')
      const phoneCountry = ref<string>('RU')
      const formatE164Value = ref<string>('12025550147')
      const formatDigitsValue = ref<string>('84912345678')

      return {
        phoneMask,
        phoneE164,
        phoneDigits,
        phoneCountry,
        formatE164Value,
        formatDigitsValue
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1InputPhone
            v-model="phoneMask"
            v-model:e164="phoneE164"
            v-model:digits="phoneDigits"
            v-model:country="phoneCountry"
            :country-list="['RU', 'VN', 'DE']"
            label="Multi-model phone"
          />
          <div class="wiki-storybook-flex wiki-storybook-gap">
            <button data-testid="btn-set-e164" class="wiki-storybook-button" @click="phoneE164 = '+84912345678'">Set VN e164</button>
            <button data-testid="btn-set-digits" class="wiki-storybook-button" @click="phoneDigits = '493012345678'">Set DE digits</button>
            <span data-testid="multi-model-summary">{{ phoneE164 }}|{{ phoneDigits }}|{{ phoneCountry }}</span>
          </div>
          <D1InputPhone
            v-model="formatE164Value"
            format-output="e164"
            label="E.164 format output"
          />
          <D1InputPhone
            v-model="formatDigitsValue"
            format-output="digits"
            label="Digits format output"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const summaryOutput = canvasElement.querySelector<HTMLElement>('[data-testid="multi-model-summary"]')
    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('input')
    await expect(inputs.length).toBe(3)
    await expect(inputs[0].value).toBe('+7-900-123-45-67')

    await step('Update e164 binding and verify synchronized input, digits, and country', async () => {
      await userEvent.click(canvasElement.querySelector('[data-testid="btn-set-e164"]')!)
      await new Promise(resolve => setTimeout(resolve, 60))
    })
    await expect(inputs[0].value).toBe('+84-91-2345-678')
    await expect(summaryOutput).toHaveTextContent('+84912345678|84912345678|VN')

    await step('Update digits binding and verify synchronized input, e164, and country', async () => {
      await userEvent.click(canvasElement.querySelector('[data-testid="btn-set-digits"]')!)
      await new Promise(resolve => setTimeout(resolve, 60))
    })
    await expect(inputs[0].value).toBe('+49-301-234-5678')
    await expect(summaryOutput).toHaveTextContent('+493012345678|493012345678|DE')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: правила phoneMatch, textInvalidPhone и autocomplete',
  render: () => ({
    components: { D1InputPhone },
    setup() {
      const mapPhoneRef = ref<InputPhoneExposeType | null>(null)
      const callbackPhoneRef = ref<InputPhoneExposeType | null>(null)
      const mapPhoneValue = ref<string>('74951234567')
      const callbackPhoneValue = ref<string>('12025550147')
      const matchSummary = ref<string>('idle')

      const countryMatchMap = {
        RU: /^9/,
        VN: /^9/
      }

      const customValidator = (context: InputPhoneValidationContext): boolean | string => {
        return context.phone?.endsWith('0') ? true : 'Phone must end with 0'
      }

      const checkBoth = () => {
        matchSummary.value = String(mapPhoneRef.value?.checkValidity?.())
          + '|' + String(mapPhoneRef.value?.getValidationMessage?.())
          + '|' + String(callbackPhoneRef.value?.checkValidity?.())
          + '|' + String(callbackPhoneRef.value?.getValidationMessage?.())
      }

      const setValidNumbers = () => {
        mapPhoneValue.value = '79001234567'
        callbackPhoneValue.value = '12025550140'
      }

      return {
        mapPhoneRef,
        callbackPhoneRef,
        mapPhoneValue,
        callbackPhoneValue,
        matchSummary,
        countryMatchMap,
        customValidator,
        checkBoth,
        setValidNumbers
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1InputPhone
            ref="mapPhoneRef"
            v-model:value="mapPhoneValue"
            country-default="RU"
            autocomplete="tel-national"
            text-invalid-phone="Mobile prefix required"
            :phone-match="countryMatchMap"
            :force-show-message="true"
            label="Country map phoneMatch"
          />
          <D1InputPhone
            ref="callbackPhoneRef"
            v-model:value="callbackPhoneValue"
            country-default="US"
            :phone-match="customValidator"
            :force-show-message="true"
            label="Callback phoneMatch"
          />
          <div class="wiki-storybook-flex wiki-storybook-gap">
            <button data-testid="btn-check-match" class="wiki-storybook-button" @click="checkBoth">Check</button>
            <button data-testid="btn-fix-match" class="wiki-storybook-button" @click="setValidNumbers">Fix</button>
            <span data-testid="match-summary">{{ matchSummary }}</span>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('input')
    const summaryOutput = canvasElement.querySelector<HTMLElement>('[data-testid="match-summary"]')
    await expect(inputs[0]).toHaveAttribute('autocomplete', 'tel-national')

    await step('Verify initial invalid phoneMatch states', async () => {
      await userEvent.click(canvasElement.querySelector('[data-testid="btn-check-match"]')!)
      await new Promise(resolve => setTimeout(resolve, 50))
    })
    await expect(summaryOutput).toHaveTextContent('false|Mobile prefix required|false|Phone must end with 0')

    await step('Apply valid numbers and verify phoneMatch passes', async () => {
      await userEvent.click(canvasElement.querySelector('[data-testid="btn-fix-match"]')!)
      await new Promise(resolve => setTimeout(resolve, 60))
      await userEvent.click(canvasElement.querySelector('[data-testid="btn-check-match"]')!)
      await new Promise(resolve => setTimeout(resolve, 50))
    })
    await expect(summaryOutput).toHaveTextContent('true||true|')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Валидация, pattern и пользовательское сообщение',
  render: () => ({
    components: { D1InputPhone },
    setup() {
      const validationTargetRef = ref<InputPhoneExposeType | null>(null)
      const validationSummary = ref('none')
      const triggerCheck = () => {
        validationSummary.value = String(validationTargetRef.value?.checkValidity?.()) + '|' + String(validationTargetRef.value?.getValidationMessage?.())
      }
      return {
        validationTargetRef,
        validationSummary,
        triggerCheck
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1InputPhone
            ref="validationTargetRef"
            country-default="RU"
            value="123"
            pattern="^7[0-9]{10}$"
            :validation-code="{ patternMismatch: 'Enter 11 digits starting with 7' }"
            :force-show-message="true"
            label="Pattern phone"
            helper-message="Helper text"
          />
          <D1InputPhone
            validation-message="Forced error text"
            :force-show-message="true"
            value="123"
            label="Forced message"
          />
          <div class="wiki-storybook-flex wiki-storybook-gap">
            <button data-testid="btn-check-validity" class="wiki-storybook-button" @click="triggerCheck">checkValidity</button>
            <span data-testid="validation-summary">{{ validationSummary }}</span>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    await expect(canvasElement.textContent).toContain('Enter 11 digits starting with 7')
    await expect(canvasElement.textContent).toContain('Forced error text')
    await step('Verify validation expose result', async () => {
      await userEvent.click(canvasElement.querySelector('[data-testid="btn-check-validity"]')!)
      await new Promise(resolve => setTimeout(resolve, 40))
    })
    await expect(canvasElement.querySelector('[data-testid="validation-summary"]')).toHaveTextContent('false|Enter 11 digits starting with 7')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Disabled, readonly, loading и cancel',
  render: () => ({
    components: { D1InputPhone },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1InputPhone
            label="Disabled"
            :disabled="true"
            value="79001234567"
          />
          <D1InputPhone
            label="Readonly"
            :readonly="true"
            value="79001234567"
          />
          <D1InputPhone
            label="Loading and trailing"
            :loading="true"
            icon-trailing="call"
            value="12025550147"
          />
          <D1InputPhone
            label="Cancel none"
            cancel="none"
            align="center"
            :focus="true"
            :selected="true"
            value="12025550147"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('input')
    await expect(inputs.length).toBe(4)
    await expect(inputs[0]).toBeDisabled()
    await expect(inputs[0].value).toBe('+7-900-123-45-67')
    await expect(inputs[1]).toHaveAttribute('readonly')
    await expect(inputs[1].value).toBe('+7-900-123-45-67')
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Слоты, атрибуты и события',
  render: () => ({
    components: { D1InputPhone },
    setup() {
      const eventTracker = ref<string>('idle')
      const trackedValue = ref<string>('12025550147')
      const onInput = (_event: Event, validation: FieldValidationItem<string>) => {
        eventTracker.value = 'input:' + String(validation.value)
      }
      const onChange = (_event: Event, validation: FieldValidationItem<string>) => {
        eventTracker.value = 'change:' + String(validation.value)
      }
      const onFocus = () => {
        eventTracker.value = 'focus'
      }
      const onBlur = () => {
        eventTracker.value = 'blur'
      }
      return {
        eventTracker,
        trackedValue,
        onInput,
        onChange,
        onFocus,
        onBlur
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1InputPhone
            v-model:value="trackedValue"
            id="phone-slots-id"
            name="phone-slots-name"
            placeholder="Phone"
            :tabindex="0"
            :detail="{ source: 'story' }"
            :field-attrs="{ 'data-test-field': 'true' }"
            :input-attrs="{ 'data-test-input': 'true' }"
            label="Phone"
            helper-message="Hint"
            @input="onInput"
            @change="onChange"
            @focus="onFocus"
            @blur="onBlur"
          >
            <template #label>
              <span>[LABEL]</span>
            </template>
            <template #prefix>
              <span>Tel:</span>
            </template>
            <template #suffix>
              <span>EXT</span>
            </template>
            <template #trailing>
              <span>[OK]</span>
            </template>
          </D1InputPhone>
          <span data-testid="event-tracker">{{ eventTracker }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.textContent).toContain('[LABEL]')
    await expect(canvasElement.textContent).toContain('Tel:')
    await expect(canvasElement.textContent).toContain('EXT')
    await expect(canvasElement.textContent).toContain('[OK]')
    await expect(canvasElement.textContent).toContain('Hint')
    await expect(canvasElement.querySelector('[data-test-field="true"]')).toBeInTheDocument()
    await expect(canvasElement.querySelector('[data-test-input="true"]')).toBeInTheDocument()
    await expect(canvasElement.querySelector('input[name="phone-slots-name"]')).toBeInTheDocument()
    const inputElement = canvasElement.querySelector<HTMLInputElement>('input')
    await userEvent.click(inputElement!)
    await expect(canvasElement.querySelector('[data-testid="event-tracker"]')).toHaveTextContent('focus')
  }
}`,...Q.parameters?.docs?.source}}}})))()}export{K as a,W as c,L as d,U as i,$ as l,B as n,G as o,H as r,V as s,li as t,I as u};