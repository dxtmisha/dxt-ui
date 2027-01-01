import{n as V,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Bt as n,O as r,On as i,Pr as a,Sn as y,Tn as d,Tr as c,Vn as l,Yn as u,b,dr as f,fr as p,i as m,or as h,rr as g,ut as _,vi as ee,w as te,yi as ne}from"./iframe-BzIxgMt0.js";import{n as re}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d as ie,f as ae,n as v,o,s,t as x}from"./wiki-B-HQl-Q9.js";var S,C,w,T,E;function D(){return(D=V((()=>{l(),b(),S=class{props;element;emits;constructor(e,t,n){this.props=e,this.element=t,this.emits=n}get eventElement(){if(d())return this.props.elementScroll?_(this.props.elementScroll):window}get focusElement(){if(d())return(y(this.props.elementScroll)?void 0:n(this.props.elementScroll))??document.scrollingElement??document.documentElement}getElement(){return this.element.value??void 0}getPositionElement(){let e=this.element.value;if(e&&d()){let t=this.focusElement;if(t){let n=e.getBoundingClientRect(),r=t.getBoundingClientRect(),i=t===document.scrollingElement||t===document.documentElement,a=i?r.top>0?r.top+t.clientTop:0:r.top+t.clientTop,y=this.parsePositionOffset(getComputedStyle(t).borderBottomWidth)??0,d=i&&r.bottom>window.innerHeight?window.innerHeight:r.bottom-y,c=n.top-a,l=d-n.bottom;return{top:c===0?0:c,bottom:l===0?0:l}}}}getPositionStyle(){let e=this.element.value;if(e&&d()){let t=getComputedStyle(e);if(t.position===`sticky`)return{top:this.parsePositionOffset(t.top),bottom:this.parsePositionOffset(t.bottom)}}}setStatus(e){let t=this.element.value;if(t){let n=e?`sticky`:`none`,r=this.getScrollState(),i=this.props.classActivity?.trim();if(i)for(let n of i.split(/\s+/))t.classList.toggle(n,e);this.updateSticky(n)&&this.emits?.(`sticky`,e),this.updateScrollState(r)}}getScrollState(){let e=this.eventElement;return e&&(`scrollTop`in e&&e.scrollTop===0||`scrollY`in e&&e.scrollY===0)?`zero`:`active`}updateScrollState(e){let t=this.element.value;return t&&e!==t.dataset.stickyScroll?(t.dataset.stickyScroll=e,!0):!1}updateSticky(e){let t=this.element.value;return t&&e!==t.dataset.sticky?(t.dataset.sticky=e,!0):!1}parsePositionOffset(e){let t=Number.parseFloat(e);if(Number.isFinite(t))return t===0?0:t}},C=class extends te{props;stickyElement;boundaryTolerance=.5;constructor(e,t){super(),this.props=e,this.stickyElement=t}update=()=>{this.make(),this.startAnimationFrame(this.onScroll)};onMounted=()=>{this.update(),this.stopWatch(),this.registerWatch(c([()=>this.stickyElement().element.value,()=>this.stickyElement().eventElement],this.update))};onUnmounted=()=>{this.stopAll()};make(){this.stop();let e=this.stickyElement().eventElement;e&&(this.registerEventItem(`viewportResize`,()=>new i(window,`resize`,this.onResize),!0),y(e)||this.registerEventItem(`containerResize`,()=>new i(e,`resize`,this.onResize),!0),this.registerEventItem(`scroll`,()=>new i(e,`scroll`,this.onScroll,{passive:!0}),!0))}onResize=()=>{this.startAnimationFrame(this.onScroll)};onScroll=()=>{let e=this.stickyElement(),t=e.getPositionStyle();if(!t){e.getElement()?.dataset.sticky!==void 0&&e.setStatus(!1);return}let n=e.getPositionElement();n&&e.setStatus(t.top!==void 0&&Math.abs(t.top-n.top)<=this.boundaryTolerance||t.bottom!==void 0&&Math.abs(t.bottom-n.bottom)<=this.boundaryTolerance)};stop(){this.stopAnimationFrame(),this.stopEventAll()}},w=class extends m{constructorItems={element:{item:S,parameters:()=>[this.props,this.element,this.emits]},scroll:{item:C,parameters:()=>[this.props,()=>this.i(`element`)]}};constructor(e,t,n,r,i,a,y){super(e,t,n,r,i,a,y),this.i(`scroll`)}get tag(){return this.props.tag?.trim()||`div`}},T=class extends r{item;constructor(e,t,n,r=w){super(e,t,n),this.item=this.createLogic(r)}initClasses(){return{main:{}}}initRender(){return h(this.item.tag,p(this.getAttrs(),this.getRootBindings()),this.initSlot(`default`))}},E={tag:`div`}})))()}var O;function k(){return(k=V((()=>{D(),O={...E}})))()}var A;function j(){return(j=V((()=>{l(),D(),k(),A=g({name:`D1MotionSticky`,inheritAttrs:!1,__name:`D1MotionSticky`,props:f({elementScroll:{},classActivity:{},tag:{}},O),emits:[`sticky`],setup(e,{expose:t,emit:n}){let r=u(()=>({main:{"d1-motionSticky":!0}})),i=u(()=>({})),a=new T(`d1.motionSticky`,e,{emits:n,classes:r,styles:i}),y=a.render();return t(a.expose()),y}})})))()}var M;function N(){return(N=V((()=>{j(),M=A})))()}var P,F,I,L;function R(){return(R=V((()=>{x(),k(),P=[{name:`classActivity`,type:`string`},{name:`elementScroll`,type:`string | HTMLElement | Window`},{name:`tag`,type:`string`}],F=[{name:`default`,description:`Slot for default content / Слот для основного содержимого`,properties:[{name:`props`,type:`(any) | undefined`}]}],I=[{name:`sticky`,description:`Event triggered when sticky status changes / Событие при изменении статуса прикрепления`,properties:[{name:`status`,type:`boolean`}]}],L={component:`MotionSticky`,props:P,slots:F,events:I,defaults:O,wikiDesign:v}})))()}var z;function B(){return(B=V((()=>{ae(),o(),R(),z=new ie(L.component,L.props,L.defaults,L.wikiDesign,s,re)})))()}var t=e({MotionSticky:()=>q,MotionStickyEventSticky:()=>J,MotionStickyTestClassActivityAndDataset:()=>X,MotionStickyTestElementScroll:()=>Y,MotionStickyTestTagsAndSlots:()=>Z,__namedExportsOrder:()=>Q,default:()=>K}),H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=V((()=>{ee(),N(),B(),l(),ne(),{expect:H,within:U,userEvent:W,waitFor:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/MotionSticky`,component:M,parameters:{design:`d1`,docs:{description:{component:z.getDescription()}}},argTypes:z.getWiki(),args:z.getValues()},q={render:e=>({components:{D1MotionSticky:M},setup:()=>({args:e}),template:`
      <div id="design-sticky-demo" class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--borderNone wiki-storybook-item--overflowAuto">
        <p>
          In today's digital landscape, creating high-quality user interfaces has
          become a critical aspect of web application development. User interface
          components must not only be functional but also provide intuitive
          interaction patterns that enhance the overall user experience. The
          evolution of web technologies has enabled developers to create more
          sophisticated and engaging interfaces.
        </p>

        <D1MotionSticky
          class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--overflowVisible wiki-storybook-item--padding wiki-storybook-dummy--color--green"
          v-bind="args"
          style="position: sticky; top: 0;"
        >
          Sticky Header
        </D1MotionSticky>
        <p>
          Scrollbars play a particularly important role in content navigation
          and information architecture. They allow users to easily navigate through
          large volumes of information while maintaining context and orientation within
          the document structure. Modern scrollbars should be adaptive, responsive,
          and visually appealing while providing consistent behavior across different
          platforms and devices.
        </p>
        <p>
          Effective scrollbar design takes into account multiple factors ranging
          from performance optimization to accessibility compliance. It's essential
          to ensure smooth animations, proper handling of various input devices, and
          comprehensive keyboard navigation support. Cross-browser compatibility remains
          a top priority, especially when dealing with custom scrollbar implementations
          that need to work consistently across different rendering engines.
        </p>
        <p>
          Users expect scrollbars to work predictably and uniformly throughout
          all parts of an application. This requires thorough testing and optimization
          for various usage scenarios, including mobile devices, desktop computers,
          and touch-enabled interfaces. The component must handle edge cases gracefully
          and provide appropriate feedback for user interactions.
        </p>
        <p>
          Scrollbars play a particularly important role in content navigation
          and information architecture. They allow users to easily navigate through
          large volumes of information while maintaining context and orientation within
          the document structure. Modern scrollbars should be adaptive, responsive,
          and visually appealing while providing consistent behavior across different
          platforms and devices.
        </p>
        <p>
          Effective scrollbar design takes into account multiple factors ranging
          from performance optimization to accessibility compliance. It's essential
          to ensure smooth animations, proper handling of various input devices, and
          comprehensive keyboard navigation support. Cross-browser compatibility remains
          a top priority, especially when dealing with custom scrollbar implementations
          that need to work consistently across different rendering engines.
        </p>
        <p>
          Users expect scrollbars to work predictably and uniformly throughout
          all parts of an application. This requires thorough testing and optimization
          for various usage scenarios, including mobile devices, desktop computers,
          and touch-enabled interfaces. The component must handle edge cases gracefully
          and provide appropriate feedback for user interactions.
        </p>
      </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-motionSticky`);await H(t).toBeInTheDocument(),await H(t?.tagName).toBe(`DIV`),await H(t).toHaveTextContent(`Sticky Header`),await G(()=>{H(t?.dataset.sticky).toBeDefined(),H(t?.dataset.stickyScroll).toBeDefined()})}},J={name:`Событие статуса прикрепления`,render:()=>({components:{D1MotionSticky:M},setup(){let e=a(),t=a([]);return{scrollContainer:e,stickyHistory:t,onSticky:e=>{t.value=[...t.value,e]},scrollToSticky:()=>{e.value&&(e.value.scrollTop=180)},scrollToTop:()=>{e.value&&(e.value.scrollTop=0)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="scrollToSticky">Trigger Sticky</button>
            <button class="wiki-storybook-button" @click="scrollToTop">Reset Scroll</button>
            <div class="wiki-storybook-card">Events: {{ stickyHistory.join(', ') }}</div>
          </div>

          <div
            id="motion-sticky-event-scroll"
            ref="scrollContainer"
            class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--overflowAuto"
            style="height: 200px;"
          >
            <div style="position: relative;">
              <div style="height: 100px;">Initial non-sticky area</div>
              <D1MotionSticky
                element-scroll="#motion-sticky-event-scroll"
                class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--overflowVisible wiki-storybook-item--padding wiki-storybook-dummy--color--red"
                style="position: sticky; top: 0;"
                @sticky="onSticky"
              >
                Event Monitored Header
              </D1MotionSticky>
              <div style="height: 360px;">Scrollable area for event testing</div>
            </div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=U(e),r=e.querySelector(`#motion-sticky-event-scroll`),i=e.querySelector(`.d1-motionSticky`),a=e.querySelector(`.wiki-storybook-card`),y=n.getByRole(`button`,{name:`Trigger Sticky`}),d=n.getByRole(`button`,{name:`Reset Scroll`}),c=typeof navigator<`u`&&navigator.userAgent.includes(`jsdom`);c&&r&&i&&(r.getBoundingClientRect=()=>({top:0,bottom:200,left:0,right:400,width:400,height:200,x:0,y:0,toJSON:()=>({})}),i.getBoundingClientRect=()=>{let e=Math.max(0,100-r.scrollTop);return{top:e,bottom:e+40,left:0,right:400,width:400,height:40,x:0,y:e,toJSON:()=>({})}},r.dispatchEvent(new Event(`scroll`))),await G(()=>{H(i?.dataset.sticky).toBe(`none`),H(a).toHaveTextContent(`Events: false`)}),await t(`Emit sticky(true) on scroll down`,async()=>{await W.click(y),c&&r?.dispatchEvent(new Event(`scroll`)),await G(()=>{H(i?.dataset.sticky).toBe(`sticky`),H(a).toHaveTextContent(`Events: false, true`)})}),await t(`Emit sticky(false) on scroll reset`,async()=>{await W.click(d),c&&r?.dispatchEvent(new Event(`scroll`)),await G(()=>{H(i?.dataset.sticky).toBe(`none`),H(a).toHaveTextContent(`Events: false, true, false`)})})}},Y={name:`Тест: Цели elementScroll (селектор, HTMLElement, Window)`,render:()=>({components:{D1MotionSticky:M},setup(){let e=a(),t=a();return{selectorContainer:e,elementContainer:t,windowTarget:typeof window<`u`?window:void 0,scrollBothToSticky:()=>{e.value&&(e.value.scrollTop=180),t.value&&(t.value.scrollTop=180)},scrollBothToTop:()=>{e.value&&(e.value.scrollTop=0),t.value&&(t.value.scrollTop=0)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="scrollBothToSticky">Scroll Containers Down</button>
            <button class="wiki-storybook-button" @click="scrollBothToTop">Scroll Containers Up</button>
          </div>

          <div class="wiki-storybook-group">
            <div
              id="test-sticky-scroll-selector"
              ref="selectorContainer"
              class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--overflowAuto wiki-storybook-item--padding"
              style="height: 180px;"
            >
              <div class="wiki-storybook-item__label">selector (#id)</div>
              <div style="height: 90px;">Spacer before selector sticky</div>
              <D1MotionSticky
                element-scroll="#test-sticky-scroll-selector"
                class-activity="test-selector-active"
                class="test-sticky-selector wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--overflowVisible wiki-storybook-item--padding wiki-storybook-dummy--color--green"
                style="position: sticky; top: 0;"
              >
                Selector Sticky
              </D1MotionSticky>
              <div style="height: 340px;">Spacer after selector sticky</div>
            </div>

            <div
              ref="elementContainer"
              class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--overflowAuto wiki-storybook-item--padding"
              style="height: 180px;"
            >
              <div class="wiki-storybook-item__label">HTMLElement ref</div>
              <div style="height: 90px;">Spacer before element ref sticky</div>
              <D1MotionSticky
                :element-scroll="elementContainer"
                class-activity="test-element-active"
                class="test-sticky-element wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--overflowVisible wiki-storybook-item--padding wiki-storybook-dummy--color--blue"
                style="position: sticky; top: 0;"
              >
                HTMLElement Sticky
              </D1MotionSticky>
              <div style="height: 340px;">Spacer after element ref sticky</div>
            </div>

            <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--overflowVisible wiki-storybook-item--padding" style="height: auto;">
              <div class="wiki-storybook-item__label">explicit Window</div>
              <D1MotionSticky
                :element-scroll="windowTarget"
                class="test-sticky-window wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-dummy--color--red"
                style="position: sticky; top: 0;"
              >
                Window Target Sticky
              </D1MotionSticky>
            </div>

            <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--overflowVisible wiki-storybook-item--padding" style="height: auto;">
              <div class="wiki-storybook-item__label">default (omitted elementScroll)</div>
              <D1MotionSticky
                class="test-sticky-default wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding"
                style="position: sticky; top: 0;"
              >
                Default Window Sticky
              </D1MotionSticky>
            </div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=U(e),r=e.querySelector(`#test-sticky-scroll-selector`),i=e.querySelector(`.test-sticky-selector`),a=e.querySelector(`.test-sticky-element`),y=a?.parentElement,d=e.querySelector(`.test-sticky-window`),c=e.querySelector(`.test-sticky-default`),l=n.getByRole(`button`,{name:`Scroll Containers Down`}),u=n.getByRole(`button`,{name:`Scroll Containers Up`}),b=typeof navigator<`u`&&navigator.userAgent.includes(`jsdom`);b&&r&&i&&y&&a&&(r.getBoundingClientRect=()=>({top:0,bottom:180,left:0,right:400,width:400,height:180,x:0,y:0,toJSON:()=>({})}),i.getBoundingClientRect=()=>{let e=Math.max(0,90-r.scrollTop);return{top:e,bottom:e+40,left:0,right:400,width:400,height:40,x:0,y:e,toJSON:()=>({})}},y.getBoundingClientRect=()=>({top:0,bottom:180,left:0,right:400,width:400,height:180,x:0,y:0,toJSON:()=>({})}),a.getBoundingClientRect=()=>{let e=Math.max(0,90-y.scrollTop);return{top:e,bottom:e+40,left:0,right:400,width:400,height:40,x:0,y:e,toJSON:()=>({})}},r.dispatchEvent(new Event(`scroll`)),y.dispatchEvent(new Event(`scroll`))),await H(i).toBeInTheDocument(),await H(a).toBeInTheDocument(),await H(d).toBeInTheDocument(),await H(c).toBeInTheDocument(),await G(()=>{H(i?.dataset.sticky).toBe(`none`),H(i?.dataset.stickyScroll).toBe(`zero`),H(a?.dataset.sticky).toBe(`none`),H(a?.dataset.stickyScroll).toBe(`zero`),H(d?.dataset.sticky).toBeDefined(),H(d?.dataset.stickyScroll).toBeDefined(),H(c?.dataset.sticky).toBeDefined(),H(c?.dataset.stickyScroll).toBeDefined()}),await t(`Scroll selector and HTMLElement containers down`,async()=>{await W.click(l),b&&(r?.dispatchEvent(new Event(`scroll`)),y?.dispatchEvent(new Event(`scroll`))),await G(()=>{H(i?.dataset.sticky).toBe(`sticky`),H(i?.dataset.stickyScroll).toBe(`active`),H(i).toHaveClass(`test-selector-active`),H(a?.dataset.sticky).toBe(`sticky`),H(a?.dataset.stickyScroll).toBe(`active`),H(a).toHaveClass(`test-element-active`)})}),await t(`Scroll selector and HTMLElement containers back to top`,async()=>{await W.click(u),b&&(r?.dispatchEvent(new Event(`scroll`)),y?.dispatchEvent(new Event(`scroll`))),await G(()=>{H(i?.dataset.sticky).toBe(`none`),H(i?.dataset.stickyScroll).toBe(`zero`),H(i).not.toHaveClass(`test-selector-active`),H(a?.dataset.sticky).toBe(`none`),H(a?.dataset.stickyScroll).toBe(`zero`),H(a).not.toHaveClass(`test-element-active`)})})}},X={name:`Тест: classActivity, dataset-атрибуты и дедупликация события sticky`,render:()=>({components:{D1MotionSticky:M},setup(){let e=a(),t=a(0),n=a(`unset`);return{scrollContainer:e,stickyEmitCount:t,lastStickyStatus:n,onSticky:e=>{t.value+=1,n.value=String(e)},scrollToOffset:t=>{e.value&&(e.value.scrollTop=t)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="scrollToOffset(150)">Scroll 150</button>
            <button class="wiki-storybook-button" @click="scrollToOffset(240)">Scroll 240</button>
            <button class="wiki-storybook-button" @click="scrollToOffset(0)">Scroll 0</button>
            <div class="wiki-storybook-card">Count: {{ stickyEmitCount }} | Last: {{ lastStickyStatus }}</div>
          </div>

          <div
            id="test-sticky-class-dataset-scroll"
            ref="scrollContainer"
            class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--overflowAuto wiki-storybook-item--padding"
            style="height: 260px;"
          >
            <div style="height: 100px;">Spacer before sticky elements</div>
            <D1MotionSticky
              element-scroll="#test-sticky-class-dataset-scroll"
              class-activity="test-sticky-active"
              class="test-sticky-with-class wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--overflowVisible wiki-storybook-dummy--color--green"
              style="position: sticky; top: 0; height: 40px; padding: 8px 16px;"
              @sticky="onSticky"
            >
              With classActivity
            </D1MotionSticky>
            <div style="height: 24px;" />
            <D1MotionSticky
              element-scroll="#test-sticky-class-dataset-scroll"
              class="test-sticky-without-class wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--overflowVisible wiki-storybook-dummy--color--blue"
              style="position: sticky; top: 0; height: 40px; padding: 8px 16px;"
            >
              Without classActivity
            </D1MotionSticky>
            <div style="height: 460px;">Bottom spacer</div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=U(e),r=e.querySelector(`#test-sticky-class-dataset-scroll`),i=e.querySelector(`.test-sticky-with-class`),a=e.querySelector(`.test-sticky-without-class`),y=e.querySelector(`.wiki-storybook-card`),d=n.getByRole(`button`,{name:`Scroll 150`}),c=n.getByRole(`button`,{name:`Scroll 240`}),l=n.getByRole(`button`,{name:`Scroll 0`}),u=typeof navigator<`u`&&navigator.userAgent.includes(`jsdom`);u&&r&&i&&a&&(r.getBoundingClientRect=()=>({top:0,bottom:260,left:0,right:400,width:400,height:260,x:0,y:0,toJSON:()=>({})}),i.getBoundingClientRect=()=>{let e=Math.max(0,100-r.scrollTop);return{top:e,bottom:e+40,left:0,right:400,width:400,height:40,x:0,y:e,toJSON:()=>({})}},a.getBoundingClientRect=()=>{let e=Math.max(0,164-r.scrollTop);return{top:e,bottom:e+40,left:0,right:400,width:400,height:40,x:0,y:e,toJSON:()=>({})}},r.dispatchEvent(new Event(`scroll`))),await G(()=>{H(i?.dataset.sticky).toBe(`none`),H(i?.dataset.stickyScroll).toBe(`zero`),H(i).not.toHaveClass(`test-sticky-active`),H(a?.dataset.sticky).toBe(`none`),H(a?.dataset.stickyScroll).toBe(`zero`),H(y).toHaveTextContent(`Count: 1 | Last: false`)}),await t(`Scroll to 150 to activate first sticky element`,async()=>{await W.click(d),u&&r?.dispatchEvent(new Event(`scroll`)),await G(()=>{H(i?.dataset.sticky).toBe(`sticky`),H(i?.dataset.stickyScroll).toBe(`active`),H(i).toHaveClass(`test-sticky-active`),H(y).toHaveTextContent(`Count: 2 | Last: true`)})}),await t(`Scroll further to 240 without duplicating sticky(true) event`,async()=>{await W.click(c),u&&r?.dispatchEvent(new Event(`scroll`)),await G(()=>{H(i?.dataset.sticky).toBe(`sticky`),H(i?.dataset.stickyScroll).toBe(`active`),H(a?.dataset.sticky).toBe(`sticky`),H(a?.dataset.stickyScroll).toBe(`active`),H(y).toHaveTextContent(`Count: 2 | Last: true`)})}),await t(`Scroll back to 0 to reset both elements and emit sticky(false)`,async()=>{await W.click(l),u&&r?.dispatchEvent(new Event(`scroll`)),await G(()=>{H(i?.dataset.sticky).toBe(`none`),H(i?.dataset.stickyScroll).toBe(`zero`),H(i).not.toHaveClass(`test-sticky-active`),H(a?.dataset.sticky).toBe(`none`),H(a?.dataset.stickyScroll).toBe(`zero`),H(y).toHaveTextContent(`Count: 3 | Last: false`)})})}},Z={name:`Тест: Варианты tag, объединение атрибутов и слот default`,render:()=>({components:{D1MotionSticky:M},template:`
        
        <div
          id="test-sticky-tags-scroll"
          class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--overflowAuto wiki-storybook-item--padding"
          style="height: 240px;"
        >
          <div style="height: 60px;">Spacer</div>
          <D1MotionSticky
            element-scroll="#test-sticky-tags-scroll"
            class="test-tag-default custom-merged-class"
            data-custom="default-div"
            style="position: sticky; top: 0;"
          >
            <span class="slot-marker">Default div slot</span>
          </D1MotionSticky>
          <D1MotionSticky
            tag="header"
            element-scroll="#test-sticky-tags-scroll"
            class="test-tag-header"
            data-custom="header-tag"
            style="position: sticky; top: 0;"
          >
            <span class="slot-marker">Header slot</span>
          </D1MotionSticky>
          <D1MotionSticky
            tag="section"
            element-scroll="#test-sticky-tags-scroll"
            class="test-tag-section"
            data-custom="section-tag"
            style="position: sticky; top: 0;"
          >
            <span class="slot-marker">Section slot</span>
          </D1MotionSticky>
          <D1MotionSticky
            tag="aside"
            element-scroll="#test-sticky-tags-scroll"
            class="test-tag-aside"
            data-custom="aside-tag"
            style="position: sticky; top: 0;"
          >
            <span class="slot-marker">Aside slot</span>
          </D1MotionSticky>
          <div style="height: 360px;">Bottom spacer</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.test-tag-default`),n=e.querySelector(`.test-tag-header`),r=e.querySelector(`.test-tag-section`),i=e.querySelector(`.test-tag-aside`);await H(t?.tagName).toBe(`DIV`),await H(t).toHaveClass(`d1-motionSticky`),await H(t).toHaveClass(`custom-merged-class`),await H(t).toHaveAttribute(`data-custom`,`default-div`),await H(t?.querySelector(`.slot-marker`)).toHaveTextContent(`Default div slot`),await H(n?.tagName).toBe(`HEADER`),await H(n).toHaveAttribute(`data-custom`,`header-tag`),await H(n?.querySelector(`.slot-marker`)).toHaveTextContent(`Header slot`),await H(r?.tagName).toBe(`SECTION`),await H(r).toHaveAttribute(`data-custom`,`section-tag`),await H(r?.querySelector(`.slot-marker`)).toHaveTextContent(`Section slot`),await H(i?.tagName).toBe(`ASIDE`),await H(i).toHaveAttribute(`data-custom`,`aside-tag`),await H(i?.querySelector(`.slot-marker`)).toHaveTextContent(`Aside slot`);let a=e.querySelector(`#test-sticky-tags-scroll`);if(typeof navigator<`u`&&navigator.userAgent.includes(`jsdom`)&&a&&t&&n&&r&&i){a.getBoundingClientRect=()=>({top:0,bottom:240,left:0,right:400,width:400,height:240,x:0,y:0,toJSON:()=>({})});for(let e of[t,n,r,i])e.getBoundingClientRect=()=>({top:60,bottom:100,left:0,right:400,width:400,height:40,x:0,y:60,toJSON:()=>({})});a.dispatchEvent(new Event(`scroll`))}await G(()=>{H(t?.dataset.sticky).toBe(`none`),H(n?.dataset.sticky).toBe(`none`),H(r?.dataset.sticky).toBe(`none`),H(i?.dataset.sticky).toBe(`none`)})}},Q=[`MotionSticky`,`MotionStickyEventSticky`,`MotionStickyTestElementScroll`,`MotionStickyTestClassActivityAndDataset`,`MotionStickyTestTagsAndSlots`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MotionSticky },
    setup: () => ({ args }),
    template: \`
      <div id="design-sticky-demo" class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--borderNone wiki-storybook-item--overflowAuto">
        <p>
          In today's digital landscape, creating high-quality user interfaces has
          become a critical aspect of web application development. User interface
          components must not only be functional but also provide intuitive
          interaction patterns that enhance the overall user experience. The
          evolution of web technologies has enabled developers to create more
          sophisticated and engaging interfaces.
        </p>

        <D1MotionSticky
          class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--overflowVisible wiki-storybook-item--padding wiki-storybook-dummy--color--green"
          v-bind="args"
          style="position: sticky; top: 0;"
        >
          Sticky Header
        </D1MotionSticky>
        <p>
          Scrollbars play a particularly important role in content navigation
          and information architecture. They allow users to easily navigate through
          large volumes of information while maintaining context and orientation within
          the document structure. Modern scrollbars should be adaptive, responsive,
          and visually appealing while providing consistent behavior across different
          platforms and devices.
        </p>
        <p>
          Effective scrollbar design takes into account multiple factors ranging
          from performance optimization to accessibility compliance. It's essential
          to ensure smooth animations, proper handling of various input devices, and
          comprehensive keyboard navigation support. Cross-browser compatibility remains
          a top priority, especially when dealing with custom scrollbar implementations
          that need to work consistently across different rendering engines.
        </p>
        <p>
          Users expect scrollbars to work predictably and uniformly throughout
          all parts of an application. This requires thorough testing and optimization
          for various usage scenarios, including mobile devices, desktop computers,
          and touch-enabled interfaces. The component must handle edge cases gracefully
          and provide appropriate feedback for user interactions.
        </p>
        <p>
          Scrollbars play a particularly important role in content navigation
          and information architecture. They allow users to easily navigate through
          large volumes of information while maintaining context and orientation within
          the document structure. Modern scrollbars should be adaptive, responsive,
          and visually appealing while providing consistent behavior across different
          platforms and devices.
        </p>
        <p>
          Effective scrollbar design takes into account multiple factors ranging
          from performance optimization to accessibility compliance. It's essential
          to ensure smooth animations, proper handling of various input devices, and
          comprehensive keyboard navigation support. Cross-browser compatibility remains
          a top priority, especially when dealing with custom scrollbar implementations
          that need to work consistently across different rendering engines.
        </p>
        <p>
          Users expect scrollbars to work predictably and uniformly throughout
          all parts of an application. This requires thorough testing and optimization
          for various usage scenarios, including mobile devices, desktop computers,
          and touch-enabled interfaces. The component must handle edge cases gracefully
          and provide appropriate feedback for user interactions.
        </p>
      </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-motionSticky')
    await expect(component).toBeInTheDocument()
    await expect(component?.tagName).toBe('DIV')
    await expect(component).toHaveTextContent('Sticky Header')

    await waitFor(() => {
      expect(component?.dataset.sticky).toBeDefined()
      expect(component?.dataset.stickyScroll).toBeDefined()
    })
  }
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Событие статуса прикрепления',
  render: () => ({
    components: { D1MotionSticky },
    setup() {
      const scrollContainer: Ref<HTMLElement | undefined> = ref()
      const stickyHistory: Ref<boolean[]> = ref([])

      const onSticky = (status: boolean): void => {
        stickyHistory.value = [...stickyHistory.value, status]
      }

      const scrollToSticky = (): void => {
        if (scrollContainer.value) {
          scrollContainer.value.scrollTop = 180
        }
      }

      const scrollToTop = (): void => {
        if (scrollContainer.value) {
          scrollContainer.value.scrollTop = 0
        }
      }

      return {
        scrollContainer,
        stickyHistory,
        onSticky,
        scrollToSticky,
        scrollToTop
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="scrollToSticky">Trigger Sticky</button>
            <button class="wiki-storybook-button" @click="scrollToTop">Reset Scroll</button>
            <div class="wiki-storybook-card">Events: {{ stickyHistory.join(', ') }}</div>
          </div>

          <div
            id="motion-sticky-event-scroll"
            ref="scrollContainer"
            class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--overflowAuto"
            style="height: 200px;"
          >
            <div style="position: relative;">
              <div style="height: 100px;">Initial non-sticky area</div>
              <D1MotionSticky
                element-scroll="#motion-sticky-event-scroll"
                class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--overflowVisible wiki-storybook-item--padding wiki-storybook-dummy--color--red"
                style="position: sticky; top: 0;"
                @sticky="onSticky"
              >
                Event Monitored Header
              </D1MotionSticky>
              <div style="height: 360px;">Scrollable area for event testing</div>
            </div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const scrollBox = canvasElement.querySelector<HTMLElement>('#motion-sticky-event-scroll')
    const component = canvasElement.querySelector<HTMLElement>('.d1-motionSticky')
    const statusCard = canvasElement.querySelector<HTMLElement>('.wiki-storybook-card')
    const triggerButton = canvas.getByRole('button', { name: 'Trigger Sticky' })
    const resetButton = canvas.getByRole('button', { name: 'Reset Scroll' })
    const isJsdom = typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom')

    if (isJsdom && scrollBox && component) {
      scrollBox.getBoundingClientRect = () => ({ top: 0, bottom: 200, left: 0, right: 400, width: 400, height: 200, x: 0, y: 0, toJSON: () => ({}) })
      component.getBoundingClientRect = () => {
        const top = Math.max(0, 100 - scrollBox.scrollTop)
        return { top, bottom: top + 40, left: 0, right: 400, width: 400, height: 40, x: 0, y: top, toJSON: () => ({}) }
      }
      scrollBox.dispatchEvent(new Event('scroll'))
    }

    await waitFor(() => {
      expect(component?.dataset.sticky).toBe('none')
      expect(statusCard).toHaveTextContent('Events: false')
    })

    await step('Emit sticky(true) on scroll down', async () => {
      await userEvent.click(triggerButton)
      if (isJsdom) {
        scrollBox?.dispatchEvent(new Event('scroll'))
      }
      await waitFor(() => {
        expect(component?.dataset.sticky).toBe('sticky')
        expect(statusCard).toHaveTextContent('Events: false, true')
      })
    })

    await step('Emit sticky(false) on scroll reset', async () => {
      await userEvent.click(resetButton)
      if (isJsdom) {
        scrollBox?.dispatchEvent(new Event('scroll'))
      }
      await waitFor(() => {
        expect(component?.dataset.sticky).toBe('none')
        expect(statusCard).toHaveTextContent('Events: false, true, false')
      })
    })
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Цели elementScroll (селектор, HTMLElement, Window)',
  render: () => ({
    components: { D1MotionSticky },
    setup() {
      const selectorContainer: Ref<HTMLElement | undefined> = ref()
      const elementContainer: Ref<HTMLElement | undefined> = ref()
      const windowTarget: Window | undefined = typeof window !== 'undefined' ? window : undefined

      const scrollBothToSticky = (): void => {
        if (selectorContainer.value) {
          selectorContainer.value.scrollTop = 180
        }
        if (elementContainer.value) {
          elementContainer.value.scrollTop = 180
        }
      }

      const scrollBothToTop = (): void => {
        if (selectorContainer.value) {
          selectorContainer.value.scrollTop = 0
        }
        if (elementContainer.value) {
          elementContainer.value.scrollTop = 0
        }
      }

      return {
        selectorContainer,
        elementContainer,
        windowTarget,
        scrollBothToSticky,
        scrollBothToTop
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="scrollBothToSticky">Scroll Containers Down</button>
            <button class="wiki-storybook-button" @click="scrollBothToTop">Scroll Containers Up</button>
          </div>

          <div class="wiki-storybook-group">
            <div
              id="test-sticky-scroll-selector"
              ref="selectorContainer"
              class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--overflowAuto wiki-storybook-item--padding"
              style="height: 180px;"
            >
              <div class="wiki-storybook-item__label">selector (#id)</div>
              <div style="height: 90px;">Spacer before selector sticky</div>
              <D1MotionSticky
                element-scroll="#test-sticky-scroll-selector"
                class-activity="test-selector-active"
                class="test-sticky-selector wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--overflowVisible wiki-storybook-item--padding wiki-storybook-dummy--color--green"
                style="position: sticky; top: 0;"
              >
                Selector Sticky
              </D1MotionSticky>
              <div style="height: 340px;">Spacer after selector sticky</div>
            </div>

            <div
              ref="elementContainer"
              class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--overflowAuto wiki-storybook-item--padding"
              style="height: 180px;"
            >
              <div class="wiki-storybook-item__label">HTMLElement ref</div>
              <div style="height: 90px;">Spacer before element ref sticky</div>
              <D1MotionSticky
                :element-scroll="elementContainer"
                class-activity="test-element-active"
                class="test-sticky-element wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--overflowVisible wiki-storybook-item--padding wiki-storybook-dummy--color--blue"
                style="position: sticky; top: 0;"
              >
                HTMLElement Sticky
              </D1MotionSticky>
              <div style="height: 340px;">Spacer after element ref sticky</div>
            </div>

            <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--overflowVisible wiki-storybook-item--padding" style="height: auto;">
              <div class="wiki-storybook-item__label">explicit Window</div>
              <D1MotionSticky
                :element-scroll="windowTarget"
                class="test-sticky-window wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-dummy--color--red"
                style="position: sticky; top: 0;"
              >
                Window Target Sticky
              </D1MotionSticky>
            </div>

            <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--overflowVisible wiki-storybook-item--padding" style="height: auto;">
              <div class="wiki-storybook-item__label">default (omitted elementScroll)</div>
              <D1MotionSticky
                class="test-sticky-default wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding"
                style="position: sticky; top: 0;"
              >
                Default Window Sticky
              </D1MotionSticky>
            </div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const selectorBox = canvasElement.querySelector<HTMLElement>('#test-sticky-scroll-selector')
    const selectorSticky = canvasElement.querySelector<HTMLElement>('.test-sticky-selector')
    const elementSticky = canvasElement.querySelector<HTMLElement>('.test-sticky-element')
    const elementBox = elementSticky?.parentElement
    const windowSticky = canvasElement.querySelector<HTMLElement>('.test-sticky-window')
    const defaultSticky = canvasElement.querySelector<HTMLElement>('.test-sticky-default')
    const scrollDownButton = canvas.getByRole('button', { name: 'Scroll Containers Down' })
    const scrollUpButton = canvas.getByRole('button', { name: 'Scroll Containers Up' })
    const isJsdom = typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom')

    if (isJsdom && selectorBox && selectorSticky && elementBox && elementSticky) {
      selectorBox.getBoundingClientRect = () => ({ top: 0, bottom: 180, left: 0, right: 400, width: 400, height: 180, x: 0, y: 0, toJSON: () => ({}) })
      selectorSticky.getBoundingClientRect = () => {
        const top = Math.max(0, 90 - selectorBox.scrollTop)
        return { top, bottom: top + 40, left: 0, right: 400, width: 400, height: 40, x: 0, y: top, toJSON: () => ({}) }
      }
      elementBox.getBoundingClientRect = () => ({ top: 0, bottom: 180, left: 0, right: 400, width: 400, height: 180, x: 0, y: 0, toJSON: () => ({}) })
      elementSticky.getBoundingClientRect = () => {
        const top = Math.max(0, 90 - elementBox.scrollTop)
        return { top, bottom: top + 40, left: 0, right: 400, width: 400, height: 40, x: 0, y: top, toJSON: () => ({}) }
      }
      selectorBox.dispatchEvent(new Event('scroll'))
      elementBox.dispatchEvent(new Event('scroll'))
    }

    await expect(selectorSticky).toBeInTheDocument()
    await expect(elementSticky).toBeInTheDocument()
    await expect(windowSticky).toBeInTheDocument()
    await expect(defaultSticky).toBeInTheDocument()

    await waitFor(() => {
      expect(selectorSticky?.dataset.sticky).toBe('none')
      expect(selectorSticky?.dataset.stickyScroll).toBe('zero')
      expect(elementSticky?.dataset.sticky).toBe('none')
      expect(elementSticky?.dataset.stickyScroll).toBe('zero')
      expect(windowSticky?.dataset.sticky).toBeDefined()
      expect(windowSticky?.dataset.stickyScroll).toBeDefined()
      expect(defaultSticky?.dataset.sticky).toBeDefined()
      expect(defaultSticky?.dataset.stickyScroll).toBeDefined()
    })

    await step('Scroll selector and HTMLElement containers down', async () => {
      await userEvent.click(scrollDownButton)
      if (isJsdom) {
        selectorBox?.dispatchEvent(new Event('scroll'))
        elementBox?.dispatchEvent(new Event('scroll'))
      }
      await waitFor(() => {
        expect(selectorSticky?.dataset.sticky).toBe('sticky')
        expect(selectorSticky?.dataset.stickyScroll).toBe('active')
        expect(selectorSticky).toHaveClass('test-selector-active')

        expect(elementSticky?.dataset.sticky).toBe('sticky')
        expect(elementSticky?.dataset.stickyScroll).toBe('active')
        expect(elementSticky).toHaveClass('test-element-active')
      })
    })

    await step('Scroll selector and HTMLElement containers back to top', async () => {
      await userEvent.click(scrollUpButton)
      if (isJsdom) {
        selectorBox?.dispatchEvent(new Event('scroll'))
        elementBox?.dispatchEvent(new Event('scroll'))
      }
      await waitFor(() => {
        expect(selectorSticky?.dataset.sticky).toBe('none')
        expect(selectorSticky?.dataset.stickyScroll).toBe('zero')
        expect(selectorSticky).not.toHaveClass('test-selector-active')

        expect(elementSticky?.dataset.sticky).toBe('none')
        expect(elementSticky?.dataset.stickyScroll).toBe('zero')
        expect(elementSticky).not.toHaveClass('test-element-active')
      })
    })
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: classActivity, dataset-атрибуты и дедупликация события sticky',
  render: () => ({
    components: { D1MotionSticky },
    setup() {
      const scrollContainer: Ref<HTMLElement | undefined> = ref()
      const stickyEmitCount: Ref<number> = ref(0)
      const lastStickyStatus: Ref<string> = ref('unset')

      const onSticky = (status: boolean): void => {
        stickyEmitCount.value += 1
        lastStickyStatus.value = String(status)
      }

      const scrollToOffset = (offset: number): void => {
        if (scrollContainer.value) {
          scrollContainer.value.scrollTop = offset
        }
      }

      return {
        scrollContainer,
        stickyEmitCount,
        lastStickyStatus,
        onSticky,
        scrollToOffset
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="scrollToOffset(150)">Scroll 150</button>
            <button class="wiki-storybook-button" @click="scrollToOffset(240)">Scroll 240</button>
            <button class="wiki-storybook-button" @click="scrollToOffset(0)">Scroll 0</button>
            <div class="wiki-storybook-card">Count: {{ stickyEmitCount }} | Last: {{ lastStickyStatus }}</div>
          </div>

          <div
            id="test-sticky-class-dataset-scroll"
            ref="scrollContainer"
            class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--overflowAuto wiki-storybook-item--padding"
            style="height: 260px;"
          >
            <div style="height: 100px;">Spacer before sticky elements</div>
            <D1MotionSticky
              element-scroll="#test-sticky-class-dataset-scroll"
              class-activity="test-sticky-active"
              class="test-sticky-with-class wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--overflowVisible wiki-storybook-dummy--color--green"
              style="position: sticky; top: 0; height: 40px; padding: 8px 16px;"
              @sticky="onSticky"
            >
              With classActivity
            </D1MotionSticky>
            <div style="height: 24px;" />
            <D1MotionSticky
              element-scroll="#test-sticky-class-dataset-scroll"
              class="test-sticky-without-class wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--overflowVisible wiki-storybook-dummy--color--blue"
              style="position: sticky; top: 0; height: 40px; padding: 8px 16px;"
            >
              Without classActivity
            </D1MotionSticky>
            <div style="height: 460px;">Bottom spacer</div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const scrollBox = canvasElement.querySelector<HTMLElement>('#test-sticky-class-dataset-scroll')
    const withClassSticky = canvasElement.querySelector<HTMLElement>('.test-sticky-with-class')
    const withoutClassSticky = canvasElement.querySelector<HTMLElement>('.test-sticky-without-class')
    const statusCard = canvasElement.querySelector<HTMLElement>('.wiki-storybook-card')
    const scroll150Button = canvas.getByRole('button', { name: 'Scroll 150' })
    const scroll240Button = canvas.getByRole('button', { name: 'Scroll 240' })
    const scroll0Button = canvas.getByRole('button', { name: 'Scroll 0' })
    const isJsdom = typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom')

    if (isJsdom && scrollBox && withClassSticky && withoutClassSticky) {
      scrollBox.getBoundingClientRect = () => ({ top: 0, bottom: 260, left: 0, right: 400, width: 400, height: 260, x: 0, y: 0, toJSON: () => ({}) })
      withClassSticky.getBoundingClientRect = () => {
        const top = Math.max(0, 100 - scrollBox.scrollTop)
        return { top, bottom: top + 40, left: 0, right: 400, width: 400, height: 40, x: 0, y: top, toJSON: () => ({}) }
      }
      withoutClassSticky.getBoundingClientRect = () => {
        const top = Math.max(0, 164 - scrollBox.scrollTop)
        return { top, bottom: top + 40, left: 0, right: 400, width: 400, height: 40, x: 0, y: top, toJSON: () => ({}) }
      }
      scrollBox.dispatchEvent(new Event('scroll'))
    }

    await waitFor(() => {
      expect(withClassSticky?.dataset.sticky).toBe('none')
      expect(withClassSticky?.dataset.stickyScroll).toBe('zero')
      expect(withClassSticky).not.toHaveClass('test-sticky-active')

      expect(withoutClassSticky?.dataset.sticky).toBe('none')
      expect(withoutClassSticky?.dataset.stickyScroll).toBe('zero')

      expect(statusCard).toHaveTextContent('Count: 1 | Last: false')
    })

    await step('Scroll to 150 to activate first sticky element', async () => {
      await userEvent.click(scroll150Button)
      if (isJsdom) {
        scrollBox?.dispatchEvent(new Event('scroll'))
      }
      await waitFor(() => {
        expect(withClassSticky?.dataset.sticky).toBe('sticky')
        expect(withClassSticky?.dataset.stickyScroll).toBe('active')
        expect(withClassSticky).toHaveClass('test-sticky-active')
        expect(statusCard).toHaveTextContent('Count: 2 | Last: true')
      })
    })

    await step('Scroll further to 240 without duplicating sticky(true) event', async () => {
      await userEvent.click(scroll240Button)
      if (isJsdom) {
        scrollBox?.dispatchEvent(new Event('scroll'))
      }
      await waitFor(() => {
        expect(withClassSticky?.dataset.sticky).toBe('sticky')
        expect(withClassSticky?.dataset.stickyScroll).toBe('active')
        expect(withoutClassSticky?.dataset.sticky).toBe('sticky')
        expect(withoutClassSticky?.dataset.stickyScroll).toBe('active')
        expect(statusCard).toHaveTextContent('Count: 2 | Last: true')
      })
    })

    await step('Scroll back to 0 to reset both elements and emit sticky(false)', async () => {
      await userEvent.click(scroll0Button)
      if (isJsdom) {
        scrollBox?.dispatchEvent(new Event('scroll'))
      }
      await waitFor(() => {
        expect(withClassSticky?.dataset.sticky).toBe('none')
        expect(withClassSticky?.dataset.stickyScroll).toBe('zero')
        expect(withClassSticky).not.toHaveClass('test-sticky-active')

        expect(withoutClassSticky?.dataset.sticky).toBe('none')
        expect(withoutClassSticky?.dataset.stickyScroll).toBe('zero')

        expect(statusCard).toHaveTextContent('Count: 3 | Last: false')
      })
    })
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Варианты tag, объединение атрибутов и слот default',
  render: () => ({
    components: { D1MotionSticky },
    template: \`
        
        <div
          id="test-sticky-tags-scroll"
          class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--overflowAuto wiki-storybook-item--padding"
          style="height: 240px;"
        >
          <div style="height: 60px;">Spacer</div>
          <D1MotionSticky
            element-scroll="#test-sticky-tags-scroll"
            class="test-tag-default custom-merged-class"
            data-custom="default-div"
            style="position: sticky; top: 0;"
          >
            <span class="slot-marker">Default div slot</span>
          </D1MotionSticky>
          <D1MotionSticky
            tag="header"
            element-scroll="#test-sticky-tags-scroll"
            class="test-tag-header"
            data-custom="header-tag"
            style="position: sticky; top: 0;"
          >
            <span class="slot-marker">Header slot</span>
          </D1MotionSticky>
          <D1MotionSticky
            tag="section"
            element-scroll="#test-sticky-tags-scroll"
            class="test-tag-section"
            data-custom="section-tag"
            style="position: sticky; top: 0;"
          >
            <span class="slot-marker">Section slot</span>
          </D1MotionSticky>
          <D1MotionSticky
            tag="aside"
            element-scroll="#test-sticky-tags-scroll"
            class="test-tag-aside"
            data-custom="aside-tag"
            style="position: sticky; top: 0;"
          >
            <span class="slot-marker">Aside slot</span>
          </D1MotionSticky>
          <div style="height: 360px;">Bottom spacer</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const defaultElement = canvasElement.querySelector<HTMLElement>('.test-tag-default')
    const headerElement = canvasElement.querySelector<HTMLElement>('.test-tag-header')
    const sectionElement = canvasElement.querySelector<HTMLElement>('.test-tag-section')
    const asideElement = canvasElement.querySelector<HTMLElement>('.test-tag-aside')

    await expect(defaultElement?.tagName).toBe('DIV')
    await expect(defaultElement).toHaveClass('d1-motionSticky')
    await expect(defaultElement).toHaveClass('custom-merged-class')
    await expect(defaultElement).toHaveAttribute('data-custom', 'default-div')
    await expect(defaultElement?.querySelector('.slot-marker')).toHaveTextContent('Default div slot')

    await expect(headerElement?.tagName).toBe('HEADER')
    await expect(headerElement).toHaveAttribute('data-custom', 'header-tag')
    await expect(headerElement?.querySelector('.slot-marker')).toHaveTextContent('Header slot')

    await expect(sectionElement?.tagName).toBe('SECTION')
    await expect(sectionElement).toHaveAttribute('data-custom', 'section-tag')
    await expect(sectionElement?.querySelector('.slot-marker')).toHaveTextContent('Section slot')

    await expect(asideElement?.tagName).toBe('ASIDE')
    await expect(asideElement).toHaveAttribute('data-custom', 'aside-tag')
    await expect(asideElement?.querySelector('.slot-marker')).toHaveTextContent('Aside slot')

    const tagsScrollBox = canvasElement.querySelector<HTMLElement>('#test-sticky-tags-scroll')
    const isJsdom = typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom')
    if (isJsdom && tagsScrollBox && defaultElement && headerElement && sectionElement && asideElement) {
      tagsScrollBox.getBoundingClientRect = () => ({ top: 0, bottom: 240, left: 0, right: 400, width: 400, height: 240, x: 0, y: 0, toJSON: () => ({}) })
      for (const element of [defaultElement, headerElement, sectionElement, asideElement]) {
        element.getBoundingClientRect = () => ({ top: 60, bottom: 100, left: 0, right: 400, width: 400, height: 40, x: 0, y: 60, toJSON: () => ({}) })
      }
      tagsScrollBox.dispatchEvent(new Event('scroll'))
    }

    await waitFor(() => {
      expect(defaultElement?.dataset.sticky).toBe('none')
      expect(headerElement?.dataset.sticky).toBe('none')
      expect(sectionElement?.dataset.sticky).toBe('none')
      expect(asideElement?.dataset.sticky).toBe('none')
    })
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{z as a,$ as i,q as n,B as o,J as r,t};