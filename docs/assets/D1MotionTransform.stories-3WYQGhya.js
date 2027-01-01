import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as l,vi as h,yi as a}from"./iframe-iCmjGDZ9.js";import{t as m}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{i,n as c,r,t as u}from"./D1MotionTransform-DXA24dUJ.js";import{d,f,n as p,o,s,t as g}from"./wiki-DYkaeY2K.js";var _,v,y,b;function x(){return(x=e((()=>{g(),i(),_=[{name:`adaptive`,type:`string`,option:[`planeAlways`,`planeSm`,`planeMd`,`planeLg`,`planeXl`,`plane2xl`]},{name:`animationHeadPosition`,type:`string`,option:[`top`,`toBottom`]},{name:`animationShow`,type:`boolean`},{name:`ariaDescribedby`,type:`string`},{name:`ariaLabelledby`,type:`string`},{name:`autoClose`,type:`boolean`},{name:`clickOpen`,type:`boolean`},{name:`closeButton`,type:`boolean`},{name:`headingLevel`,type:`string`,option:[`1`,`2`,`3`,`4`,`5`,`6`]},{name:`iconClose`,type:`string`},{name:`ignore`,type:`string | HTMLElement`},{name:`ignoreSelector`,type:`string`},{name:`inDom`,type:`boolean`},{name:`modelOpen`,type:`boolean`},{name:`onUpdate:modelOpen`,type:`ModelUpdateHandler<boolean>`},{name:`onUpdate:open`,type:`ModelUpdateHandler<boolean>`},{name:`open`,type:`boolean`},{name:`roleBody`,type:`string`},{name:`roleHead`,type:`string`},{name:`section`,type:`boolean`},{name:`tagBody`,type:`string`},{name:`textClose`,type:`TextValue`}],v=[{name:`body`,description:`Body slot for content / Слот тела для содержимого`,properties:[{name:`props`,type:`(MotionTransformControlItem) | undefined`}]},{name:`head`,description:`Head slot for controls / Слот шапки для элементов управления`,properties:[{name:`props`,type:`(MotionTransformControlItem) | undefined`}]}],y=[{name:`transform`,description:`Event triggered on transformation completion / Событие, вызываемое при завершении трансформации`,properties:[{name:`event`,type:`Event | undefined`},{name:`options`,type:`MotionTransformEmitOptions`}]},{name:`transformLite`,description:`Lightweight transformation event / Облегченное событие трансформации`,properties:[{name:`options`,type:`MotionTransformEmitOptions`}]},{name:`update:modelOpen`,description:`Update model open event/ Событие обновления открытия модели`,properties:[{name:`value`,type:`boolean`}]},{name:`update:open`,description:`Update open event/ Событие обновления открытия`,properties:[{name:`value`,type:`boolean`}]}],b={component:`MotionTransform`,props:_,slots:v,events:y,defaults:r,wikiDesign:p}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,m)})))()}var w=t({MotionTransform:()=>k,MotionTransformAnimationHeadPosition:()=>A,MotionTransformCloseButton:()=>N,MotionTransformIgnore:()=>j,MotionTransformTestAdaptive:()=>F,MotionTransformTestClickAndAutoClose:()=>I,MotionTransformTestDomAndTagBody:()=>R,MotionTransformTestExposeAndEvents:()=>B,MotionTransformTestIgnoreTargets:()=>L,MotionTransformTestKeyboard:()=>V,MotionTransformTestModelOpen:()=>H,MotionTransformTestSection:()=>P,MotionTransformTestSlotsAndAria:()=>z,MotionTransformVModel:()=>M,__namedExportsOrder:()=>U,default:()=>O}),T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{h(),c(),C(),l(),a(),{expect:T,userEvent:E,waitFor:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/MotionTransform`,component:u,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:e=>({components:{D1MotionTransform:u},setup:()=>({args:e}),template:`
      <D1MotionTransform v-bind="args">
        <template #head>
          <div class="wiki-storybook-item--padding">
            <h3>MotionTransform Demo</h3>
            <p>Interactive demonstration of the MotionTransform system - a foundational utility for window-like behaviors and contextual UI interactions.</p>
          </div>
        </template>

        <template #body="{classes}">
          <div class="wiki-storybook-item--padding">
            <h4>Motion Transform System</h4>
            <p>MotionTransform provides the foundational motion and state management system that powers interactive UI components like windows, dropdowns, and contextual menus. It handles element transforms, animation states, and user interaction events with smooth animations.</p>

            <h4>Core Components</h4>
            <p>The motion system consists of specialized managers: State handles open/show/teleport flags, Element provides DOM helpers, Size manages CSS variables for animations, Event coordinates click handling, and Go offers programmatic control methods.</p>

            <h4>Developer Integration</h4>
            <p>MotionTransform is designed as a low-level utility for component developers. It provides APIs for managing UI behaviors while handling DOM manipulation and animation orchestration behind the scenes.</p>
            <div class="wiki-storybook-flex">
              <button :class="classes.close" class="wiki-storybook-button wiki-storybook-button--text">Cancel</button>
              <button class="wiki-storybook-button">Confirm</button>
            </div>
          </div>
        </template>
      </D1MotionTransform>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-motionTransform__head`);await T(t).toBeInTheDocument(),await T(t).toHaveAttribute(`aria-expanded`,`false`),await E.click(t),await D(async()=>{let e=document.querySelector(`.d1-motionTransform[data-open="open"]`);await T(e).toBeInTheDocument(),await T(t).toHaveAttribute(`aria-expanded`,`true`)});let n=document.querySelector(`.d1-motionTransform__body button`);await T(n).toBeInTheDocument(),await E.click(n),await D(async()=>{let e=document.querySelector(`.d1-motionTransform[data-open="open"]`);await T(e).toBeNull(),await T(t).toHaveAttribute(`aria-expanded`,`false`)})}},A={name:`Анимация позиции заголовка`,render:()=>({components:{D1MotionTransform:u},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1MotionTransform animationHeadPosition="top">
            <template #head>
              <div class="wiki-storybook-item--padding">
                <h4>animationHeadPosition: top</h4>
                <p>Click to open — Head stays at the top during transition</p>
              </div>
            </template>
            <template #body>
              <div class="wiki-storybook-item--padding">
                <h5>Top Position Animation</h5>
                <p>With <code>animationHeadPosition="top"</code>, the head element maintains its position at the top of the container throughout the entire show/hide animation sequence.</p>
                <p>This behavior is ideal for interfaces where the header serves as a stable reference point, such as dropdown menus, navigation panels, or content that expands downward from a fixed trigger.</p>
                <p>The animation creates a smooth vertical expansion effect while keeping the header visually anchored, providing users with a clear understanding of the content's origin point.</p>
                <ul>
                  <li>Header remains stationary during animation</li>
                  <li>Content expands/collapses below the header</li>
                  <li>Provides stable visual reference point</li>
                  <li>Best for downward-expanding interfaces</li>
                </ul>
              </div>
            </template>
          </D1MotionTransform>

          <D1MotionTransform animationHeadPosition="toBottom">
            <template #head>
              <div class="wiki-storybook-item--padding">
                <h4>animationHeadPosition: toBottom</h4>
                <p>Click to open — Head moves toward the bottom with content</p>
              </div>
            </template>
            <template #body>
              <div class="wiki-storybook-item--padding">
                <h5>Bottom Movement Animation</h5>
                <p>When using <code>animationHeadPosition="toBottom"</code>, the head element travels together with the content during the animation, creating a unified motion experience.</p>
                <p>This approach is particularly effective for accordion-style interfaces, collapsible sections, or any scenario where the header and content should move as a cohesive unit.</p>
                <p>The animation provides a more dynamic feeling, as both header and content participate in the motion, creating a sense of the entire section expanding or contracting as one entity.</p>
                <ul>
                  <li>Header and content move together</li>
                  <li>Creates unified motion experience</li>
                  <li>Ideal for accordion-style interfaces</li>
                  <li>Provides cohesive visual feedback</li>
                </ul>
              </div>
            </template>
          </D1MotionTransform>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-motionTransform`),n=e.querySelectorAll(`.d1-motionTransform__head`);await T(t.length).toBe(2),await T(t[0]).toHaveClass(`d1-motionTransform--animationHeadPosition--top`),await T(t[1]).toHaveClass(`d1-motionTransform--animationHeadPosition--toBottom`),await E.click(n[0]),await D(async()=>{await T(t[0]).toHaveAttribute(`data-open`,`open`)}),await E.keyboard(`{Escape}`),await D(async()=>{await T(t[0]).toHaveAttribute(`data-open`,`none`)}),await E.click(n[1]),await D(async()=>{await T(t[1]).toHaveAttribute(`data-open`,`open`)}),await E.keyboard(`{Escape}`),await D(async()=>{await T(t[1]).toHaveAttribute(`data-open`,`none`)})}},j={name:`Зоны игнорирования`,render:()=>({components:{D1MotionTransform:u},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1MotionTransform ignoreSelector=".mt-ignore">
            <template #head>
              <div class="wiki-storybook-item--padding">
                <h4>Ignore zones behavior</h4>
                <p>This text acts as the trigger that opens the content area</p>
              </div>
            </template>
            <template #body>
              <div class="wiki-storybook-item--padding">
                <p>Clicks on elements matching <code>.mt-ignore</code> are not treated as outside and won’t trigger auto close.</p>
                <p>This is useful for trigger buttons, helper controls, and nested interactive areas that must remain active without closing the window.</p>
                <p>Try it: click any button with <code>.mt-ignore</code> outside or inside — the window stays open; clicks on other outside areas will close it.</p>
                <p>Use <code>ignore</code> when you have a concrete DOM element, and <code>ignoreSelector</code> when zones are multiple or dynamic.</p>
                <p>Keep selectors specific to avoid accidental matches and unintended auto‑close blocking.</p>
                <ul>
                  <li>Pattern: a trigger with class <code>.mt-ignore</code> outside and inside the window</li>
                  <li>Expectation: clicks on the trigger are ignored by outside‑check logic, the window doesn’t close</li>
                </ul>
              </div>
            </template>
          </D1MotionTransform>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding mt-ignore">
            <h5>External ignore zone</h5>
            <p>This area has class <code>.mt-ignore</code> and demonstrates how clicks here won't close the window below.</p>
            <button class="wiki-storybook-button">Ignored button</button>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--padding outside-close-target">
            <span>Outside close target</span>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-motionTransform`),n=e.querySelector(`.d1-motionTransform__head`),l=e.querySelector(`.mt-ignore .wiki-storybook-button`),h=e.querySelector(`.outside-close-target`);await E.click(n),await D(async()=>{await T(t).toHaveAttribute(`data-open`,`open`)}),await E.click(l),await T(t).toHaveAttribute(`data-open`,`open`),await E.click(h),await D(async()=>{await T(t).toHaveAttribute(`data-open`,`none`)})}},M={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1MotionTransform:u},setup(){return{open:n(!1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="open = !open">Toggle ({{ open }})</button>
          </div>
          
          <D1MotionTransform v-model:open="open">
            <template #head>
              <div class="wiki-storybook-item--padding">
                <h4>v-model controlled</h4>
                <p>This component's visibility is controlled by an external ref via v-model:open.</p>
              </div>
            </template>
            <template #body>
              <div class="wiki-storybook-item--padding">
                <p class="vmodel-status">Content is {{ open ? 'visible' : 'hidden' }}</p>
                <p>Using <code>v-model:open</code> provides a clean and declarative way to manage the component's state from the parent. It simplifies the logic by removing the need for manual event handling (<code>@update:open</code>) and prop binding (<code>:open</code>).</p>
                <p>This two-way binding is ideal for scenarios where the parent component needs to know about and control the visibility of the MotionTransform component, such as in complex forms or coordinated UI interactions.</p>
              </div>
            </template>
          </D1MotionTransform>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.wiki-storybook-button`),n=e.querySelector(`.d1-motionTransform`);await T(n).toHaveAttribute(`data-open`,`none`),await E.click(t),await D(async()=>{await T(n).toHaveAttribute(`data-open`,`open`),await T(t).toHaveTextContent(`Toggle (true)`)}),await E.click(t),await D(async()=>{await T(n).toHaveAttribute(`data-open`,`none`),await T(t).toHaveTextContent(`Toggle (false)`)})}},N={name:`Кнопка закрытия (полный экран)`,render:()=>({components:{D1MotionTransform:u},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1MotionTransform close-button adaptive="plane2xl">
            <template #head>
              <div class="wiki-storybook-item--padding">
                <h4>Open fullscreen</h4>
              </div>
            </template>
            <template #body>
              <div class="wiki-storybook-item--padding">
                <p>The close button is shown while the component is open fullscreen (window narrower than the 2xl breakpoint).</p>
              </div>
            </template>
          </D1MotionTransform>
        </div>
      
    `})},P={name:`Тест: Режим секции (section)`,render:()=>({components:{D1MotionTransform:u},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1MotionTransform :section="true">
            <template #head>
              <div class="wiki-storybook-item--padding">Section Persistent Header</div>
            </template>
            <template #body>
              <div class="wiki-storybook-item--padding">Section expandable body content</div>
            </template>
          </D1MotionTransform>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-motionTransform`),n=e.querySelector(`.d1-motionTransform__head`);await T(t).toHaveClass(`d1-motionTransform--section`),await E.click(n),await D(async()=>{await T(t).toHaveAttribute(`data-open`,`open`),await T(e.querySelector(`.d1-motionTransform__body`)).toBeInTheDocument();let l=getComputedStyle(n);await T(l.visibility).toBe(`visible`),await T(l.opacity).toBe(`1`)}),await E.click(n),await D(async()=>{await T(t).toHaveAttribute(`data-open`,`none`)})}},F={name:`Тест: Адаптивные режимы`,render:()=>({components:{D1MotionTransform:u},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1MotionTransform>
            <template #head><div>default</div></template>
            <template #body><div>Body default</div></template>
          </D1MotionTransform>
          <D1MotionTransform adaptive="planeAlways">
            <template #head><div>planeAlways</div></template>
            <template #body><div>Body planeAlways</div></template>
          </D1MotionTransform>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-motionTransform`);await T(t.length).toBe(2),await T(t[0]).not.toHaveClass(`d1-motionTransform--adaptive--planeAlways`),await T(t[1]).toHaveClass(`d1-motionTransform--adaptive--planeAlways`)}},I={name:`Тест: clickOpen и autoClose`,render:()=>({components:{D1MotionTransform:u},setup(){return{externalOpen:n(!1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <button class="wiki-storybook-button test-external-toggle" @click="externalOpen = !externalOpen">External Toggle</button>
          <D1MotionTransform v-model:open="externalOpen" :click-open="false">
            <template #head><div class="test-click-disabled-head">Click disabled head</div></template>
            <template #body><div>Opened externally</div></template>
          </D1MotionTransform>

          <D1MotionTransform :auto-close="false">
            <template #head><div class="test-autoclose-disabled-head">Auto close disabled head</div></template>
            <template #body="{ classes }">
              <div>
                <span>Body with manual close</span>
                <button :class="classes.close" class="wiki-storybook-button test-manual-close">Close</button>
              </div>
            </template>
          </D1MotionTransform>

          <div class="wiki-storybook-item--padding test-outside-area">Outside Area</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-motionTransform`),n=e.querySelector(`.test-external-toggle`),l=e.querySelector(`.test-click-disabled-head`),h=e.querySelector(`.test-autoclose-disabled-head`),a=e.querySelector(`.test-outside-area`);await E.click(l),await T(t[0]).toHaveAttribute(`data-open`,`none`),await E.click(n),await D(async()=>{await T(t[0]).toHaveAttribute(`data-open`,`open`)}),await E.click(n),await D(async()=>{await T(t[0]).toHaveAttribute(`data-open`,`none`)}),await E.click(h),await D(async()=>{await T(t[1]).toHaveAttribute(`data-open`,`open`)}),await E.click(a),await T(t[1]).toHaveAttribute(`data-open`,`open`);let m=e.querySelector(`.test-manual-close`);await E.click(m),await D(async()=>{await T(t[1]).toHaveAttribute(`data-open`,`none`)})}},L={name:`Тест: ignore по HTMLElement Ref и ID-селектору`,render:()=>({components:{D1MotionTransform:u},setup(){return{ignoredElement:n()}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div id="test-mt-ignore-id" class="wiki-storybook-item--padding">
            <button class="wiki-storybook-button test-ignore-id-btn">Ignored by ID Selector</button>
          </div>
          <div id="test-mt-ignore-ref" ref="ignoredElement" class="wiki-storybook-item--padding">
            <button class="wiki-storybook-button test-ignore-ref-btn">Ignored by Element Ref</button>
          </div>
          <div class="wiki-storybook-item--padding test-ignore-outside">Outside Close</div>

          <D1MotionTransform ignore="#test-mt-ignore-id">
            <template #head><div class="test-ignore-id-head">Ignore by #ID</div></template>
            <template #body><div>Body ID ignore</div></template>
          </D1MotionTransform>

          <D1MotionTransform :ignore="ignoredElement">
            <template #head><div class="test-ignore-ref-head">Ignore by Ref</div></template>
            <template #body><div>Body Ref ignore</div></template>
          </D1MotionTransform>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-motionTransform`),n=e.querySelector(`.test-ignore-id-head`),l=e.querySelector(`.test-ignore-ref-head`),h=e.querySelector(`.test-ignore-id-btn`),a=e.querySelector(`.test-ignore-ref-btn`),m=e.querySelector(`.test-ignore-outside`);await E.click(n),await D(async()=>{await T(t[0]).toHaveAttribute(`data-open`,`open`)}),await E.click(h),await T(t[0]).toHaveAttribute(`data-open`,`open`),await E.click(m),await D(async()=>{await T(t[0]).toHaveAttribute(`data-open`,`none`)}),await E.click(l),await D(async()=>{await T(t[1]).toHaveAttribute(`data-open`,`open`)}),await E.click(a),await T(t[1]).toHaveAttribute(`data-open`,`open`),await E.click(m),await D(async()=>{await T(t[1]).toHaveAttribute(`data-open`,`none`)})}},R={name:`Тест: inDom, animationShow, tagBody и начальное открытие`,render:()=>({components:{D1MotionTransform:u},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1MotionTransform :in-dom="true" tag-body="article">
            <template #head><div class="test-indom-head">In-DOM Article Head</div></template>
            <template #body><div>Preserved Article Body</div></template>
          </D1MotionTransform>

          <D1MotionTransform :animation-show="false" :open="true" :auto-close="false">
            <template #head><div>Instant Initial Open</div></template>
            <template #body="{ classes }">
              <div>
                <span>Initially open body</span>
                <button :class="classes.close" class="wiki-storybook-button test-instant-close">Close Instant</button>
              </div>
            </template>
          </D1MotionTransform>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-motionTransform`),n=t[0].querySelector(`.d1-motionTransform__body`);await T(t[0]).toHaveAttribute(`data-open`,`none`),await T(n).toBeInTheDocument(),await T(n?.tagName).toBe(`ARTICLE`),await D(async()=>{await T(t[1]).toHaveAttribute(`data-open`,`open`)});let l=e.querySelector(`.test-instant-close`);await E.click(l),await D(async()=>{await T(t[1]).toHaveAttribute(`data-open`,`none`)})}},z={name:`Тест: Слотовые свойства и ARIA-атрибуты`,render:()=>({components:{D1MotionTransform:u},template:`
        
        <div class="wiki-storybook-flex-column">
          <span id="test-mt-aria-label">Custom ARIA Label</span>
          <span id="test-mt-aria-desc">Custom ARIA Description</span>

          <D1MotionTransform
            aria-labelledby="test-mt-aria-label"
            aria-describedby="test-mt-aria-desc"
          >
            <template #head="{ isOpen, isShow, classes, idControl, idBody }">
              <div class="wiki-storybook-flex">
                <span class="test-slot-trigger">Head {{ isOpen }} {{ isShow }} {{ idControl }} {{ idBody }}</span>
                <span :class="classes.none" class="test-slot-none">Ignored Trigger</span>
              </div>
            </template>
            <template #body="{ classes }">
              <div>
                <span :class="classes.noneGlobal" class="test-slot-none-global">Global Non-closing Span</span>
                <button :class="classes.close" class="wiki-storybook-button test-slot-close">Close via slot</button>
              </div>
            </template>
          </D1MotionTransform>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-motionTransform`),n=e.querySelector(`.test-slot-trigger`),l=e.querySelector(`.test-slot-none`);await E.click(l),await T(t).toHaveAttribute(`data-open`,`none`),await E.click(n),await D(async()=>{await T(t).toHaveAttribute(`data-open`,`open`);let n=e.querySelector(`.d1-motionTransform__body`);await T(n).toHaveAttribute(`role`,`region`),await T(n).toHaveAttribute(`aria-labelledby`,`test-mt-aria-label`),await T(n).toHaveAttribute(`aria-describedby`,`test-mt-aria-desc`)});let h=e.querySelector(`.test-slot-close`);await E.click(h),await D(async()=>{await T(t).toHaveAttribute(`data-open`,`none`)})}},B={name:`Тест: Программное управление (expose) и события`,render:()=>({components:{D1MotionTransform:u},setup(){let e=n(),t=n(``),l=n(``);return{motionTransformElement:e,lastEventType:t,lastEventOpen:l,onTransform:(e,n)=>{t.value=`transform:`+n.type},onTransformLite:e=>{l.value=String(e.open)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-btn-to-open" @click="motionTransformElement?.toOpen()">toOpen</button>
            <button class="wiki-storybook-button test-btn-to-close" @click="motionTransformElement?.toClose()">toClose</button>
            <button class="wiki-storybook-button test-btn-set-true" @click="motionTransformElement?.setOpen(true)">setOpenTrue</button>
            <button class="wiki-storybook-button test-btn-set-false" @click="motionTransformElement?.setOpen(false)">setOpenFalse</button>
            <button class="wiki-storybook-button test-btn-toggle" @click="motionTransformElement?.toggle()">toggle</button>
          </div>
          <div class="test-events-output">{{ lastEventType }}|{{ lastEventOpen }}|{{ motionTransformElement?.getOpen() }}|{{ motionTransformElement?.isShow() }}</div>

          <D1MotionTransform
            ref="motionTransformElement"
            @transform="onTransform"
            @transform-lite="onTransformLite"
          >
            <template #head><div>Expose and Events Target</div></template>
            <template #body><div>Body controlled by expose API</div></template>
          </D1MotionTransform>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-motionTransform`),n=e.querySelector(`.test-events-output`);await E.click(e.querySelector(`.test-btn-to-open`)),await D(async()=>{await T(t).toHaveAttribute(`data-open`,`open`),await T(n).toHaveTextContent(`|true|true`)}),await E.click(e.querySelector(`.test-btn-to-close`)),await D(async()=>{await T(t).toHaveAttribute(`data-open`,`none`),await T(n).toHaveTextContent(`|false|false`)}),await E.click(e.querySelector(`.test-btn-set-true`)),await D(async()=>{await T(t).toHaveAttribute(`data-open`,`open`)}),await E.click(e.querySelector(`.test-btn-set-false`)),await D(async()=>{await T(t).toHaveAttribute(`data-open`,`none`)}),await E.click(e.querySelector(`.test-btn-toggle`)),await D(async()=>{await T(t).toHaveAttribute(`data-open`,`open`)}),await E.click(e.querySelector(`.test-btn-toggle`)),await D(async()=>{await T(t).toHaveAttribute(`data-open`,`none`)});let l=e.querySelector(`.d1-motionTransform__head`);await E.click(l),await D(async()=>{await T(n).toHaveTextContent(`transform:head|true`)}),await E.keyboard(`{Escape}`),await D(async()=>{await T(t).toHaveAttribute(`data-open`,`none`)})}},V={name:`Тест: Доступность с клавиатуры`,render:()=>({components:{D1MotionTransform:u},template:`
        
        <D1MotionTransform>
          <template #head><div class="wiki-storybook-item--padding">Keyboard focusable header</div></template>
          <template #body><div class="wiki-storybook-item--padding">Opened via Enter, closes via Escape</div></template>
        </D1MotionTransform>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-motionTransform`),n=e.querySelector(`.d1-motionTransform__head`);await T(n).toHaveAttribute(`tabindex`,`0`),await T(n).toHaveAttribute(`role`,`button`),await T(n).toHaveAttribute(`aria-controls`),n.focus(),await E.keyboard(`{Enter}`),await D(async()=>{await T(t).toHaveAttribute(`data-open`,`open`),await T(n).toHaveAttribute(`aria-expanded`,`true`)}),await E.keyboard(`{Escape}`),await D(async()=>{await T(t).toHaveAttribute(`data-open`,`none`),await T(n).toHaveAttribute(`aria-expanded`,`false`)}),n.focus(),await E.keyboard(` `),await D(async()=>{await T(t).toHaveAttribute(`data-open`,`open`),await T(n).toHaveAttribute(`aria-expanded`,`true`)}),await E.keyboard(`{Escape}`),await D(async()=>{await T(t).toHaveAttribute(`data-open`,`none`)})}},H={name:`Тест: Привязка v-model:model-open`,render:()=>({components:{D1MotionTransform:u},setup(){return{modelOpen:n(!1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-btn-model-open" @click="modelOpen = !modelOpen">Toggle ({{ modelOpen }})</button>
          </div>
          <D1MotionTransform v-model:model-open="modelOpen">
            <template #head><div class="wiki-storybook-item--padding">v-model:model-open target</div></template>
            <template #body><div class="wiki-storybook-item--padding">Controlled by modelOpen</div></template>
          </D1MotionTransform>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.test-btn-model-open`),n=e.querySelector(`.d1-motionTransform`);await T(n).toHaveAttribute(`data-open`,`none`),await E.click(t),await D(async()=>{await T(n).toHaveAttribute(`data-open`,`open`),await T(t).toHaveTextContent(`Toggle (true)`)}),await E.click(t),await D(async()=>{await T(n).toHaveAttribute(`data-open`,`none`),await T(t).toHaveTextContent(`Toggle (false)`)})}},U=[`MotionTransform`,`MotionTransformAnimationHeadPosition`,`MotionTransformIgnore`,`MotionTransformVModel`,`MotionTransformCloseButton`,`MotionTransformTestSection`,`MotionTransformTestAdaptive`,`MotionTransformTestClickAndAutoClose`,`MotionTransformTestIgnoreTargets`,`MotionTransformTestDomAndTagBody`,`MotionTransformTestSlotsAndAria`,`MotionTransformTestExposeAndEvents`,`MotionTransformTestKeyboard`,`MotionTransformTestModelOpen`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MotionTransform },
    setup: () => ({ args }),
    template: \`
      <D1MotionTransform v-bind="args">
        <template #head>
          <div class="wiki-storybook-item--padding">
            <h3>MotionTransform Demo</h3>
            <p>Interactive demonstration of the MotionTransform system - a foundational utility for window-like behaviors and contextual UI interactions.</p>
          </div>
        </template>

        <template #body="{classes}">
          <div class="wiki-storybook-item--padding">
            <h4>Motion Transform System</h4>
            <p>MotionTransform provides the foundational motion and state management system that powers interactive UI components like windows, dropdowns, and contextual menus. It handles element transforms, animation states, and user interaction events with smooth animations.</p>

            <h4>Core Components</h4>
            <p>The motion system consists of specialized managers: State handles open/show/teleport flags, Element provides DOM helpers, Size manages CSS variables for animations, Event coordinates click handling, and Go offers programmatic control methods.</p>

            <h4>Developer Integration</h4>
            <p>MotionTransform is designed as a low-level utility for component developers. It provides APIs for managing UI behaviors while handling DOM manipulation and animation orchestration behind the scenes.</p>
            <div class="wiki-storybook-flex">
              <button :class="classes.close" class="wiki-storybook-button wiki-storybook-button--text">Cancel</button>
              <button class="wiki-storybook-button">Confirm</button>
            </div>
          </div>
        </template>
      </D1MotionTransform>
    \`
  }),
  play: async ({ canvasElement }) => {
    const head = canvasElement.querySelector<HTMLElement>('.d1-motionTransform__head')
    await expect(head).toBeInTheDocument()
    await expect(head).toHaveAttribute('aria-expanded', 'false')

    await userEvent.click(head!)
    await waitFor(async () => {
      const root = document.querySelector<HTMLElement>('.d1-motionTransform[data-open="open"]')
      await expect(root).toBeInTheDocument()
      await expect(head).toHaveAttribute('aria-expanded', 'true')
    })

    const closeButton = document.querySelector<HTMLButtonElement>('.d1-motionTransform__body button')
    await expect(closeButton).toBeInTheDocument()
    await userEvent.click(closeButton!)
    await waitFor(async () => {
      const root = document.querySelector<HTMLElement>('.d1-motionTransform[data-open="open"]')
      await expect(root).toBeNull()
      await expect(head).toHaveAttribute('aria-expanded', 'false')
    })
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Анимация позиции заголовка',
  render: () => ({
    components: { D1MotionTransform },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1MotionTransform animationHeadPosition="top">
            <template #head>
              <div class="wiki-storybook-item--padding">
                <h4>animationHeadPosition: top</h4>
                <p>Click to open — Head stays at the top during transition</p>
              </div>
            </template>
            <template #body>
              <div class="wiki-storybook-item--padding">
                <h5>Top Position Animation</h5>
                <p>With <code>animationHeadPosition="top"</code>, the head element maintains its position at the top of the container throughout the entire show/hide animation sequence.</p>
                <p>This behavior is ideal for interfaces where the header serves as a stable reference point, such as dropdown menus, navigation panels, or content that expands downward from a fixed trigger.</p>
                <p>The animation creates a smooth vertical expansion effect while keeping the header visually anchored, providing users with a clear understanding of the content's origin point.</p>
                <ul>
                  <li>Header remains stationary during animation</li>
                  <li>Content expands/collapses below the header</li>
                  <li>Provides stable visual reference point</li>
                  <li>Best for downward-expanding interfaces</li>
                </ul>
              </div>
            </template>
          </D1MotionTransform>

          <D1MotionTransform animationHeadPosition="toBottom">
            <template #head>
              <div class="wiki-storybook-item--padding">
                <h4>animationHeadPosition: toBottom</h4>
                <p>Click to open — Head moves toward the bottom with content</p>
              </div>
            </template>
            <template #body>
              <div class="wiki-storybook-item--padding">
                <h5>Bottom Movement Animation</h5>
                <p>When using <code>animationHeadPosition="toBottom"</code>, the head element travels together with the content during the animation, creating a unified motion experience.</p>
                <p>This approach is particularly effective for accordion-style interfaces, collapsible sections, or any scenario where the header and content should move as a cohesive unit.</p>
                <p>The animation provides a more dynamic feeling, as both header and content participate in the motion, creating a sense of the entire section expanding or contracting as one entity.</p>
                <ul>
                  <li>Header and content move together</li>
                  <li>Creates unified motion experience</li>
                  <li>Ideal for accordion-style interfaces</li>
                  <li>Provides cohesive visual feedback</li>
                </ul>
              </div>
            </template>
          </D1MotionTransform>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const roots = canvasElement.querySelectorAll<HTMLElement>('.d1-motionTransform')
    const heads = canvasElement.querySelectorAll<HTMLElement>('.d1-motionTransform__head')
    await expect(roots.length).toBe(2)
    await expect(roots[0]).toHaveClass('d1-motionTransform--animationHeadPosition--top')
    await expect(roots[1]).toHaveClass('d1-motionTransform--animationHeadPosition--toBottom')

    await userEvent.click(heads[0])
    await waitFor(async () => {
      await expect(roots[0]).toHaveAttribute('data-open', 'open')
    })

    await userEvent.keyboard('{Escape}')
    await waitFor(async () => {
      await expect(roots[0]).toHaveAttribute('data-open', 'none')
    })

    await userEvent.click(heads[1])
    await waitFor(async () => {
      await expect(roots[1]).toHaveAttribute('data-open', 'open')
    })

    await userEvent.keyboard('{Escape}')
    await waitFor(async () => {
      await expect(roots[1]).toHaveAttribute('data-open', 'none')
    })
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Зоны игнорирования',
  render: () => ({
    components: { D1MotionTransform },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1MotionTransform ignoreSelector=".mt-ignore">
            <template #head>
              <div class="wiki-storybook-item--padding">
                <h4>Ignore zones behavior</h4>
                <p>This text acts as the trigger that opens the content area</p>
              </div>
            </template>
            <template #body>
              <div class="wiki-storybook-item--padding">
                <p>Clicks on elements matching <code>.mt-ignore</code> are not treated as outside and won’t trigger auto close.</p>
                <p>This is useful for trigger buttons, helper controls, and nested interactive areas that must remain active without closing the window.</p>
                <p>Try it: click any button with <code>.mt-ignore</code> outside or inside — the window stays open; clicks on other outside areas will close it.</p>
                <p>Use <code>ignore</code> when you have a concrete DOM element, and <code>ignoreSelector</code> when zones are multiple or dynamic.</p>
                <p>Keep selectors specific to avoid accidental matches and unintended auto‑close blocking.</p>
                <ul>
                  <li>Pattern: a trigger with class <code>.mt-ignore</code> outside and inside the window</li>
                  <li>Expectation: clicks on the trigger are ignored by outside‑check logic, the window doesn’t close</li>
                </ul>
              </div>
            </template>
          </D1MotionTransform>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding mt-ignore">
            <h5>External ignore zone</h5>
            <p>This area has class <code>.mt-ignore</code> and demonstrates how clicks here won't close the window below.</p>
            <button class="wiki-storybook-button">Ignored button</button>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--padding outside-close-target">
            <span>Outside close target</span>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector<HTMLElement>('.d1-motionTransform')
    const head = canvasElement.querySelector<HTMLElement>('.d1-motionTransform__head')
    const ignoredButton = canvasElement.querySelector<HTMLButtonElement>('.mt-ignore .wiki-storybook-button')
    const outsideTarget = canvasElement.querySelector<HTMLElement>('.outside-close-target')

    await userEvent.click(head!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'open')
    })

    await userEvent.click(ignoredButton!)
    await expect(root).toHaveAttribute('data-open', 'open')

    await userEvent.click(outsideTarget!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'none')
    })
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1MotionTransform },
    setup() {
      const open: Ref<boolean> = ref(false)

      return {
        open
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="open = !open">Toggle ({{ open }})</button>
          </div>
          
          <D1MotionTransform v-model:open="open">
            <template #head>
              <div class="wiki-storybook-item--padding">
                <h4>v-model controlled</h4>
                <p>This component's visibility is controlled by an external ref via v-model:open.</p>
              </div>
            </template>
            <template #body>
              <div class="wiki-storybook-item--padding">
                <p class="vmodel-status">Content is {{ open ? 'visible' : 'hidden' }}</p>
                <p>Using <code>v-model:open</code> provides a clean and declarative way to manage the component's state from the parent. It simplifies the logic by removing the need for manual event handling (<code>@update:open</code>) and prop binding (<code>:open</code>).</p>
                <p>This two-way binding is ideal for scenarios where the parent component needs to know about and control the visibility of the MotionTransform component, such as in complex forms or coordinated UI interactions.</p>
              </div>
            </template>
          </D1MotionTransform>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const toggleButton = canvasElement.querySelector<HTMLButtonElement>('.wiki-storybook-button')
    const root = canvasElement.querySelector<HTMLElement>('.d1-motionTransform')

    await expect(root).toHaveAttribute('data-open', 'none')
    await userEvent.click(toggleButton!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'open')
      await expect(toggleButton).toHaveTextContent('Toggle (true)')
    })

    await userEvent.click(toggleButton!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'none')
      await expect(toggleButton).toHaveTextContent('Toggle (false)')
    })
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Кнопка закрытия (полный экран)',
  render: () => ({
    components: { D1MotionTransform },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1MotionTransform close-button adaptive="plane2xl">
            <template #head>
              <div class="wiki-storybook-item--padding">
                <h4>Open fullscreen</h4>
              </div>
            </template>
            <template #body>
              <div class="wiki-storybook-item--padding">
                <p>The close button is shown while the component is open fullscreen (window narrower than the 2xl breakpoint).</p>
              </div>
            </template>
          </D1MotionTransform>
        </div>
      
    \`
  })
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Режим секции (section)',
  render: () => ({
    components: { D1MotionTransform },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1MotionTransform :section="true">
            <template #head>
              <div class="wiki-storybook-item--padding">Section Persistent Header</div>
            </template>
            <template #body>
              <div class="wiki-storybook-item--padding">Section expandable body content</div>
            </template>
          </D1MotionTransform>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector<HTMLElement>('.d1-motionTransform')
    const head = canvasElement.querySelector<HTMLElement>('.d1-motionTransform__head')
    await expect(root).toHaveClass('d1-motionTransform--section')

    await userEvent.click(head!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'open')
      await expect(canvasElement.querySelector('.d1-motionTransform__body')).toBeInTheDocument()
      const style = getComputedStyle(head!)
      await expect(style.visibility).toBe('visible')
      await expect(style.opacity).toBe('1')
    })

    await userEvent.click(head!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'none')
    })
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Адаптивные режимы',
  render: () => ({
    components: { D1MotionTransform },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1MotionTransform>
            <template #head><div>default</div></template>
            <template #body><div>Body default</div></template>
          </D1MotionTransform>
          <D1MotionTransform adaptive="planeAlways">
            <template #head><div>planeAlways</div></template>
            <template #body><div>Body planeAlways</div></template>
          </D1MotionTransform>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const roots = canvasElement.querySelectorAll<HTMLElement>('.d1-motionTransform')
    await expect(roots.length).toBe(2)
    await expect(roots[0]).not.toHaveClass('d1-motionTransform--adaptive--planeAlways')
    await expect(roots[1]).toHaveClass('d1-motionTransform--adaptive--planeAlways')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: clickOpen и autoClose',
  render: () => ({
    components: { D1MotionTransform },
    setup() {
      const externalOpen: Ref<boolean> = ref(false)

      return {
        externalOpen
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <button class="wiki-storybook-button test-external-toggle" @click="externalOpen = !externalOpen">External Toggle</button>
          <D1MotionTransform v-model:open="externalOpen" :click-open="false">
            <template #head><div class="test-click-disabled-head">Click disabled head</div></template>
            <template #body><div>Opened externally</div></template>
          </D1MotionTransform>

          <D1MotionTransform :auto-close="false">
            <template #head><div class="test-autoclose-disabled-head">Auto close disabled head</div></template>
            <template #body="{ classes }">
              <div>
                <span>Body with manual close</span>
                <button :class="classes.close" class="wiki-storybook-button test-manual-close">Close</button>
              </div>
            </template>
          </D1MotionTransform>

          <div class="wiki-storybook-item--padding test-outside-area">Outside Area</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const roots = canvasElement.querySelectorAll<HTMLElement>('.d1-motionTransform')
    const externalButton = canvasElement.querySelector<HTMLButtonElement>('.test-external-toggle')
    const clickDisabledHead = canvasElement.querySelector<HTMLElement>('.test-click-disabled-head')
    const autoCloseHead = canvasElement.querySelector<HTMLElement>('.test-autoclose-disabled-head')
    const outsideArea = canvasElement.querySelector<HTMLElement>('.test-outside-area')

    await userEvent.click(clickDisabledHead!)
    await expect(roots[0]).toHaveAttribute('data-open', 'none')

    await userEvent.click(externalButton!)
    await waitFor(async () => {
      await expect(roots[0]).toHaveAttribute('data-open', 'open')
    })

    await userEvent.click(externalButton!)
    await waitFor(async () => {
      await expect(roots[0]).toHaveAttribute('data-open', 'none')
    })

    await userEvent.click(autoCloseHead!)
    await waitFor(async () => {
      await expect(roots[1]).toHaveAttribute('data-open', 'open')
    })

    await userEvent.click(outsideArea!)
    await expect(roots[1]).toHaveAttribute('data-open', 'open')

    const closeButton = canvasElement.querySelector<HTMLButtonElement>('.test-manual-close')
    await userEvent.click(closeButton!)
    await waitFor(async () => {
      await expect(roots[1]).toHaveAttribute('data-open', 'none')
    })
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: ignore по HTMLElement Ref и ID-селектору',
  render: () => ({
    components: { D1MotionTransform },
    setup() {
      const ignoredElement: Ref<HTMLElement | undefined> = ref()

      return {
        ignoredElement
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div id="test-mt-ignore-id" class="wiki-storybook-item--padding">
            <button class="wiki-storybook-button test-ignore-id-btn">Ignored by ID Selector</button>
          </div>
          <div id="test-mt-ignore-ref" ref="ignoredElement" class="wiki-storybook-item--padding">
            <button class="wiki-storybook-button test-ignore-ref-btn">Ignored by Element Ref</button>
          </div>
          <div class="wiki-storybook-item--padding test-ignore-outside">Outside Close</div>

          <D1MotionTransform ignore="#test-mt-ignore-id">
            <template #head><div class="test-ignore-id-head">Ignore by #ID</div></template>
            <template #body><div>Body ID ignore</div></template>
          </D1MotionTransform>

          <D1MotionTransform :ignore="ignoredElement">
            <template #head><div class="test-ignore-ref-head">Ignore by Ref</div></template>
            <template #body><div>Body Ref ignore</div></template>
          </D1MotionTransform>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const roots = canvasElement.querySelectorAll<HTMLElement>('.d1-motionTransform')
    const idHead = canvasElement.querySelector<HTMLElement>('.test-ignore-id-head')
    const refHead = canvasElement.querySelector<HTMLElement>('.test-ignore-ref-head')
    const idButton = canvasElement.querySelector<HTMLButtonElement>('.test-ignore-id-btn')
    const refButton = canvasElement.querySelector<HTMLButtonElement>('.test-ignore-ref-btn')
    const outsideTarget = canvasElement.querySelector<HTMLElement>('.test-ignore-outside')

    await userEvent.click(idHead!)
    await waitFor(async () => {
      await expect(roots[0]).toHaveAttribute('data-open', 'open')
    })
    await userEvent.click(idButton!)
    await expect(roots[0]).toHaveAttribute('data-open', 'open')
    await userEvent.click(outsideTarget!)
    await waitFor(async () => {
      await expect(roots[0]).toHaveAttribute('data-open', 'none')
    })

    await userEvent.click(refHead!)
    await waitFor(async () => {
      await expect(roots[1]).toHaveAttribute('data-open', 'open')
    })
    await userEvent.click(refButton!)
    await expect(roots[1]).toHaveAttribute('data-open', 'open')
    await userEvent.click(outsideTarget!)
    await waitFor(async () => {
      await expect(roots[1]).toHaveAttribute('data-open', 'none')
    })
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Тест: inDom, animationShow, tagBody и начальное открытие',
  render: () => ({
    components: { D1MotionTransform },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1MotionTransform :in-dom="true" tag-body="article">
            <template #head><div class="test-indom-head">In-DOM Article Head</div></template>
            <template #body><div>Preserved Article Body</div></template>
          </D1MotionTransform>

          <D1MotionTransform :animation-show="false" :open="true" :auto-close="false">
            <template #head><div>Instant Initial Open</div></template>
            <template #body="{ classes }">
              <div>
                <span>Initially open body</span>
                <button :class="classes.close" class="wiki-storybook-button test-instant-close">Close Instant</button>
              </div>
            </template>
          </D1MotionTransform>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const roots = canvasElement.querySelectorAll<HTMLElement>('.d1-motionTransform')
    const articleBody = roots[0].querySelector('.d1-motionTransform__body')
    await expect(roots[0]).toHaveAttribute('data-open', 'none')
    await expect(articleBody).toBeInTheDocument()
    await expect(articleBody?.tagName).toBe('ARTICLE')

    await waitFor(async () => {
      await expect(roots[1]).toHaveAttribute('data-open', 'open')
    })
    const instantCloseButton = canvasElement.querySelector<HTMLButtonElement>('.test-instant-close')
    await userEvent.click(instantCloseButton!)
    await waitFor(async () => {
      await expect(roots[1]).toHaveAttribute('data-open', 'none')
    })
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Слотовые свойства и ARIA-атрибуты',
  render: () => ({
    components: { D1MotionTransform },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <span id="test-mt-aria-label">Custom ARIA Label</span>
          <span id="test-mt-aria-desc">Custom ARIA Description</span>

          <D1MotionTransform
            aria-labelledby="test-mt-aria-label"
            aria-describedby="test-mt-aria-desc"
          >
            <template #head="{ isOpen, isShow, classes, idControl, idBody }">
              <div class="wiki-storybook-flex">
                <span class="test-slot-trigger">Head {{ isOpen }} {{ isShow }} {{ idControl }} {{ idBody }}</span>
                <span :class="classes.none" class="test-slot-none">Ignored Trigger</span>
              </div>
            </template>
            <template #body="{ classes }">
              <div>
                <span :class="classes.noneGlobal" class="test-slot-none-global">Global Non-closing Span</span>
                <button :class="classes.close" class="wiki-storybook-button test-slot-close">Close via slot</button>
              </div>
            </template>
          </D1MotionTransform>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector<HTMLElement>('.d1-motionTransform')
    const trigger = canvasElement.querySelector<HTMLElement>('.test-slot-trigger')
    const noneTrigger = canvasElement.querySelector<HTMLElement>('.test-slot-none')

    await userEvent.click(noneTrigger!)
    await expect(root).toHaveAttribute('data-open', 'none')

    await userEvent.click(trigger!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'open')
      const body = canvasElement.querySelector<HTMLElement>('.d1-motionTransform__body')
      await expect(body).toHaveAttribute('role', 'region')
      await expect(body).toHaveAttribute('aria-labelledby', 'test-mt-aria-label')
      await expect(body).toHaveAttribute('aria-describedby', 'test-mt-aria-desc')
    })

    const closeButton = canvasElement.querySelector<HTMLButtonElement>('.test-slot-close')
    await userEvent.click(closeButton!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'none')
    })
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Программное управление (expose) и события',
  render: () => ({
    components: { D1MotionTransform },
    setup() {
      const motionTransformElement: Ref<MotionTransformExpose | undefined> = ref()
      const lastEventType: Ref<string> = ref('')
      const lastEventOpen: Ref<string> = ref('')

      const onTransform = (_event: Event | undefined, options: MotionTransformEmitOptions): void => {
        lastEventType.value = 'transform:' + options.type
      }

      const onTransformLite = (options: MotionTransformEmitOptions): void => {
        lastEventOpen.value = String(options.open)
      }

      return {
        motionTransformElement,
        lastEventType,
        lastEventOpen,
        onTransform,
        onTransformLite
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-btn-to-open" @click="motionTransformElement?.toOpen()">toOpen</button>
            <button class="wiki-storybook-button test-btn-to-close" @click="motionTransformElement?.toClose()">toClose</button>
            <button class="wiki-storybook-button test-btn-set-true" @click="motionTransformElement?.setOpen(true)">setOpenTrue</button>
            <button class="wiki-storybook-button test-btn-set-false" @click="motionTransformElement?.setOpen(false)">setOpenFalse</button>
            <button class="wiki-storybook-button test-btn-toggle" @click="motionTransformElement?.toggle()">toggle</button>
          </div>
          <div class="test-events-output">{{ lastEventType }}|{{ lastEventOpen }}|{{ motionTransformElement?.getOpen() }}|{{ motionTransformElement?.isShow() }}</div>

          <D1MotionTransform
            ref="motionTransformElement"
            @transform="onTransform"
            @transform-lite="onTransformLite"
          >
            <template #head><div>Expose and Events Target</div></template>
            <template #body><div>Body controlled by expose API</div></template>
          </D1MotionTransform>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector<HTMLElement>('.d1-motionTransform')
    const output = canvasElement.querySelector<HTMLElement>('.test-events-output')

    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-btn-to-open')!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'open')
      await expect(output).toHaveTextContent('|true|true')
    })

    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-btn-to-close')!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'none')
      await expect(output).toHaveTextContent('|false|false')
    })

    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-btn-set-true')!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'open')
    })

    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-btn-set-false')!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'none')
    })

    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-btn-toggle')!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'open')
    })

    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-btn-toggle')!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'none')
    })

    const head = canvasElement.querySelector<HTMLElement>('.d1-motionTransform__head')
    await userEvent.click(head!)
    await waitFor(async () => {
      await expect(output).toHaveTextContent('transform:head|true')
    })
    await userEvent.keyboard('{Escape}')
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'none')
    })
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Доступность с клавиатуры',
  render: () => ({
    components: { D1MotionTransform },
    template: \`
        
        <D1MotionTransform>
          <template #head><div class="wiki-storybook-item--padding">Keyboard focusable header</div></template>
          <template #body><div class="wiki-storybook-item--padding">Opened via Enter, closes via Escape</div></template>
        </D1MotionTransform>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector<HTMLElement>('.d1-motionTransform')
    const head = canvasElement.querySelector<HTMLElement>('.d1-motionTransform__head')

    await expect(head).toHaveAttribute('tabindex', '0')
    await expect(head).toHaveAttribute('role', 'button')
    await expect(head).toHaveAttribute('aria-controls')

    head!.focus()
    await userEvent.keyboard('{Enter}')
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'open')
      await expect(head).toHaveAttribute('aria-expanded', 'true')
    })

    await userEvent.keyboard('{Escape}')
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'none')
      await expect(head).toHaveAttribute('aria-expanded', 'false')
    })

    head!.focus()
    await userEvent.keyboard(' ')
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'open')
      await expect(head).toHaveAttribute('aria-expanded', 'true')
    })

    await userEvent.keyboard('{Escape}')
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'none')
    })
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Привязка v-model:model-open',
  render: () => ({
    components: { D1MotionTransform },
    setup() {
      const modelOpen: Ref<boolean> = ref(false)

      return {
        modelOpen
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-btn-model-open" @click="modelOpen = !modelOpen">Toggle ({{ modelOpen }})</button>
          </div>
          <D1MotionTransform v-model:model-open="modelOpen">
            <template #head><div class="wiki-storybook-item--padding">v-model:model-open target</div></template>
            <template #body><div class="wiki-storybook-item--padding">Controlled by modelOpen</div></template>
          </D1MotionTransform>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const toggleButton = canvasElement.querySelector<HTMLButtonElement>('.test-btn-model-open')
    const root = canvasElement.querySelector<HTMLElement>('.d1-motionTransform')

    await expect(root).toHaveAttribute('data-open', 'none')
    await userEvent.click(toggleButton!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'open')
      await expect(toggleButton).toHaveTextContent('Toggle (true)')
    })

    await userEvent.click(toggleButton!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'none')
      await expect(toggleButton).toHaveTextContent('Toggle (false)')
    })
  }
}`,...H.parameters?.docs?.source}}}})))()}export{j as a,S as c,N as i,C as l,k as n,M as o,A as r,W as s,w as t};