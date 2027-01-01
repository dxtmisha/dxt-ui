import{n as W,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as n,O as r,On as i,P,Pr as _,Rr as s,Sr as ee,Tn as te,Tr as ne,V,Vn as l,W as re,Yn as u,Yt as ie,_r as ae,at as d,b,dr as oe,fr as p,i as se,ir as m,or as ce,rr as le,v as ue,vi as de,w,yi as et}from"./iframe-iCmjGDZ9.js";import{t as tt}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{n as g,t as nt}from"./AriaStaticInclude-BETaxNx0-CArOb73m.js";import{n as rt,t as it}from"./EventClickInclude-CZDKsV-9-DaRn3ij0.js";import{n as at,t as ot}from"./ModelValueInclude-1tvOZe2t-Xx6245vv.js";import{a as st,d as ct,f as lt,l as ut,n as dt,o,s as en,t as tn}from"./wiki-DYkaeY2K.js";import{n as nn,t as rn}from"./FocusDirectionInclude-aDR7Y7Oz-LY1_mvo7.js";import{n as an,o as on,t as sn}from"./D1CollageItem-zh3kcQFg.js";var v,y,f,x,S,C,h,T,E;function D(){return(D=W((()=>{b(),l(),nt(),rt(),nn(),ot(),on(),v=class{element;previousWidth=0;constructor(e){this.element=e}is(){return!!this.element.value}isResize(){let e=this.element.value?.offsetWidth??0;return e!==this.previousWidth&&(this.previousWidth=e,!0)}getElement(){return this.element}getItems(e){let t=this.element.value;return t?Array.from(t.querySelectorAll(`[data-collage-item]${e??``}`)).filter(e=>{let n=e.closest(`[data-collage]`);return n===null||n===t}):[]}},y=class{naming;elementItem;static is(e){return e?.variant===`masonryHorizontal`||e?.variant===`masonryVertical`}propertyGrow;constructor(e,t){this.naming=e,this.elementItem=t,this.propertyGrow=e.getStyle(`item-grow`)}setGrow(e,t){e.style.setProperty(this.propertyGrow,String(t))}resetGrow(){this.elementItem().getItems().forEach(e=>this.resetGrowItem(e))}resetGrowItem(e){e.style.removeProperty(this.propertyGrow)}},f=class extends w{elementItem;grow;static is(e){return e?.variant===`masonryHorizontal`}constructor(e,t){super(),this.elementItem=e,this.grow=t}cancel(){this.stopAnimationFrame()}onUnmounted=()=>{this.cancel()};resize(){this.startAnimationFrame(()=>{if(!this.elementItem().is())return;let e=this.getLines(),t=e.length-1;if(t<=0)return;let{columnsTotals:n,maxColumns:r}=this.getColumnsTotals(e),i=this.grow();e.forEach((e,P)=>{if(P<t){let t=r-n[P];if(t<=0)return;let _=Math.ceil(t/e.length);e.forEach(e=>{let n=0;t>=_?(n=_,t-=_):t>0&&(n=t,t=0),n>0&&i.setGrow(e,n)})}})})}getColumnsTotals(e){let t=[],n=0;return e.forEach(e=>{let r=0;e.forEach(e=>{let t=parseInt(e.dataset.width||`1`,10);r+=Number.isNaN(t)||t<=0?1:t}),n<r&&(n=r),t.push(r)}),{columnsTotals:t,maxColumns:n}}getItemCenter(e){return Math.ceil(e.offsetTop+e.offsetHeight/2)}getLines(){let e=[];return this.elementItem().getItems().forEach(t=>{let n=this.getItemCenter(t),r=e.find(e=>Math.abs(e.center-n)<=16);r?r.items.push(t):e.push({center:n,items:[t]})}),e.sort((e,t)=>e.center-t.center).map(e=>e.items)}},x=class extends w{elementItem;grow;static is(e){return e?.variant===`masonryVertical`}constructor(e,t){super(),this.elementItem=e,this.grow=t}cancel(){this.stopAnimationFrame()}onUnmounted=()=>{this.cancel()};resize(){this.startAnimationFrame(()=>{let e=this.elementItem();if(!e.is())return;let t=[];if(e.getItems().forEach(e=>{let n=parseInt(e.dataset.height||`1`,10),r=!Number.isNaN(n)&&n>0?n:1,i=getComputedStyle(e),P=parseFloat(i.minHeight||`0`),_=P/r;Number.isFinite(_)&&_>0&&e.scrollHeight>P+4&&t.push({element:e,growValue:Math.round(e.scrollHeight/_)})}),t.length>0){let e=this.grow();t.forEach(({element:t,growValue:n})=>{e.setGrow(t,n)})}})}},S=class e extends ue{props;elementItem;grow;masonryHorizontal;masonryVertical;woven;static is(e){return e?.variant===`woven`||e?.variant===`masonryHorizontal`||e?.variant===`masonryVertical`}constructor(e,t,n,r,i,P){super(),this.props=e,this.elementItem=t,this.grow=n,this.masonryHorizontal=r,this.masonryVertical=i,this.woven=P}update=()=>{let e=this.elementItem();if(e.is()&&this.isResize()){let t=e.getElement().value;t&&(this.hasEventItem(`resize`)&&this.getEventItem(`resize`)?.getElement()!==t&&this.removeEventItem(`resize`),this.registerEventItem(`resize`,()=>new i(t,[`resize`],this.updateByTime),!0)),this.resize()}else this.stopEvents()};updateByTime=()=>{te()&&this.elementItem().isResize()&&this.startTimeout(this.resize,320)};onMounted=()=>{this.stopWatch(),this.registerWatch(ne([()=>this.props.variant,()=>this.props.columns,()=>this.props.cellSize,()=>this.props.images],this.update)),this.update()};onUnmounted=()=>{this.stopAll(),this.stopEvents()};isResize(){return e.is(this.props)}resize=()=>{switch(this.stopTimeout(),this.woven()?.reset(),this.masonryHorizontal()?.cancel(),this.masonryVertical()?.cancel(),this.grow()?.resetGrow(),this.props.variant){case`woven`:this.woven()?.resize();break;case`masonryHorizontal`:this.masonryHorizontal()?.resize();break;case`masonryVertical`:this.masonryVertical()?.resize()}};stopEvents(){this.removeEventItem(`resize`),this.stopTimeout(),this.woven()?.reset(),this.masonryHorizontal()?.cancel(),this.masonryVertical()?.cancel(),this.grow()?.resetGrow()}},C=class extends w{naming;elementItem;static is(e){return e?.variant===`woven`}classCompact;constructor(e,t){super(),this.naming=e,this.elementItem=t,this.classCompact=`${e.getName()}Item--compact`}reset(){this.cancel(),this.elementItem().getItems(`.${this.classCompact}`).forEach(e=>this.resetItem(e))}cancel(){this.stopAnimationFrame()}onUnmounted=()=>{this.cancel()};resize(){this.startAnimationFrame(()=>{let e=this.elementItem();if(!e.is())return;let t=e.getElement().value;if(t&&getComputedStyle(t).display===`none`)return;let n=e.getItems(),r=this.getColumns(n);r<=0||n.forEach((e,t)=>{let n=(Math.floor(t/r)+t%r)%2==1;this.setCompact(e,n)})})}isRtl(e){let t=this.elementItem().getElement().value??e,n=getComputedStyle(t).direction;return n?n===`rtl`:t.closest(`[dir]`)?.getAttribute(`dir`)?.toLowerCase()===`rtl`}getColumns(e){let t=e.length;if(t===0)return 0;let n=this.isRtl(e[0]),r=e[0].offsetLeft;for(let i=1;i<t;i++){let t=e[i].offsetLeft;if(n?t>=r:t<=r)return i;r=t}return t}setCompact(e,t){e.classList.toggle(this.classCompact,t)}resetItem(e){e.classList.remove(this.classCompact)}},h=class extends se{itemIdPrefix=m()?ee():ie();constructorItems={data:{item:P,canCreate:()=>n(this.props.images),parameters:()=>[s(this.props,`images`),void 0,void 0,void 0,void 0,u(()=>this.i(`model`).value.value),s(this.props,`keyValue`),s(this.props,`keyLabel`)]},elementItem:{item:v,parameters:()=>[this.element]},event:{item:it,parameters:()=>[void 0,void 0,this.emits]},focusDirection:{item:rn,canCreate:()=>!!this.props.control,parameters:()=>[this.element,`[data-collage-item]`,`.${this.naming.getDesign()}-collageItem--selected`,`${this.naming.getDesign()}-collageItem--focus`,()=>this.props.control]},grow:{item:y,canCreate:()=>y.is(this.props),parameters:()=>[this.naming,()=>this.i(`elementItem`)]},masonryHorizontal:{item:f,canCreate:()=>f.is(this.props),parameters:()=>[()=>this.i(`elementItem`),()=>this.i(`grow`)]},masonryVertical:{item:x,canCreate:()=>x.is(this.props),parameters:()=>[()=>this.i(`elementItem`),()=>this.i(`grow`)]},model:{item:at,parameters:()=>[`selected`,this.emits,void 0,u(()=>this.props.modelSelected??this.props.selected),()=>!this.props.control,!0]},variant:{item:S,canCreate:()=>S.is(this.props),conditions:()=>S.is(this.props),parameters:()=>[this.props,()=>this.i(`elementItem`),()=>this.callInstance(`grow`,e=>e),()=>this.callInstance(`masonryHorizontal`,e=>e),()=>this.callInstance(`masonryVertical`,e=>e),()=>this.callInstance(`woven`,e=>e)]},woven:{item:C,canCreate:()=>C.is(this.props),parameters:()=>[this.naming,()=>this.i(`elementItem`)]}};constructor(e,t,n,r,i,P,_,s=!0){super(e,t,n,r,i,P,_,s),m()&&ae(`collage-update`,this.update)}get binds(){return this.props.control?{...g.role(`listbox`),...g.multiselectable(!0),...this.callInstance(`focusDirection`,e=>e.binds,{})}:this.callInstance(`focusDirection`,e=>e.binds,{})}get styles(){let e={},t=this.getCellSize();return t!==void 0&&(e[`--${this.naming.getName()}-cell-size`]=t),e}getBindsItem(e,t){if(!this.props.control)return this.callInstance(`focusDirection`,e=>e.bindsItem(),{});let n={...g.role(`option`),...g.selected(!!e?.selected),...this.callInstance(`focusDirection`,e=>e.bindsItem(),{})};return e&&t!==void 0&&(n.id=this.getItemId(e,t)),n}getItemId(e,t){let n=String(e.value??e.index??t).trim().replace(/\s+/g,`-`);return`${this.itemIdPrefix}-${t}-${n||`item`}`}getList(){return this.callInstance(`data`,e=>e.fullData.value,[])}update=()=>{this.callInstance(`variant`,e=>e.update())};onClick=(e,t)=>{this.i(`model`).onClick(e,t),this.i(`event`).onClick(e,t)};getCellSize(){let e=this.props.cellSize;return e===void 0?void 0:re(e)?Number(e)<0?void 0:`${String(e).trim()}px`:typeof e==`number`?void 0:String(e).trim()||void 0}},T=class extends r{item;constructor(e,t,n,r=h){super(e,t,n),this.item=this.createLogic(r)}renderBody=()=>ce(`div`,{class:this.classes?.value.body},this.renderList());renderItem=(e,t,n=String(e.value??e.index??t))=>this.components?.renderOne(`collageItem`,p(d({class:this.classes?.value.item,onClick:this.item.onClick,onClickTo:this.item.i(`event`).onClickTo,...this.item.getBindsItem(e,t)}),d(this.props.collageItemAttrs??{}),d(e)),void 0,n);renderList=()=>{let e=[],t=this.item.getList(),n=t.length,r=new Set;for(let i=0;i<n;i++){let n=t[i],P=String(n.value??n.index??i),_=r.has(P)?`${P}-${i}`:P;r.add(_);let s=this.renderItem(n,i,_);s&&e.push(s)}return this.initSlot(`default`,e),e};initExpose(){return{getValue:()=>this.item.i(`event`).expose.getValue?.(),getDetail:()=>this.item.i(`event`).expose.getDetail?.(),update:this.item.update}}initClasses(){return{main:{},body:this.naming.getSubClass(`body`),item:this.naming.getSubClass(`item`)}}initStyles(){return this.item.styles}initRender(){return ce(`div`,p(this.getAttrs(),this.item.binds,{ref:this.element,"data-collage":`true`,class:this.classes?.value.main,style:this.styles?.value}),this.renderBody())}},E={modelSelected:void 0,selected:void 0,columns:`4`,variant:`standard`}})))()}var O;function k(){return(k=W((()=>{an(),O=sn})))()}var A,j;function M(){return(M=W((()=>{D(),A={columns:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`],variant:[`standard`,`quilted`,`woven`,`masonryHorizontal`,`masonryVertical`]},j={...E,columns:`4`,variant:`standard`}})))()}var N;function a(){return(a=W((()=>{l(),D(),b(),k(),M(),N=le({name:`D1Collage`,inheritAttrs:!1,__name:`D1Collage`,props:oe({collageItemAttrs:{},modelSelected:{type:[Number,String,Boolean,Array]},"onUpdate:selected":{type:[Function,Array]},"onUpdate:modelSelected":{type:[Function,Array]},images:{},selected:{type:[Number,String,Boolean,Array]},keyValue:{},keyLabel:{},cellSize:{},control:{type:Boolean},columns:{},variant:{}},j),emits:[`click`,`clickLite`,`clickTo`,`update:selected`,`update:modelSelected`],setup(e,{expose:t,emit:n}){let r=e,i=u(()=>({main:{"d1-collage":!0,[`d1-collage--columns--${r.columns}`]:V(A.columns,r.columns),[`d1-collage--variant--${r.variant}`]:V(A.variant,r.variant)}})),P=u(()=>({})),_=new T(`d1.collage`,r,{emits:n,classes:i,styles:P,components:{collageItem:O}}),s=_.render();return t(_.expose()),s}})})))()}var F;function I(){return(I=W((()=>{a(),F=N})))()}var L,R,z,B;function c(){return(c=W((()=>{tn(),M(),L=[{name:`cellSize`,type:`string | number`},{name:`collageItemAttrs`,type:`ConstrBind<CollageItemProps>`},{name:`columns`,type:`string`,option:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`]},{name:`control`,type:`boolean`},{name:`images`,type:`ListRecord<CollageItemProps>`},{name:`keyLabel`,type:`string`},{name:`keyValue`,type:`string`},{name:`modelSelected`,type:`ListSelectedList`},{name:`onUpdate:modelSelected`,type:`ModelUpdateHandler<ListSelectedList>`},{name:`onUpdate:selected`,type:`ModelUpdateHandler<ListSelectedList>`},{name:`selected`,type:`ListSelectedList`},{name:`variant`,type:`string`,option:[`standard`,`quilted`,`woven`,`masonryHorizontal`,`masonryVertical`]}],R=[{name:`default`,description:`Default slot for custom content / Слот по умолчанию для пользовательского содержимого`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],z=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`ListSelectedList`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`ListSelectedList`}]}],B={component:`Collage`,props:L,slots:R,events:z,defaults:j,wikiDesign:dt}})))()}var H;function U(){return(U=W((()=>{lt(),o(),c(),H=new ct(B.component,B.props,B.defaults,B.wikiDesign,en,tt)})))()}var t=e({Collage:()=>Y,CollageTestKeysSlotAndEvents:()=>Q,CollageVModel:()=>Z,CollageVariants:()=>X,__namedExportsOrder:()=>cn,default:()=>J}),G,K,q,J,Y,X,Z,Q,cn;function $(){return($=W((()=>{de(),I(),U(),l(),o(),et(),{expect:G,within:K,userEvent:q}=__STORYBOOK_MODULE_TEST__,J={title:`Ui/Collage`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},Y={render:e=>({components:{D1Collage:F},setup:()=>({args:e}),template:`
      <D1Collage v-bind="args" />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-collage`);await G(t).toBeInTheDocument()}},X={name:`Варианты макета`,render:()=>({components:{D1Collage:F},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--borderNone">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">variant: standard</div>
            <D1Collage
              variant="standard"
              columns="4"
              :images="[
                { image: 'https://picsum.photos/800/600?random=1', label: 'Item 1' },
                { image: 'https://picsum.photos/800/600?random=2', label: 'Item 2' },
                { image: 'https://picsum.photos/800/600?random=3', label: 'Item 3' },
                { image: 'https://picsum.photos/800/600?random=4', label: 'Item 4' }
              ]"
            />
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--borderNone">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">variant: quilted</div>
            <D1Collage
              variant="quilted"
              columns="4"
              :images="[
                { image: 'https://picsum.photos/800/600?random=1', span: 'large', label: 'Large (2x2)' },
                { image: 'https://picsum.photos/800/600?random=2', span: 'standard', label: 'Standard 1' },
                { image: 'https://picsum.photos/800/600?random=3', span: 'tall', label: 'Tall (1x2)' },
                { image: 'https://picsum.photos/800/600?random=4', span: 'wide', label: 'Wide (2x1)' }
              ]"
            />
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--borderNone">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">variant: woven</div>
            <D1Collage
              variant="woven"
              columns="3"
              :images="[
                { image: 'https://picsum.photos/800/600?random=1', label: 'Item 1' },
                { image: 'https://picsum.photos/800/600?random=2', label: 'Item 2' },
                { image: 'https://picsum.photos/800/600?random=3', label: 'Item 3' },
                { image: 'https://picsum.photos/800/600?random=4', label: 'Item 4' },
                { image: 'https://picsum.photos/800/600?random=5', label: 'Item 5' },
                { image: 'https://picsum.photos/800/600?random=6', label: 'Item 6' }
              ]"
            />
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--borderNone">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">variant: masonryHorizontal</div>
            <D1Collage
              variant="masonryHorizontal"
              cell-size="140px"
              :images="[
                { image: 'https://picsum.photos/800/600?random=1', label: 'Image 1' },
                { image: 'https://picsum.photos/800/600?random=2', label: 'Image 2' },
                { image: 'https://picsum.photos/800/600?random=3', label: 'Image 3' }
              ]"
            />
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--borderNone">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">variant: masonryVertical</div>
            <D1Collage
              variant="masonryVertical"
              columns="3"
              :images="[
                { image: 'https://picsum.photos/800/600?random=1', label: 'Pin 1' },
                { image: 'https://picsum.photos/800/600?random=2', label: 'Pin 2' },
                { image: 'https://picsum.photos/800/600?random=3', label: 'Pin 3' },
                { image: 'https://picsum.photos/800/600?random=4', label: 'Pin 4' }
              ]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-collage`);await G(t.length).toBe(5),await G(t[0]).toHaveClass(`d1-collage--variant--standard`),await G(t[1]).toHaveClass(`d1-collage--variant--quilted`),await G(t[2]).toHaveClass(`d1-collage--variant--woven`),await G(t[3]).toHaveClass(`d1-collage--variant--masonryHorizontal`),await G(t[4]).toHaveClass(`d1-collage--variant--masonryVertical`)}},Z={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1Collage:F},setup(){return{selected:_([`select-1`,`select-3`]),images:[{image:`https://picsum.photos/800/600?random=1`,label:`Item 1`,value:`select-1`},{image:`https://picsum.photos/800/600?random=2`,label:`Item 2`,value:`select-2`},{image:`https://picsum.photos/800/600?random=3`,label:`Item 3`,value:`select-3`},{image:`https://picsum.photos/800/600?random=4`,label:`Item 4`,value:`select-4`}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="collage-vmodel-value">Selected: {{ selected.join(',') }}</span>
            <button class="wiki-storybook-button" @click="selected = ['select-1', 'select-2']">Select 1, 2</button>
            <button class="wiki-storybook-button wiki-storybook-button--warning" @click="selected = []">Clear</button>
          </div>

          <D1Collage
            control
            columns="4"
            variant="standard"
            :images="images"
            v-model:selected="selected"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=K(e);await G(t.getByTestId(`collage-vmodel-value`)).toHaveTextContent(`Selected: select-1,select-3`),await q.click(t.getByText(`Select 1, 2`)),await G(t.getByTestId(`collage-vmodel-value`)).toHaveTextContent(`Selected: select-1,select-2`),await q.click(t.getByText(`Clear`)),await G(t.getByTestId(`collage-vmodel-value`)).toHaveTextContent(`Selected:`)}},Q={name:`Тест: Ключи keyValue/keyLabel, collageItemAttrs, слот, клик и expose update`,render:()=>({components:{D1Collage:F},setup(){let e=_(),t=_(``),n=_(!1);return{collageRef:e,customImages:[{image:ut,id:0,title:`Zero Item`},{image:st,id:`custom-2`,title:`Custom Key Item`}],lastClicked:t,updated:n,onClickLite:e=>{t.value=String(e.value)},triggerUpdate:()=>{e.value?.update(),n.value=!0}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="collage-test-click">{{ lastClicked }}</span>
            <span data-testid="collage-test-update">{{ updated ? 'updated' : 'idle' }}</span>
            <button class="wiki-storybook-button" @click="triggerUpdate">Update</button>
          </div>
          <D1Collage
            ref="collageRef"
            columns="2"
            variant="standard"
            cell-size="120px"
            key-value="id"
            key-label="title"
            :images="customImages"
            :collage-item-attrs="{ collageBarPosition: 'static' }"
            @click-lite="onClickLite"
          />
          <D1Collage columns="2" variant="standard">
            <div data-testid="collage-test-slot-child">Slot Child</div>
          </D1Collage>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=K(e),n=e.querySelectorAll(`.d1-collage`);await G(n.length).toBe(2),await G(n[0]).toHaveTextContent(`Zero Item`),await G(n[0]).toHaveTextContent(`Custom Key Item`),await G(t.getByTestId(`collage-test-slot-child`)).toBeInTheDocument(),await q.click(t.getByText(`Update`)),await G(t.getByTestId(`collage-test-update`)).toHaveTextContent(`updated`);let r=n[0].querySelector(`a`);r&&await q.click(r),await G(t.getByTestId(`collage-test-click`)).toHaveTextContent(`0`)}},cn=[`Collage`,`CollageVariants`,`CollageVModel`,`CollageTestKeysSlotAndEvents`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Collage },
    setup: () => ({ args }),
    template: \`
      <D1Collage v-bind="args" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-collage')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Варианты макета',
  render: () => ({
    components: { D1Collage },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--borderNone">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">variant: standard</div>
            <D1Collage
              variant="standard"
              columns="4"
              :images="[
                { image: 'https://picsum.photos/800/600?random=1', label: 'Item 1' },
                { image: 'https://picsum.photos/800/600?random=2', label: 'Item 2' },
                { image: 'https://picsum.photos/800/600?random=3', label: 'Item 3' },
                { image: 'https://picsum.photos/800/600?random=4', label: 'Item 4' }
              ]"
            />
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--borderNone">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">variant: quilted</div>
            <D1Collage
              variant="quilted"
              columns="4"
              :images="[
                { image: 'https://picsum.photos/800/600?random=1', span: 'large', label: 'Large (2x2)' },
                { image: 'https://picsum.photos/800/600?random=2', span: 'standard', label: 'Standard 1' },
                { image: 'https://picsum.photos/800/600?random=3', span: 'tall', label: 'Tall (1x2)' },
                { image: 'https://picsum.photos/800/600?random=4', span: 'wide', label: 'Wide (2x1)' }
              ]"
            />
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--borderNone">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">variant: woven</div>
            <D1Collage
              variant="woven"
              columns="3"
              :images="[
                { image: 'https://picsum.photos/800/600?random=1', label: 'Item 1' },
                { image: 'https://picsum.photos/800/600?random=2', label: 'Item 2' },
                { image: 'https://picsum.photos/800/600?random=3', label: 'Item 3' },
                { image: 'https://picsum.photos/800/600?random=4', label: 'Item 4' },
                { image: 'https://picsum.photos/800/600?random=5', label: 'Item 5' },
                { image: 'https://picsum.photos/800/600?random=6', label: 'Item 6' }
              ]"
            />
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--borderNone">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">variant: masonryHorizontal</div>
            <D1Collage
              variant="masonryHorizontal"
              cell-size="140px"
              :images="[
                { image: 'https://picsum.photos/800/600?random=1', label: 'Image 1' },
                { image: 'https://picsum.photos/800/600?random=2', label: 'Image 2' },
                { image: 'https://picsum.photos/800/600?random=3', label: 'Image 3' }
              ]"
            />
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--borderNone">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">variant: masonryVertical</div>
            <D1Collage
              variant="masonryVertical"
              columns="3"
              :images="[
                { image: 'https://picsum.photos/800/600?random=1', label: 'Pin 1' },
                { image: 'https://picsum.photos/800/600?random=2', label: 'Pin 2' },
                { image: 'https://picsum.photos/800/600?random=3', label: 'Pin 3' },
                { image: 'https://picsum.photos/800/600?random=4', label: 'Pin 4' }
              ]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-collage')
    await expect(items.length).toBe(5)
    await expect(items[0]).toHaveClass('d1-collage--variant--standard')
    await expect(items[1]).toHaveClass('d1-collage--variant--quilted')
    await expect(items[2]).toHaveClass('d1-collage--variant--woven')
    await expect(items[3]).toHaveClass('d1-collage--variant--masonryHorizontal')
    await expect(items[4]).toHaveClass('d1-collage--variant--masonryVertical')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1Collage },
    setup() {
      const selected = ref<string[]>(['select-1', 'select-3'])
      const images = [
        { image: 'https://picsum.photos/800/600?random=1', label: 'Item 1', value: 'select-1' },
        { image: 'https://picsum.photos/800/600?random=2', label: 'Item 2', value: 'select-2' },
        { image: 'https://picsum.photos/800/600?random=3', label: 'Item 3', value: 'select-3' },
        { image: 'https://picsum.photos/800/600?random=4', label: 'Item 4', value: 'select-4' }
      ]
      return { selected, images }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="collage-vmodel-value">Selected: {{ selected.join(',') }}</span>
            <button class="wiki-storybook-button" @click="selected = ['select-1', 'select-2']">Select 1, 2</button>
            <button class="wiki-storybook-button wiki-storybook-button--warning" @click="selected = []">Clear</button>
          </div>

          <D1Collage
            control
            columns="4"
            variant="standard"
            :images="images"
            v-model:selected="selected"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('collage-vmodel-value')).toHaveTextContent('Selected: select-1,select-3')
    await userEvent.click(canvas.getByText('Select 1, 2'))
    await expect(canvas.getByTestId('collage-vmodel-value')).toHaveTextContent('Selected: select-1,select-2')
    await userEvent.click(canvas.getByText('Clear'))
    await expect(canvas.getByTestId('collage-vmodel-value')).toHaveTextContent('Selected:')
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Ключи keyValue/keyLabel, collageItemAttrs, слот, клик и expose update',
  render: () => ({
    components: { D1Collage },
    setup() {
      const collageRef = ref<{ update: () => void }>()
      const lastClicked = ref('')
      const updated = ref(false)
      const customImages = [
        { image: image1, id: 0, title: 'Zero Item' },
        { image: image2, id: 'custom-2', title: 'Custom Key Item' }
      ]
      const onClickLite = (value: EventClickValue) => {
        lastClicked.value = String(value.value)
      }
      const triggerUpdate = () => {
        collageRef.value?.update()
        updated.value = true
      }
      return { collageRef, customImages, lastClicked, updated, onClickLite, triggerUpdate }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="collage-test-click">{{ lastClicked }}</span>
            <span data-testid="collage-test-update">{{ updated ? 'updated' : 'idle' }}</span>
            <button class="wiki-storybook-button" @click="triggerUpdate">Update</button>
          </div>
          <D1Collage
            ref="collageRef"
            columns="2"
            variant="standard"
            cell-size="120px"
            key-value="id"
            key-label="title"
            :images="customImages"
            :collage-item-attrs="{ collageBarPosition: 'static' }"
            @click-lite="onClickLite"
          />
          <D1Collage columns="2" variant="standard">
            <div data-testid="collage-test-slot-child">Slot Child</div>
          </D1Collage>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const collages = canvasElement.querySelectorAll('.d1-collage')
    await expect(collages.length).toBe(2)
    await expect(collages[0]).toHaveTextContent('Zero Item')
    await expect(collages[0]).toHaveTextContent('Custom Key Item')
    await expect(canvas.getByTestId('collage-test-slot-child')).toBeInTheDocument()
    await userEvent.click(canvas.getByText('Update'))
    await expect(canvas.getByTestId('collage-test-update')).toHaveTextContent('updated')
    const firstBody = collages[0].querySelector('a') as HTMLElement | null
    if (firstBody) {
      await userEvent.click(firstBody)
    }
    await expect(canvas.getByTestId('collage-test-click')).toHaveTextContent('0')
  }
}`,...Q.parameters?.docs?.source}}}})))()}export{$ as a,t as i,Z as n,H as o,X as r,U as s,Y as t};