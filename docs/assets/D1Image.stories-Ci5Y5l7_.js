import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as r,Yn as p,bi as h,yi as y}from"./iframe-DcaNqZNv.js";import{n as x}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{i,n as _,r as C,t as m}from"./D1Image-M5pZddIH.js";import{a,c,d,f,i as g,l,n as v,o,r as b,s,t as S,u}from"./wiki-_4Is9OVk.js";var w,T,E,D;function O(){return(O=e((()=>{S(),i(),w=[{name:`adaptive`,type:`boolean`},{name:`adaptiveAlways`,type:`boolean`},{name:`adaptiveGroup`,type:`string`},{name:`alt`,type:`string`},{name:`coordinator`,type:`ImageCoordinatorItem`},{name:`decoding`,type:`string`,option:[`auto`,`async`,`sync`]},{name:`disabled`,type:`boolean`},{name:`fetchPriority`,type:`string`,option:[`auto`,`high`,`low`]},{name:`hide`,type:`boolean`},{name:`lazy`,type:`boolean`},{name:`objectHeight`,type:`string | number`},{name:`objectWidth`,type:`string | number`},{name:`picture`,type:`ImagePicture`},{name:`preloadOffset`,type:`string`},{name:`size`,type:`string`,option:[`auto`,`contain`,`cover`]},{name:`srcset`,type:`string | Record<string, string>`},{name:`static`,type:`boolean`},{name:`tagImg`,type:`boolean`},{name:`textPdf`,type:`TextValue`},{name:`turn`,type:`boolean`},{name:`url`,type:`string`},{name:`value`,type:`string | File | ImageUint8ArrayType | null`},{name:`x`,type:`string | number`},{name:`y`,type:`string | number`}],T=[],E=[{name:`error`,description:`Event emitted when the rendered image element fails to load / Событие, вызываемое при ошибке загрузки элемента изображения`,properties:[{name:`event`,type:`Event`}]},{name:`load`,description:`Event for the loaded source, including browser-selected responsive candidates / Событие загрузки источника, включая выбранные браузером адаптивные варианты`,properties:[{name:`image`,type:`ImageEventData`}]}],D={component:`Image`,props:w,slots:T,events:E,defaults:C,wikiDesign:v}})))()}var k;function A(){return(A=e((()=>{f(),o(),O(),k=new d(D.component,D.props,D.defaults,D.wikiDesign,l,x)})))()}var j=t({Image:()=>R,ImageAdaptive:()=>H,ImageSize:()=>B,ImageTagImg:()=>V,ImageTestAdaptiveCombinations:()=>Y,ImageTestBackground:()=>q,ImageTestBinaryAndFile:()=>G,ImageTestFlagsAndColors:()=>W,ImageTestIcons:()=>U,ImageTestLoadAndExpose:()=>X,ImageTestPictureAndLoading:()=>J,ImageTestStates:()=>K,ImageType:()=>z,__namedExportsOrder:()=>Z,default:()=>L}),M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{y(),_(),A(),r(),o(),h(),{expect:M,within:N,userEvent:P,waitFor:F,fireEvent:I}=__STORYBOOK_MODULE_TEST__,L={title:`Ui/Image`,component:m,parameters:{design:`d1`,docs:{description:{component:k.getDescription()}}},argTypes:k.getWiki(),args:k.getValues()},R={args:{value:`https://picsum.photos/800/600?random=1`,tagImg:!0,disabled:!1,hide:!1,turn:!1,alt:``,size:`auto`,x:``,y:``,lazy:!0,fetchPriority:`high`},render:e=>({components:{D1Image:m},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm">
        <D1Image v-bind="args"/>
      </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-image`);await M(t).toBeInTheDocument()}},z={name:`Тип значения`,render:()=>({components:{D1Image:m},setup(){return{image1:a,demoPdf:s}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--lg">
            <div class="wiki-storybook-item__label">Icon</div>
            <D1Image value="home"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--lg">
            <div class="wiki-storybook-item__label">Flag</div>
            <D1Image value="flag-us"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--lg">
            <div class="wiki-storybook-item__label">Image</div>
            <D1Image :value="image1"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--squared--max">
            <div class="wiki-storybook-item__label">PDF</div>
            <D1Image :value="demoPdf"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-image`);await M(t.length).toBe(4),await M(t[0]).toHaveClass(`d1-image--type--outlined`),await M(t[0]).toHaveClass(`material-symbols-outlined`),await M(t[0].textContent?.trim()).toBe(`home`),await M(t[0]).toHaveAttribute(`role`,`img`),await M(t[0]).toHaveAttribute(`aria-hidden`,`true`),await M(t[1]).toHaveClass(`d1-image--type--flag`),await M(t[1]).toHaveClass(`d1-image--background`),await M(t[2]).toHaveClass(`d1-image--type--image`),await M(t[2]).toHaveClass(`d1-image--background`),await M(t[3]).toHaveClass(`d1-image--type--pdf`);let n=t[3].querySelector(`object`);await M(n).toBeInTheDocument(),await M(n).toHaveAttribute(`data`)}},B={name:`Отображение`,render:()=>({components:{D1Image:m},setup(){return{image1:a}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">size: auto (default)</div>
            <D1Image :value="image1" size="auto" tag-img/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">size: contain</div>
            <D1Image :value="image1" size="contain" tag-img/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">size: cover</div>
            <D1Image :value="image1" size="cover" tag-img/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">coordinator</div>
            <D1Image :value="image1" :coordinator="[60, 10, 10, 40]" tag-img/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">x, y</div>
            <D1Image :value="image1" x="20%" y="-10%" tag-img/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-image`);await M(t.length).toBe(5),await M(t[0]).toHaveClass(`d1-image--size--auto`),await M(t[1]).toHaveClass(`d1-image--size--contain`),await M(t[2]).toHaveClass(`d1-image--size--cover`);let n=t[3].querySelector(`img`);await M(n).toBeInTheDocument(),await M(n?.style.objectPosition).toBe(`80% 85.7143%`),await M(n?.style.getPropertyValue(`--sys-transform-originX`)).toBe(`80%`),await M(n?.style.getPropertyValue(`--sys-transform-originY`)).toContain(`85.714`);let r=t[4].querySelector(`img`);await M(r).toBeInTheDocument(),await M(r?.style.objectPosition).toBe(`20% -10%`),await M(r?.style.getPropertyValue(`--sys-transform-originX`)).toBe(`20%`),await M(r?.style.getPropertyValue(`--sys-transform-originY`)).toBe(`-10%`)}},V={name:`Использование тега img`,render:()=>({components:{D1Image:m},setup(){return{image1:a}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">Background (default)</div>
            <D1Image :value="image1"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">tag-img + alt</div>
            <D1Image :value="image1" tag-img alt="Example image"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">tag-img + lazy + srcset</div>
            <D1Image :value="image1" tag-img lazy alt="Responsive image" :srcset="{ '1x': image1, '2x': image1 }"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">tag-img + picture</div>
            <D1Image :value="image1" tag-img alt="Adaptive image" :picture="{ 768: image1, 1024: image1 }"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-image`);await M(t.length).toBe(4),await M(t[0]).toHaveClass(`d1-image--background`),await M(t[0].querySelector(`img`)).toBeNull(),await M(t[1]).toHaveClass(`d1-image--img`);let n=t[1].querySelector(`img`);await M(n).toHaveAttribute(`alt`,`Example image`);let r=t[2].querySelector(`img`);await M(r).toHaveAttribute(`alt`,`Responsive image`),await M(r).toHaveAttribute(`loading`),await M(r?.getAttribute(`srcset`)).toContain(`1x`),await M(t[3].tagName.toLowerCase()).toBe(`picture`);let p=t[3].querySelectorAll(`source`);await M(p?.length).toBe(2),await M(p[0]).toHaveAttribute(`media`,`(width >= 1024px)`),await M(p[1]).toHaveAttribute(`media`,`(width >= 768px)`);let h=t[3].querySelector(`img`);await M(h).toHaveAttribute(`alt`,`Adaptive image`)}},H={name:`Адаптированные изображения`,render:()=>({components:{D1Image:m},setup(){return{phone1:c,phone2:u,phone3:g}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <D1Image :value="phone1" adaptive object-width="76.2"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <D1Image :value="phone2" adaptive object-width="71.9"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <D1Image :value="phone3" adaptive object-width="129.9" tag-img/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-image`);await M(t.length).toBe(3);for(let e of t)await M(e).toHaveClass(`d1-image--adaptive`);await M(t[0]).toHaveClass(`d1-image--background`),await M(t[1]).toHaveClass(`d1-image--background`),await M(t[2]).toHaveClass(`d1-image--img`),await M(t[2].querySelector(`img`)).toBeInTheDocument()}},U={name:`Тест: Стили иконок Material`,render:()=>({components:{D1Image:m},setup(){return{image1:a}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">default (home)</div>
            <D1Image value="home"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">outlined</div>
            <D1Image value="outlined-home"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">round</div>
            <D1Image value="round-home"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">sharp</div>
            <D1Image value="sharp-home"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">filled</div>
            <D1Image value="filled-home"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">two-tone</div>
            <D1Image value="two-tone-home"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">material ($home)</div>
            <D1Image value="$home"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">material-home</div>
            <D1Image value="material-home"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">public (@star + url)</div>
            <D1Image value="@star" url="https://cdn.jsdelivr.net/npm/@mdi/svg/svg/"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">icon + alt</div>
            <D1Image value="outlined-home" alt="Home navigation"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">icon + turn + disabled</div>
            <D1Image value="round-home" turn disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">image: prefix</div>
            <D1Image :value="'image:' + image1" size="contain"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">empty image: prefix</div>
            <D1Image value="image:   "/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-image`);await M(t.length).toBe(13),await M(t[0]).toHaveClass(`d1-image--type--outlined`),await M(t[0]).toHaveClass(`material-symbols-outlined`),await M(t[0].textContent?.trim()).toBe(`home`),await M(t[0]).toHaveAttribute(`role`,`img`),await M(t[0]).toHaveAttribute(`aria-hidden`,`true`),await M(t[1]).toHaveClass(`d1-image--type--outlined`),await M(t[1]).toHaveClass(`material-symbols-outlined`),await M(t[1].textContent?.trim()).toBe(`home`),await M(t[2]).toHaveClass(`d1-image--type--round`),await M(t[2]).toHaveClass(`material-symbols-rounded`),await M(t[2].textContent?.trim()).toBe(`home`),await M(t[3]).toHaveClass(`d1-image--type--sharp`),await M(t[3]).toHaveClass(`material-symbols-sharp`),await M(t[3].textContent?.trim()).toBe(`home`),await M(t[4]).toHaveClass(`d1-image--type--filled`),await M(t[4]).toHaveClass(`material-icons`),await M(t[4].textContent?.trim()).toBe(`home`),await M(t[5]).toHaveClass(`d1-image--type--two-tone`),await M(t[5]).toHaveClass(`material-icons-two-tone`),await M(t[5].textContent?.trim()).toBe(`home`),await M(t[6]).toHaveClass(`d1-image--type--material`),await M(t[6]).toHaveClass(`material-icons`),await M(t[6].textContent?.trim()).toBe(`home`),await M(t[7]).toHaveClass(`d1-image--type--material`),await M(t[7]).toHaveClass(`material-icons`),await M(t[7].textContent?.trim()).toBe(`home`),await M(t[8]).toHaveClass(`d1-image--type--public`),await M(t[9]).toHaveClass(`d1-image--type--outlined`),await M(t[9]).toHaveAttribute(`role`,`img`),await M(t[9]).toHaveAttribute(`aria-label`,`Home navigation`),await M(t[9]).not.toHaveAttribute(`aria-hidden`),await M(t[10]).toHaveClass(`d1-image--type--round`),await M(t[10]).toHaveClass(`d1-image--turn`),await M(t[10]).toHaveClass(`d1-image--disabled`),await M(t[11]).toHaveClass(`d1-image--type--image`),await M(t[11]).toHaveClass(`d1-image--background`),await M(t[11]).toHaveClass(`d1-image--size--contain`),await M(t[12]).not.toHaveClass(`d1-image--type--image`),await M(t[12]).not.toHaveClass(`d1-image--type--outlined`),await M(t[12].textContent?.trim()).toBe(``)}},W={name:`Тест: Флаги и сплошные цвета`,render:()=>({components:{D1Image:m},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">flag-us</div>
            <D1Image value="flag-us"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">flag-vn + url + alt</div>
            <D1Image value="flag-vn" url="/flags/" alt="Vietnam flag"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">flag-us + disabled</div>
            <D1Image value="flag-us" disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">flag-us + turn + disabled</div>
            <D1Image value="flag-us" turn disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">f-us (compressed)</div>
            <D1Image value="f-us"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">f-de + disabled</div>
            <D1Image value="f-de" disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">f-vn + turn + disabled</div>
            <D1Image value="f-vn" turn disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">#4CAF50</div>
            <D1Image value="#4CAF50"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">#2196F3 + disabled</div>
            <D1Image value="#2196F3" disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">#FF9800 + turn + disabled + alt</div>
            <D1Image value="#FF9800" turn disabled alt="Orange swatch"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-image`);await M(t.length).toBe(10),await M(t[0]).toHaveClass(`d1-image--type--flag`),await M(t[0]).toHaveAttribute(`aria-hidden`,`true`),await M(t[1]).toHaveClass(`d1-image--type--flag`),await M(t[1]).toHaveAttribute(`aria-label`,`Vietnam flag`),await M(t[1]).not.toHaveAttribute(`aria-hidden`),await M(t[2]).toHaveClass(`d1-image--type--flag`),await M(t[2]).toHaveClass(`d1-image--disabled`),await M(t[3]).toHaveClass(`d1-image--type--flag`),await M(t[3]).toHaveClass(`d1-image--turn`),await M(t[3]).toHaveClass(`d1-image--disabled`),await M(t[4]).toHaveClass(`d1-image--type--flag-compressed`),await M(t[4].querySelector(`.ui-sys-flags--US`)).toBeInTheDocument(),await M(t[5]).toHaveClass(`d1-image--type--flag-compressed`),await M(t[5]).toHaveClass(`d1-image--disabled`),await M(t[5].querySelector(`.ui-sys-flags--DE`)).toBeInTheDocument(),await M(t[6]).toHaveClass(`d1-image--type--flag-compressed`),await M(t[6]).toHaveClass(`d1-image--turn`),await M(t[6]).toHaveClass(`d1-image--disabled`),await M(t[6].querySelector(`.ui-sys-flags--VN`)).toBeInTheDocument(),await M(t[7]).toHaveClass(`d1-image--type--color`),await M(t[7].style.backgroundColor).toBeTruthy(),await M(t[8]).toHaveClass(`d1-image--type--color`),await M(t[8]).toHaveClass(`d1-image--disabled`),await M(t[8].style.backgroundColor).toBeTruthy(),await M(t[9]).toHaveClass(`d1-image--type--color`),await M(t[9]).toHaveClass(`d1-image--turn`),await M(t[9]).toHaveClass(`d1-image--disabled`),await M(t[9]).toHaveAttribute(`aria-label`,`Orange swatch`),await M(t[9].style.backgroundColor).toBeTruthy()}},G={name:`Тест: Объекты File, PDF File, Uint8Array и ArrayBuffer`,render:()=>({components:{D1Image:m},setup(){let e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="24" fill="#00897B"/><circle cx="60" cy="60" r="32" fill="#FFFFFF"/></svg>`,t=new Uint8Array([...e].map(e=>e.charCodeAt(0)));return{svgBytes:t,svgBuffer:t.buffer.slice(0),svgFile:new File([e],`badge.svg`,{type:`image/svg+xml`}),pdfFile:new File([`%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 150] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>
endobj
4 0 obj
<< /Length 40 >>
stream
BT
/F1 18 Tf
24 70 Td
(DXT UI PDF) Tj
ET
endstream
endobj
5 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000241 00000 n 
0000000331 00000 n 
trailer
<< /Size 6 /Root 1 0 R >>
startxref
401
%%EOF`],`document.pdf`,{type:`application/pdf`})}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">Uint8Array (background)</div>
            <D1Image :value="svgBytes" size="contain"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">Uint8Array (tag-img)</div>
            <D1Image :value="svgBytes" size="contain" tag-img alt="SVG from Uint8Array"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">ArrayBuffer (background)</div>
            <D1Image :value="svgBuffer" size="cover"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">ArrayBuffer (tag-img + disabled)</div>
            <D1Image :value="svgBuffer" size="contain" tag-img disabled turn alt="SVG from ArrayBuffer"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">File (background)</div>
            <D1Image :value="svgFile" size="contain"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">File (tag-img)</div>
            <D1Image :value="svgFile" size="contain" tag-img alt="SVG from File"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">File + disabled + turn</div>
            <D1Image :value="svgFile" size="cover" disabled turn alt="Disabled file image"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">PDF File</div>
            <D1Image :value="pdfFile"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-image`);await M(t.length).toBe(8),await M(t[0]).toHaveClass(`d1-image--type--array`),await M(t[0]).toHaveClass(`d1-image--size--contain`),await M(t[0].querySelector(`img`)).toBeNull(),await M(t[0]).toHaveAttribute(`role`,`img`),await M(t[0]).toHaveAttribute(`aria-hidden`,`true`),await M(t[1]).toHaveClass(`d1-image--type--array`),await M(t[1]).toHaveClass(`d1-image--img`),await M(t[1]).toHaveClass(`d1-image--size--contain`);let n=t[1].querySelector(`img`);await M(n).toBeInTheDocument(),await M(n).toHaveAttribute(`alt`,`SVG from Uint8Array`),await M(t[2]).toHaveClass(`d1-image--type--array`),await M(t[2]).toHaveClass(`d1-image--size--cover`),await M(t[2].querySelector(`img`)).toBeNull(),await M(t[3]).toHaveClass(`d1-image--type--array`),await M(t[3]).toHaveClass(`d1-image--img`),await M(t[3]).toHaveClass(`d1-image--disabled`),await M(t[3]).toHaveClass(`d1-image--turn`),await M(t[3].querySelector(`img`)).toHaveAttribute(`alt`,`SVG from ArrayBuffer`),await M(t[4]).toHaveClass(`d1-image--type--file`),await M(t[4]).toHaveClass(`d1-image--size--contain`),await M(t[4].querySelector(`img`)).toBeNull(),await M(t[5]).toHaveClass(`d1-image--type--file`),await M(t[5]).toHaveClass(`d1-image--img`);let r=t[5].querySelector(`img`);await M(r).toHaveAttribute(`alt`,`SVG from File`),await M(t[6]).toHaveClass(`d1-image--type--file`),await M(t[6]).toHaveClass(`d1-image--size--cover`),await M(t[6]).toHaveClass(`d1-image--disabled`),await M(t[6]).toHaveClass(`d1-image--turn`),await M(t[6]).toHaveAttribute(`aria-label`,`Disabled file image`),await M(t[7]).toHaveClass(`d1-image--type--pdf`),await M(t[7].querySelector(`object`)).toBeInTheDocument()}},K={name:`Тест: Визуальные состояния и комбинации (turn, disabled, hide, static)`,render:()=>({components:{D1Image:m},setup(){return{image1:a}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">Default</div>
            <D1Image value="expand_more"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">turn</div>
            <D1Image value="expand_more" turn/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1Image value="expand_more" disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">hide</div>
            <D1Image value="expand_more" hide/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">static</div>
            <D1Image value="expand_more" static/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">turn + disabled</div>
            <D1Image value="expand_more" turn disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">turn + hide</div>
            <D1Image value="expand_more" turn hide/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">disabled + hide</div>
            <D1Image value="expand_more" disabled hide/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">turn + disabled + hide</div>
            <D1Image value="expand_more" turn disabled hide/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">static + turn + disabled</div>
            <D1Image value="expand_more" static turn disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">static + turn + disabled + hide</div>
            <D1Image value="expand_more" static turn disabled hide/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">Image (bg) + turn + disabled</div>
            <D1Image :value="image1" size="cover" turn disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">Image (tag-img) + turn + disabled</div>
            <D1Image :value="image1" tag-img size="contain" turn disabled alt="Rotated disabled image"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">Image (tag-img) + static</div>
            <D1Image :value="image1" tag-img static size="contain" alt="Static layout image"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">Image (tag-img) + static + turn + disabled</div>
            <D1Image :value="image1" tag-img static turn disabled size="cover" alt="Static rotated disabled"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-image`);await M(t.length).toBe(15),await M(t[0]).not.toHaveClass(`d1-image--turn`),await M(t[0]).not.toHaveClass(`d1-image--disabled`),await M(t[0]).not.toHaveClass(`d1-image--hide`),await M(t[0]).not.toHaveClass(`d1-image--static`),await M(t[1]).toHaveClass(`d1-image--turn`),await M(t[1]).not.toHaveClass(`d1-image--disabled`),await M(t[2]).toHaveClass(`d1-image--disabled`),await M(t[2]).not.toHaveClass(`d1-image--turn`),await M(t[3]).toHaveClass(`d1-image--hide`),await M(t[4]).toHaveClass(`d1-image--static`),await M(t[5]).toHaveClass(`d1-image--turn`),await M(t[5]).toHaveClass(`d1-image--disabled`),await M(t[6]).toHaveClass(`d1-image--turn`),await M(t[6]).toHaveClass(`d1-image--hide`),await M(t[7]).toHaveClass(`d1-image--disabled`),await M(t[7]).toHaveClass(`d1-image--hide`),await M(t[8]).toHaveClass(`d1-image--turn`),await M(t[8]).toHaveClass(`d1-image--disabled`),await M(t[8]).toHaveClass(`d1-image--hide`),await M(t[9]).toHaveClass(`d1-image--static`),await M(t[9]).toHaveClass(`d1-image--turn`),await M(t[9]).toHaveClass(`d1-image--disabled`),await M(t[10]).toHaveClass(`d1-image--static`),await M(t[10]).toHaveClass(`d1-image--turn`),await M(t[10]).toHaveClass(`d1-image--disabled`),await M(t[10]).toHaveClass(`d1-image--hide`),await M(t[11]).toHaveClass(`d1-image--type--image`),await M(t[11]).toHaveClass(`d1-image--background`),await M(t[11]).toHaveClass(`d1-image--size--cover`),await M(t[11]).toHaveClass(`d1-image--turn`),await M(t[11]).toHaveClass(`d1-image--disabled`),await M(t[12]).toHaveClass(`d1-image--type--image`),await M(t[12]).toHaveClass(`d1-image--img`),await M(t[12]).toHaveClass(`d1-image--size--contain`),await M(t[12]).toHaveClass(`d1-image--turn`),await M(t[12]).toHaveClass(`d1-image--disabled`),await M(t[12].querySelector(`img`)).toHaveAttribute(`alt`,`Rotated disabled image`),await M(t[13]).toHaveClass(`d1-image--img`),await M(t[13]).toHaveClass(`d1-image--static`),await M(t[13]).toHaveClass(`d1-image--size--contain`),await M(t[13].querySelector(`img`)).toHaveAttribute(`alt`,`Static layout image`),await M(t[14]).toHaveClass(`d1-image--img`),await M(t[14]).toHaveClass(`d1-image--static`),await M(t[14]).toHaveClass(`d1-image--turn`),await M(t[14]).toHaveClass(`d1-image--disabled`),await M(t[14]).toHaveClass(`d1-image--size--cover`)}},q={name:`Тест: Режимы фона, кадрирование coordinator и позиционирование`,render:()=>({components:{D1Image:m},setup(){return{image1:a}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">bg: auto</div>
            <D1Image :value="image1" size="auto"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">bg: contain</div>
            <D1Image :value="image1" size="contain"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">bg: cover</div>
            <D1Image :value="image1" size="cover"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">coordinator [25]</div>
            <D1Image :value="image1" :coordinator="[25]"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">coordinator [20, 35]</div>
            <D1Image :value="image1" :coordinator="[20, 35]"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">coordinator [10, 25, 40]</div>
            <D1Image :value="image1" :coordinator="[10, 25, 40]"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">coordinator [15, 20, 25, 30]</div>
            <D1Image :value="image1" :coordinator="[15, 20, 25, 30]"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">bg: x only</div>
            <D1Image :value="image1" size="cover" x="20%"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">bg: y only</div>
            <D1Image :value="image1" size="cover" y="80%"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">bg: x + y</div>
            <D1Image :value="image1" size="cover" x="20%" y="80%"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">coordinator priority over x, y</div>
            <D1Image :value="image1" :coordinator="[10, 20, 30, 40]" x="10%" y="90%"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">tag-img + coordinator [10, 25, 40]</div>
            <D1Image :value="image1" tag-img :coordinator="[10, 25, 40]" alt="Cropped img"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">tag-img + x only</div>
            <D1Image :value="image1" tag-img size="cover" x="30%" alt="Offset X img"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">tag-img + y only</div>
            <D1Image :value="image1" tag-img size="cover" y="70%" alt="Offset Y img"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-image`);await M(t.length).toBe(14);for(let e=0;e<=10;e++)await M(t[e].querySelector(`img`)).toBeNull(),await M(t[e]).toHaveClass(`d1-image--background`);await M(t[0]).toHaveClass(`d1-image--size--auto`),await M(t[1]).toHaveClass(`d1-image--size--contain`),await M(t[2]).toHaveClass(`d1-image--size--cover`),await M(t[3].style.backgroundPositionX).toBe(`50%`),await M(t[3].style.backgroundPositionY).toBe(`50%`),await M(t[4].style.backgroundPositionX).toBe(`50%`),await M(t[4].style.backgroundPositionY).toBe(`50%`),await M(t[5].style.backgroundPositionX).toBe(`50%`),await M(t[5].style.backgroundPositionY).toBe(`20%`),await M(t[6].style.backgroundPositionX).toBe(`60%`),await M(t[6].style.backgroundPositionY).toBe(`37.5%`),await M(t[7].style.backgroundPositionX).toBe(`20%`),await M(t[7].style.backgroundPositionY).toBe(`center`),await M(t[8].style.backgroundPositionX).toBe(`center`),await M(t[8].style.backgroundPositionY).toBe(`80%`),await M(t[9].style.backgroundPositionX).toBe(`20%`),await M(t[9].style.backgroundPositionY).toBe(`80%`),await M(t[10].style.backgroundPositionX).toBe(`66.6667%`),await M(t[10].style.backgroundPositionY).toBe(`25%`);let n=t[11].querySelector(`img`);await M(n).toBeInTheDocument(),await M(n?.style.objectPosition).toBe(`50% 20%`),await M(n?.style.getPropertyValue(`--sys-transform-originX`)).toBe(`50%`),await M(n?.style.getPropertyValue(`--sys-transform-originY`)).toBe(`20%`);let r=t[12].querySelector(`img`);await M(r).toBeInTheDocument(),await M(r?.style.getPropertyValue(`--sys-transform-originX`)).toBe(`30%`),await M(r?.style.getPropertyValue(`--sys-transform-originY`)).toBe(`center`);let p=t[13].querySelector(`img`);await M(p).toBeInTheDocument(),await M(p?.style.getPropertyValue(`--sys-transform-originX`)).toBe(`center`),await M(p?.style.getPropertyValue(`--sys-transform-originY`)).toBe(`70%`)}},J={name:`Тест: Источники picture, srcset, декодирование, приоритет и ленивая загрузка`,render:()=>({components:{D1Image:m},setup(){return{image1:a,image2:b,pictureSources:[{src:b,srcset:b,media:`(width >= 640px)`,type:`image/jpeg`,sizes:`100vw`,width:640,height:480},{src:a,srcset:a,media:`(width >= 320px)`,type:`image/jpeg`,sizes:`50vw`,width:320,height:240}]}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">picture (array)</div>
            <D1Image :value="image1" :picture="pictureSources" tag-img alt="Art direction picture"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">picture (record + CSS unit)</div>
            <D1Image :value="image1" :picture="{ '64rem': image2, '48rem': image1 }" tag-img lazy decoding="async" fetch-priority="high" alt="Breakpoint record picture"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">picture without tag-img</div>
            <D1Image :value="image1" :picture="{ 768: image2 }" alt="Background fallback"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">srcset (width keys)</div>
            <D1Image :value="image1" :srcset="{ 320: image1, 640: image2 }" tag-img alt="Width descriptor srcset"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">srcset (string)</div>
            <D1Image :value="image1" :srcset="image1 + ' 1x, ' + image2 + ' 2x'" tag-img/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">decoding="sync" + high</div>
            <D1Image :value="image1" tag-img decoding="sync" fetch-priority="high" alt="Sync high priority"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">decoding="auto" + auto</div>
            <D1Image :value="image1" tag-img decoding="auto" fetch-priority="auto" alt="Auto decoding and priority"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">lazy + preload-offset (tag-img)</div>
            <D1Image :value="image2" tag-img lazy preload-offset="512px" decoding="async" fetch-priority="low" alt="Lazy preloaded"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">lazy + preload-offset (bg)</div>
            <D1Image :value="image2" lazy preload-offset="256px" size="contain" alt="Lazy background"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-image`);await M(t.length).toBe(9),await M(t[0].tagName.toLowerCase()).toBe(`picture`);let n=t[0].querySelectorAll(`source`);await M(n.length).toBe(2),await M(n[0]).toHaveAttribute(`media`,`(width >= 640px)`),await M(n[0]).toHaveAttribute(`type`,`image/jpeg`),await M(n[0]).toHaveAttribute(`sizes`,`100vw`),await M(n[0]).toHaveAttribute(`width`,`640`),await M(n[0]).toHaveAttribute(`height`,`480`),await M(t[0].querySelector(`img`)).toHaveAttribute(`alt`,`Art direction picture`),await M(t[1].tagName.toLowerCase()).toBe(`picture`);let r=t[1].querySelectorAll(`source`);await M(r.length).toBe(2),await M(r[0]).toHaveAttribute(`media`,`(width >= 64rem)`),await M(r[1]).toHaveAttribute(`media`,`(width >= 48rem)`);let p=t[1].querySelector(`img`);await M(p).toHaveAttribute(`loading`),await M(p).toHaveAttribute(`decoding`,`async`),await M(p).toHaveAttribute(`fetchpriority`,`high`),await M(t[2].tagName.toLowerCase()).toBe(`span`),await M(t[2]).toHaveClass(`d1-image--background`),await M(t[2].querySelector(`img`)).toBeNull(),await M(t[2]).toHaveAttribute(`aria-label`,`Background fallback`);let h=t[3].querySelector(`img`);await M(h).toHaveAttribute(`alt`,`Width descriptor srcset`),await M(h?.getAttribute(`srcset`)).toContain(`320w`),await M(h?.getAttribute(`srcset`)).toContain(`640w`);let y=t[4].querySelector(`img`);await M(y).toHaveAttribute(`alt`,``),await M(y?.getAttribute(`srcset`)).toContain(`1x`),await M(y?.getAttribute(`srcset`)).toContain(`2x`);let x=t[5].querySelector(`img`);await M(x).toHaveAttribute(`decoding`,`sync`),await M(x).toHaveAttribute(`fetchpriority`,`high`),await M(x).toHaveAttribute(`alt`,`Sync high priority`);let i=t[6].querySelector(`img`);await M(i).toHaveAttribute(`decoding`,`auto`),await M(i).toHaveAttribute(`fetchpriority`,`auto`),await M(i).toHaveAttribute(`alt`,`Auto decoding and priority`);let _=t[7].querySelector(`img`);await M(_).toHaveAttribute(`loading`),await M(_).toHaveAttribute(`decoding`,`async`),await M(_).toHaveAttribute(`fetchpriority`,`low`),await M(_).toHaveAttribute(`alt`,`Lazy preloaded`),await M(t[8]).toHaveClass(`d1-image--type--image`),await M(t[8]).toHaveClass(`d1-image--size--contain`),await M(t[8]).toHaveAttribute(`aria-label`,`Lazy background`)}},Y={name:`Тест: Комбинации адаптивного масштабирования`,render:()=>({components:{D1Image:m},setup(){return{phone1:c,phone2:u,phone3:g}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">objectWidth (X-axis)</div>
            <D1Image :value="phone1" adaptive object-width="76.2" adaptive-group="phones-x" adaptive-always/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">objectHeight (Y-axis)</div>
            <D1Image :value="phone2" adaptive object-height="150" adaptive-group="phones-y" adaptive-always/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">width + height + tag-img</div>
            <D1Image :value="phone3" adaptive object-width="129.9" object-height="160" adaptive-group="tablets-xy" adaptive-always tag-img alt="Adaptive tablet"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">adaptive + turn + disabled (bg)</div>
            <D1Image :value="phone1" adaptive object-width="76.2" adaptive-group="phones-state" adaptive-always turn disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">adaptive + turn + disabled (tag-img)</div>
            <D1Image :value="phone2" adaptive :object-width="71.9" :object-height="150" adaptive-group="phones-state" adaptive-always tag-img turn disabled alt="Adaptive rotated disabled"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-image`);await M(t.length).toBe(5);for(let e of t)await M(e).toHaveClass(`d1-image--adaptive`);await M(t[0]).toHaveClass(`d1-image--background`),await M(t[1]).toHaveClass(`d1-image--background`),await M(t[2]).toHaveClass(`d1-image--img`),await M(t[2].querySelector(`img`)).toHaveAttribute(`alt`,`Adaptive tablet`),await M(t[3]).toHaveClass(`d1-image--background`),await M(t[3]).toHaveClass(`d1-image--turn`),await M(t[3]).toHaveClass(`d1-image--disabled`),await M(t[4]).toHaveClass(`d1-image--img`),await M(t[4]).toHaveClass(`d1-image--turn`),await M(t[4]).toHaveClass(`d1-image--disabled`),await M(t[4].querySelector(`img`)).toHaveAttribute(`alt`,`Adaptive rotated disabled`)}},X={name:`Тест: Событие load и публичные методы`,render:()=>({components:{D1Image:m},setup(){let e=n(),t=n(a),r=n(`Waiting for load...`),h=p(()=>e.value?.getType()??`empty`),y=p(()=>!!e.value?.getData());return{image1:a,image2:b,imageRef:e,currentSource:t,loadEventInfo:r,exposedType:h,hasExposedData:y,onLoad:e=>{let t=typeof e.image==`object`&&e.image?`${e.image.width}x${e.image.height}`:String(e.image??``);r.value=`type: ${e.type}, data: ${t}`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="currentSource = image1">Image 1</button>
            <button class="wiki-storybook-button" @click="currentSource = image2">Image 2</button>
            <button class="wiki-storybook-button" @click="currentSource = 'home'">Icon</button>
            <button class="wiki-storybook-button" @click="currentSource = 'flag-vn'">Flag</button>
            <button class="wiki-storybook-button" @click="currentSource = null">Clear</button>
            <span>Last @load: {{ loadEventInfo }}</span>
            <span class="exposed-value">Type: {{ exposedType }} | Data: {{ hasExposedData }}</span>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--md">
            <D1Image
              ref="imageRef"
              :value="currentSource"
              :srcset="currentSource ? { '1x': currentSource } : undefined"
              size="contain"
              tag-img
              lazy
              @load="onLoad"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=N(e),r=e.querySelector(`.d1-image`);await M(r).toBeInTheDocument(),await M(r).toHaveClass(`d1-image--size--contain`),await M(r).toHaveClass(`d1-image--type--image`);let p=e.querySelector(`.exposed-value`),h=async(t,r,h)=>{let y=n.getByAltText(``);await M(y).toHaveAttribute(`srcset`,t+` 1x`),`jsdom`in globalThis&&(Object.defineProperties(y,{complete:{value:!0},currentSrc:{value:t},naturalWidth:{value:r},naturalHeight:{value:h}}),await I.load(y)),await F(async()=>{await M(e).toHaveTextContent(`Last @load: type: image, data: `+r+`x`+h),await M(p).toHaveTextContent(`Type: image | Data: true`)})};await h(a,1419,2048),await t(`Switch source to Icon`,async()=>{let e=n.getByRole(`button`,{name:`Icon`});await P.click(e),await M(r).toHaveClass(`d1-image--type--outlined`),await M(r).toHaveClass(`material-symbols-outlined`),await M(r?.textContent?.trim()).toBe(`home`),await F(()=>M(p).toHaveTextContent(`Type: outlined | Data: false`))}),await t(`Switch source to Flag`,async()=>{let e=n.getByRole(`button`,{name:`Flag`});await P.click(e),await M(r).toHaveClass(`d1-image--type--flag`),await F(()=>M(p).toHaveTextContent(`Type: flag | Data: true`))}),await t(`Switch source to Image 2`,async()=>{let e=n.getByRole(`button`,{name:`Image 2`});await P.click(e),await M(r).toHaveClass(`d1-image--type--image`),await h(b,2048,1346)}),await t(`Clear source with null`,async()=>{let e=n.getByRole(`button`,{name:`Clear`});await P.click(e),await M(r).not.toHaveClass(`d1-image--type--image`),await M(r).not.toHaveClass(`d1-image--type--outlined`),await M(r).not.toHaveClass(`d1-image--type--flag`),await F(()=>M(p).toHaveTextContent(`Type: empty | Data: false`))}),await t(`Switch back to Image 1`,async()=>{let e=n.getByRole(`button`,{name:`Image 1`});await P.click(e),await M(r).toHaveClass(`d1-image--type--image`),await h(a,1419,2048)})}},Z=[`Image`,`ImageType`,`ImageSize`,`ImageTagImg`,`ImageAdaptive`,`ImageTestIcons`,`ImageTestFlagsAndColors`,`ImageTestBinaryAndFile`,`ImageTestStates`,`ImageTestBackground`,`ImageTestPictureAndLoading`,`ImageTestAdaptiveCombinations`,`ImageTestLoadAndExpose`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    value: 'https://picsum.photos/800/600?random=1',
    tagImg: true,
    disabled: false,
    hide: false,
    turn: false,
    alt: '',
    size: 'auto',
    x: '',
    y: '',
    lazy: true,
    fetchPriority: 'high'
  },

  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Image },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm">
        <D1Image v-bind="args"/>
      </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-image')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Тип значения',
  render: () => ({
    components: { D1Image },
    setup() {
      return {
        image1,
        demoPdf
      }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--lg">
            <div class="wiki-storybook-item__label">Icon</div>
            <D1Image value="home"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--lg">
            <div class="wiki-storybook-item__label">Flag</div>
            <D1Image value="flag-us"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--lg">
            <div class="wiki-storybook-item__label">Image</div>
            <D1Image :value="image1"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--squared--max">
            <div class="wiki-storybook-item__label">PDF</div>
            <D1Image :value="demoPdf"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const images = canvasElement.querySelectorAll<HTMLElement>('.d1-image')
    await expect(images.length).toBe(4)

    // 1. Icon: type outlined class, material font ligature and role img
    await expect(images[0]).toHaveClass('d1-image--type--outlined')
    await expect(images[0]).toHaveClass('material-symbols-outlined')
    await expect(images[0].textContent?.trim()).toBe('home')
    await expect(images[0]).toHaveAttribute('role', 'img')
    await expect(images[0]).toHaveAttribute('aria-hidden', 'true')

    // 2. Flag: type flag class and background rendering
    await expect(images[1]).toHaveClass('d1-image--type--flag')
    await expect(images[1]).toHaveClass('d1-image--background')

    // 3. Image: type image class and background rendering
    await expect(images[2]).toHaveClass('d1-image--type--image')
    await expect(images[2]).toHaveClass('d1-image--background')

    // 4. PDF: type pdf class and embedded <object> element
    await expect(images[3]).toHaveClass('d1-image--type--pdf')
    const pdfObject = images[3].querySelector('object')
    await expect(pdfObject).toBeInTheDocument()
    await expect(pdfObject).toHaveAttribute('data')
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Отображение',
  render: () => ({
    components: { D1Image },
    setup() {
      return {
        image1
      }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">size: auto (default)</div>
            <D1Image :value="image1" size="auto" tag-img/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">size: contain</div>
            <D1Image :value="image1" size="contain" tag-img/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">size: cover</div>
            <D1Image :value="image1" size="cover" tag-img/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">coordinator</div>
            <D1Image :value="image1" :coordinator="[60, 10, 10, 40]" tag-img/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">x, y</div>
            <D1Image :value="image1" x="20%" y="-10%" tag-img/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const images = canvasElement.querySelectorAll<HTMLElement>('.d1-image')
    await expect(images.length).toBe(5)

    // 1. Size modes via classes
    await expect(images[0]).toHaveClass('d1-image--size--auto')
    await expect(images[1]).toHaveClass('d1-image--size--contain')
    await expect(images[2]).toHaveClass('d1-image--size--cover')

    // 2. Coordinator: verifies computed position variables on img
    const coordinatorImg = images[3].querySelector('img')
    await expect(coordinatorImg).toBeInTheDocument()
    await expect(coordinatorImg?.style.objectPosition).toBe('80% 85.7143%')
    await expect(coordinatorImg?.style.getPropertyValue('--sys-transform-originX')).toBe('80%')
    await expect(coordinatorImg?.style.getPropertyValue('--sys-transform-originY')).toContain('85.714')

    // 3. x, y: verifies exact object-position and transform origins
    const offsetImg = images[4].querySelector('img')
    await expect(offsetImg).toBeInTheDocument()
    await expect(offsetImg?.style.objectPosition).toBe('20% -10%')
    await expect(offsetImg?.style.getPropertyValue('--sys-transform-originX')).toBe('20%')
    await expect(offsetImg?.style.getPropertyValue('--sys-transform-originY')).toBe('-10%')
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Использование тега img',
  render: () => ({
    components: { D1Image },
    setup() {
      return {
        image1
      }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">Background (default)</div>
            <D1Image :value="image1"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">tag-img + alt</div>
            <D1Image :value="image1" tag-img alt="Example image"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">tag-img + lazy + srcset</div>
            <D1Image :value="image1" tag-img lazy alt="Responsive image" :srcset="{ '1x': image1, '2x': image1 }"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">tag-img + picture</div>
            <D1Image :value="image1" tag-img alt="Adaptive image" :picture="{ 768: image1, 1024: image1 }"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const images = canvasElement.querySelectorAll<HTMLElement>('.d1-image')
    await expect(images.length).toBe(4)

    // 1. Background mode: no img element, uses background class
    await expect(images[0]).toHaveClass('d1-image--background')
    await expect(images[0].querySelector('img')).toBeNull()

    // 2. Tag img with alt: img element, accessible ARIA attributes
    await expect(images[1]).toHaveClass('d1-image--img')
    const img1 = images[1].querySelector('img')
    await expect(img1).toHaveAttribute('alt', 'Example image')

    // 3. Lazy and srcset attributes
    const img2 = images[2].querySelector('img')
    await expect(img2).toHaveAttribute('alt', 'Responsive image')
    await expect(img2).toHaveAttribute('loading')
    await expect(img2?.getAttribute('srcset')).toContain('1x')

    // 4. Picture tag with multiple source elements and fallback img
    await expect(images[3].tagName.toLowerCase()).toBe('picture')
    const sources = images[3].querySelectorAll('source')
    await expect(sources?.length).toBe(2)
    await expect(sources[0]).toHaveAttribute('media', '(width >= 1024px)')
    await expect(sources[1]).toHaveAttribute('media', '(width >= 768px)')
    const img3 = images[3].querySelector('img')
    await expect(img3).toHaveAttribute('alt', 'Adaptive image')
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Адаптированные изображения',
  render: () => ({
    components: { D1Image },
    setup() {
      return {
        phone1,
        phone2,
        phone3
      }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <D1Image :value="phone1" adaptive object-width="76.2"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <D1Image :value="phone2" adaptive object-width="71.9"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <D1Image :value="phone3" adaptive object-width="129.9" tag-img/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const images = canvasElement.querySelectorAll<HTMLElement>('.d1-image')
    await expect(images.length).toBe(3)

    // Verify adaptive modifier class on all components
    for (const image of images) {
      await expect(image).toHaveClass('d1-image--adaptive')
    }

    // Background vs tag-img in adaptive mode
    await expect(images[0]).toHaveClass('d1-image--background')
    await expect(images[1]).toHaveClass('d1-image--background')
    await expect(images[2]).toHaveClass('d1-image--img')
    await expect(images[2].querySelector('img')).toBeInTheDocument()
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Стили иконок Material',
  render: () => ({
    components: { D1Image },
    setup() {
      return {
        image1
      }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">default (home)</div>
            <D1Image value="home"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">outlined</div>
            <D1Image value="outlined-home"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">round</div>
            <D1Image value="round-home"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">sharp</div>
            <D1Image value="sharp-home"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">filled</div>
            <D1Image value="filled-home"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">two-tone</div>
            <D1Image value="two-tone-home"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">material ($home)</div>
            <D1Image value="$home"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">material-home</div>
            <D1Image value="material-home"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">public (@star + url)</div>
            <D1Image value="@star" url="https://cdn.jsdelivr.net/npm/@mdi/svg/svg/"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">icon + alt</div>
            <D1Image value="outlined-home" alt="Home navigation"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">icon + turn + disabled</div>
            <D1Image value="round-home" turn disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">image: prefix</div>
            <D1Image :value="'image:' + image1" size="contain"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">empty image: prefix</div>
            <D1Image value="image:   "/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const images = canvasElement.querySelectorAll<HTMLElement>('.d1-image')
    await expect(images.length).toBe(13)

    // 0. Default unprefixed Material Symbol (outlined)
    await expect(images[0]).toHaveClass('d1-image--type--outlined')
    await expect(images[0]).toHaveClass('material-symbols-outlined')
    await expect(images[0].textContent?.trim()).toBe('home')
    await expect(images[0]).toHaveAttribute('role', 'img')
    await expect(images[0]).toHaveAttribute('aria-hidden', 'true')

    // 1. Outlined Material Symbol (explicit prefix)
    await expect(images[1]).toHaveClass('d1-image--type--outlined')
    await expect(images[1]).toHaveClass('material-symbols-outlined')
    await expect(images[1].textContent?.trim()).toBe('home')

    // 2. Rounded Material Symbol
    await expect(images[2]).toHaveClass('d1-image--type--round')
    await expect(images[2]).toHaveClass('material-symbols-rounded')
    await expect(images[2].textContent?.trim()).toBe('home')

    // 3. Sharp Material Symbol
    await expect(images[3]).toHaveClass('d1-image--type--sharp')
    await expect(images[3]).toHaveClass('material-symbols-sharp')
    await expect(images[3].textContent?.trim()).toBe('home')

    // 4. Filled Material Icon
    await expect(images[4]).toHaveClass('d1-image--type--filled')
    await expect(images[4]).toHaveClass('material-icons')
    await expect(images[4].textContent?.trim()).toBe('home')

    // 5. Two-tone Material Icon
    await expect(images[5]).toHaveClass('d1-image--type--two-tone')
    await expect(images[5]).toHaveClass('material-icons-two-tone')
    await expect(images[5].textContent?.trim()).toBe('home')

    // 6. Material design shorthand ($home)
    await expect(images[6]).toHaveClass('d1-image--type--material')
    await expect(images[6]).toHaveClass('material-icons')
    await expect(images[6].textContent?.trim()).toBe('home')

    // 7. Material design explicit prefix (material-home)
    await expect(images[7]).toHaveClass('d1-image--type--material')
    await expect(images[7]).toHaveClass('material-icons')
    await expect(images[7].textContent?.trim()).toBe('home')

    // 8. Public icon (@star) with custom url
    await expect(images[8]).toHaveClass('d1-image--type--public')

    // 9. Icon with accessible alt label (aria-label instead of aria-hidden)
    await expect(images[9]).toHaveClass('d1-image--type--outlined')
    await expect(images[9]).toHaveAttribute('role', 'img')
    await expect(images[9]).toHaveAttribute('aria-label', 'Home navigation')
    await expect(images[9]).not.toHaveAttribute('aria-hidden')

    // 10. Icon combined with turn and disabled states
    await expect(images[10]).toHaveClass('d1-image--type--round')
    await expect(images[10]).toHaveClass('d1-image--turn')
    await expect(images[10]).toHaveClass('d1-image--disabled')

    // 11. Explicit image: prefix with valid source
    await expect(images[11]).toHaveClass('d1-image--type--image')
    await expect(images[11]).toHaveClass('d1-image--background')
    await expect(images[11]).toHaveClass('d1-image--size--contain')

    // 12. Empty image: prefix prevents fallback to outlined icon
    await expect(images[12]).not.toHaveClass('d1-image--type--image')
    await expect(images[12]).not.toHaveClass('d1-image--type--outlined')
    await expect(images[12].textContent?.trim()).toBe('')
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Флаги и сплошные цвета',
  render: () => ({
    components: { D1Image },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">flag-us</div>
            <D1Image value="flag-us"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">flag-vn + url + alt</div>
            <D1Image value="flag-vn" url="/flags/" alt="Vietnam flag"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">flag-us + disabled</div>
            <D1Image value="flag-us" disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">flag-us + turn + disabled</div>
            <D1Image value="flag-us" turn disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">f-us (compressed)</div>
            <D1Image value="f-us"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">f-de + disabled</div>
            <D1Image value="f-de" disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">f-vn + turn + disabled</div>
            <D1Image value="f-vn" turn disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">#4CAF50</div>
            <D1Image value="#4CAF50"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">#2196F3 + disabled</div>
            <D1Image value="#2196F3" disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">#FF9800 + turn + disabled + alt</div>
            <D1Image value="#FF9800" turn disabled alt="Orange swatch"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const images = canvasElement.querySelectorAll<HTMLElement>('.d1-image')
    await expect(images.length).toBe(10)

    // 0-3. Standard flag types and combinations with url, alt, turn, disabled
    await expect(images[0]).toHaveClass('d1-image--type--flag')
    await expect(images[0]).toHaveAttribute('aria-hidden', 'true')

    await expect(images[1]).toHaveClass('d1-image--type--flag')
    await expect(images[1]).toHaveAttribute('aria-label', 'Vietnam flag')
    await expect(images[1]).not.toHaveAttribute('aria-hidden')

    await expect(images[2]).toHaveClass('d1-image--type--flag')
    await expect(images[2]).toHaveClass('d1-image--disabled')

    await expect(images[3]).toHaveClass('d1-image--type--flag')
    await expect(images[3]).toHaveClass('d1-image--turn')
    await expect(images[3]).toHaveClass('d1-image--disabled')

    // 4-6. Compressed flags rendered via ui-sys-flags classes and combined with turn, disabled
    await expect(images[4]).toHaveClass('d1-image--type--flag-compressed')
    await expect(images[4].querySelector('.ui-sys-flags--US')).toBeInTheDocument()

    await expect(images[5]).toHaveClass('d1-image--type--flag-compressed')
    await expect(images[5]).toHaveClass('d1-image--disabled')
    await expect(images[5].querySelector('.ui-sys-flags--DE')).toBeInTheDocument()

    await expect(images[6]).toHaveClass('d1-image--type--flag-compressed')
    await expect(images[6]).toHaveClass('d1-image--turn')
    await expect(images[6]).toHaveClass('d1-image--disabled')
    await expect(images[6].querySelector('.ui-sys-flags--VN')).toBeInTheDocument()

    // 7-9. Solid hex colors applied via background-color style and combined with turn, disabled, alt
    await expect(images[7]).toHaveClass('d1-image--type--color')
    await expect(images[7].style.backgroundColor).toBeTruthy()

    await expect(images[8]).toHaveClass('d1-image--type--color')
    await expect(images[8]).toHaveClass('d1-image--disabled')
    await expect(images[8].style.backgroundColor).toBeTruthy()

    await expect(images[9]).toHaveClass('d1-image--type--color')
    await expect(images[9]).toHaveClass('d1-image--turn')
    await expect(images[9]).toHaveClass('d1-image--disabled')
    await expect(images[9]).toHaveAttribute('aria-label', 'Orange swatch')
    await expect(images[9].style.backgroundColor).toBeTruthy()
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Объекты File, PDF File, Uint8Array и ArrayBuffer',
  render: () => ({
    components: { D1Image },
    setup() {
      const svgMarkup = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="24" fill="#00897B"/><circle cx="60" cy="60" r="32" fill="#FFFFFF"/></svg>'
      const svgBytes = new Uint8Array([...svgMarkup].map(c => c.charCodeAt(0)))
      const svgBuffer = svgBytes.buffer.slice(0)
      const svgFile = new File([svgMarkup], 'badge.svg', { type: 'image/svg+xml' })
      const pdfContent = '%PDF-1.4\\n1 0 obj\\n<< /Type /Catalog /Pages 2 0 R >>\\nendobj\\n2 0 obj\\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\\nendobj\\n3 0 obj\\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 150] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\\nendobj\\n4 0 obj\\n<< /Length 40 >>\\nstream\\nBT\\n/F1 18 Tf\\n24 70 Td\\n(DXT UI PDF) Tj\\nET\\nendstream\\nendobj\\n5 0 obj\\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\\nendobj\\nxref\\n0 6\\n0000000000 65535 f \\n0000000009 00000 n \\n0000000058 00000 n \\n0000000115 00000 n \\n0000000241 00000 n \\n0000000331 00000 n \\ntrailer\\n<< /Size 6 /Root 1 0 R >>\\nstartxref\\n401\\n%%EOF'
      const pdfFile = new File([pdfContent], 'document.pdf', { type: 'application/pdf' })

      return {
        svgBytes,
        svgBuffer,
        svgFile,
        pdfFile
      }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">Uint8Array (background)</div>
            <D1Image :value="svgBytes" size="contain"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">Uint8Array (tag-img)</div>
            <D1Image :value="svgBytes" size="contain" tag-img alt="SVG from Uint8Array"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">ArrayBuffer (background)</div>
            <D1Image :value="svgBuffer" size="cover"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">ArrayBuffer (tag-img + disabled)</div>
            <D1Image :value="svgBuffer" size="contain" tag-img disabled turn alt="SVG from ArrayBuffer"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">File (background)</div>
            <D1Image :value="svgFile" size="contain"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">File (tag-img)</div>
            <D1Image :value="svgFile" size="contain" tag-img alt="SVG from File"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">File + disabled + turn</div>
            <D1Image :value="svgFile" size="cover" disabled turn alt="Disabled file image"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">PDF File</div>
            <D1Image :value="pdfFile"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const images = canvasElement.querySelectorAll<HTMLElement>('.d1-image')
    await expect(images.length).toBe(8)

    // 0. Uint8Array background mode: type array, no img, role="img", aria-hidden
    await expect(images[0]).toHaveClass('d1-image--type--array')
    await expect(images[0]).toHaveClass('d1-image--size--contain')
    await expect(images[0].querySelector('img')).toBeNull()
    await expect(images[0]).toHaveAttribute('role', 'img')
    await expect(images[0]).toHaveAttribute('aria-hidden', 'true')

    // 1. Uint8Array tag-img mode: type array, img tag with alt attribute
    await expect(images[1]).toHaveClass('d1-image--type--array')
    await expect(images[1]).toHaveClass('d1-image--img')
    await expect(images[1]).toHaveClass('d1-image--size--contain')
    const arrayImg = images[1].querySelector('img')
    await expect(arrayImg).toBeInTheDocument()
    await expect(arrayImg).toHaveAttribute('alt', 'SVG from Uint8Array')

    // 2. ArrayBuffer background mode
    await expect(images[2]).toHaveClass('d1-image--type--array')
    await expect(images[2]).toHaveClass('d1-image--size--cover')
    await expect(images[2].querySelector('img')).toBeNull()

    // 3. ArrayBuffer tag-img + disabled + turn
    await expect(images[3]).toHaveClass('d1-image--type--array')
    await expect(images[3]).toHaveClass('d1-image--img')
    await expect(images[3]).toHaveClass('d1-image--disabled')
    await expect(images[3]).toHaveClass('d1-image--turn')
    await expect(images[3].querySelector('img')).toHaveAttribute('alt', 'SVG from ArrayBuffer')

    // 4. File background mode: type file, no img
    await expect(images[4]).toHaveClass('d1-image--type--file')
    await expect(images[4]).toHaveClass('d1-image--size--contain')
    await expect(images[4].querySelector('img')).toBeNull()

    // 5. File tag-img mode: type file, img tag with alt attribute
    await expect(images[5]).toHaveClass('d1-image--type--file')
    await expect(images[5]).toHaveClass('d1-image--img')
    const fileImg = images[5].querySelector('img')
    await expect(fileImg).toHaveAttribute('alt', 'SVG from File')

    // 6. File background + disabled + turn + alt
    await expect(images[6]).toHaveClass('d1-image--type--file')
    await expect(images[6]).toHaveClass('d1-image--size--cover')
    await expect(images[6]).toHaveClass('d1-image--disabled')
    await expect(images[6]).toHaveClass('d1-image--turn')
    await expect(images[6]).toHaveAttribute('aria-label', 'Disabled file image')

    // 7. PDF File instance: type pdf and embedded <object>
    await expect(images[7]).toHaveClass('d1-image--type--pdf')
    await expect(images[7].querySelector('object')).toBeInTheDocument()
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Визуальные состояния и комбинации (turn, disabled, hide, static)',
  render: () => ({
    components: { D1Image },
    setup() {
      return {
        image1
      }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">Default</div>
            <D1Image value="expand_more"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">turn</div>
            <D1Image value="expand_more" turn/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1Image value="expand_more" disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">hide</div>
            <D1Image value="expand_more" hide/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">static</div>
            <D1Image value="expand_more" static/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">turn + disabled</div>
            <D1Image value="expand_more" turn disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">turn + hide</div>
            <D1Image value="expand_more" turn hide/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">disabled + hide</div>
            <D1Image value="expand_more" disabled hide/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">turn + disabled + hide</div>
            <D1Image value="expand_more" turn disabled hide/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">static + turn + disabled</div>
            <D1Image value="expand_more" static turn disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">static + turn + disabled + hide</div>
            <D1Image value="expand_more" static turn disabled hide/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">Image (bg) + turn + disabled</div>
            <D1Image :value="image1" size="cover" turn disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">Image (tag-img) + turn + disabled</div>
            <D1Image :value="image1" tag-img size="contain" turn disabled alt="Rotated disabled image"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">Image (tag-img) + static</div>
            <D1Image :value="image1" tag-img static size="contain" alt="Static layout image"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">Image (tag-img) + static + turn + disabled</div>
            <D1Image :value="image1" tag-img static turn disabled size="cover" alt="Static rotated disabled"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const images = canvasElement.querySelectorAll<HTMLElement>('.d1-image')
    await expect(images.length).toBe(15)

    // 0. Default state: clean classes without modifier flags
    await expect(images[0]).not.toHaveClass('d1-image--turn')
    await expect(images[0]).not.toHaveClass('d1-image--disabled')
    await expect(images[0]).not.toHaveClass('d1-image--hide')
    await expect(images[0]).not.toHaveClass('d1-image--static')

    // 1. turn modifier
    await expect(images[1]).toHaveClass('d1-image--turn')
    await expect(images[1]).not.toHaveClass('d1-image--disabled')

    // 2. disabled modifier
    await expect(images[2]).toHaveClass('d1-image--disabled')
    await expect(images[2]).not.toHaveClass('d1-image--turn')

    // 3. hide modifier
    await expect(images[3]).toHaveClass('d1-image--hide')

    // 4. static positioning modifier
    await expect(images[4]).toHaveClass('d1-image--static')

    // 5. turn + disabled
    await expect(images[5]).toHaveClass('d1-image--turn')
    await expect(images[5]).toHaveClass('d1-image--disabled')

    // 6. turn + hide
    await expect(images[6]).toHaveClass('d1-image--turn')
    await expect(images[6]).toHaveClass('d1-image--hide')

    // 7. disabled + hide
    await expect(images[7]).toHaveClass('d1-image--disabled')
    await expect(images[7]).toHaveClass('d1-image--hide')

    // 8. turn + disabled + hide
    await expect(images[8]).toHaveClass('d1-image--turn')
    await expect(images[8]).toHaveClass('d1-image--disabled')
    await expect(images[8]).toHaveClass('d1-image--hide')

    // 9. static + turn + disabled
    await expect(images[9]).toHaveClass('d1-image--static')
    await expect(images[9]).toHaveClass('d1-image--turn')
    await expect(images[9]).toHaveClass('d1-image--disabled')

    // 10. static + turn + disabled + hide
    await expect(images[10]).toHaveClass('d1-image--static')
    await expect(images[10]).toHaveClass('d1-image--turn')
    await expect(images[10]).toHaveClass('d1-image--disabled')
    await expect(images[10]).toHaveClass('d1-image--hide')

    // 11. Image (background) + size="cover" + turn + disabled
    await expect(images[11]).toHaveClass('d1-image--type--image')
    await expect(images[11]).toHaveClass('d1-image--background')
    await expect(images[11]).toHaveClass('d1-image--size--cover')
    await expect(images[11]).toHaveClass('d1-image--turn')
    await expect(images[11]).toHaveClass('d1-image--disabled')

    // 12. Image (tag-img) + size="contain" + turn + disabled
    await expect(images[12]).toHaveClass('d1-image--type--image')
    await expect(images[12]).toHaveClass('d1-image--img')
    await expect(images[12]).toHaveClass('d1-image--size--contain')
    await expect(images[12]).toHaveClass('d1-image--turn')
    await expect(images[12]).toHaveClass('d1-image--disabled')
    await expect(images[12].querySelector('img')).toHaveAttribute('alt', 'Rotated disabled image')

    // 13. Image (tag-img) + static + size="contain"
    await expect(images[13]).toHaveClass('d1-image--img')
    await expect(images[13]).toHaveClass('d1-image--static')
    await expect(images[13]).toHaveClass('d1-image--size--contain')
    await expect(images[13].querySelector('img')).toHaveAttribute('alt', 'Static layout image')

    // 14. Image (tag-img) + static + turn + disabled + size="cover"
    await expect(images[14]).toHaveClass('d1-image--img')
    await expect(images[14]).toHaveClass('d1-image--static')
    await expect(images[14]).toHaveClass('d1-image--turn')
    await expect(images[14]).toHaveClass('d1-image--disabled')
    await expect(images[14]).toHaveClass('d1-image--size--cover')
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Режимы фона, кадрирование coordinator и позиционирование',
  render: () => ({
    components: { D1Image },
    setup() {
      return {
        image1
      }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">bg: auto</div>
            <D1Image :value="image1" size="auto"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">bg: contain</div>
            <D1Image :value="image1" size="contain"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">bg: cover</div>
            <D1Image :value="image1" size="cover"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">coordinator [25]</div>
            <D1Image :value="image1" :coordinator="[25]"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">coordinator [20, 35]</div>
            <D1Image :value="image1" :coordinator="[20, 35]"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">coordinator [10, 25, 40]</div>
            <D1Image :value="image1" :coordinator="[10, 25, 40]"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">coordinator [15, 20, 25, 30]</div>
            <D1Image :value="image1" :coordinator="[15, 20, 25, 30]"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">bg: x only</div>
            <D1Image :value="image1" size="cover" x="20%"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">bg: y only</div>
            <D1Image :value="image1" size="cover" y="80%"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">bg: x + y</div>
            <D1Image :value="image1" size="cover" x="20%" y="80%"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">coordinator priority over x, y</div>
            <D1Image :value="image1" :coordinator="[10, 20, 30, 40]" x="10%" y="90%"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">tag-img + coordinator [10, 25, 40]</div>
            <D1Image :value="image1" tag-img :coordinator="[10, 25, 40]" alt="Cropped img"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">tag-img + x only</div>
            <D1Image :value="image1" tag-img size="cover" x="30%" alt="Offset X img"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">tag-img + y only</div>
            <D1Image :value="image1" tag-img size="cover" y="70%" alt="Offset Y img"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const images = canvasElement.querySelectorAll<HTMLElement>('.d1-image')
    await expect(images.length).toBe(14)

    // 0-10. Background rendering items (no <img> tags)
    for (let index = 0; index <= 10; index++) {
      await expect(images[index].querySelector('img')).toBeNull()
      await expect(images[index]).toHaveClass('d1-image--background')
    }

    // Size classes
    await expect(images[0]).toHaveClass('d1-image--size--auto')
    await expect(images[1]).toHaveClass('d1-image--size--contain')
    await expect(images[2]).toHaveClass('d1-image--size--cover')

    // Coordinator 1, 2, 3, 4 values: verifies computed background positioning
    await expect(images[3].style.backgroundPositionX).toBe('50%')
    await expect(images[3].style.backgroundPositionY).toBe('50%')

    await expect(images[4].style.backgroundPositionX).toBe('50%')
    await expect(images[4].style.backgroundPositionY).toBe('50%')

    await expect(images[5].style.backgroundPositionX).toBe('50%')
    await expect(images[5].style.backgroundPositionY).toBe('20%')

    await expect(images[6].style.backgroundPositionX).toBe('60%')
    await expect(images[6].style.backgroundPositionY).toBe('37.5%')

    // x only, y only, and x + y positioning styles on root element
    await expect(images[7].style.backgroundPositionX).toBe('20%')
    await expect(images[7].style.backgroundPositionY).toBe('center')

    await expect(images[8].style.backgroundPositionX).toBe('center')
    await expect(images[8].style.backgroundPositionY).toBe('80%')

    await expect(images[9].style.backgroundPositionX).toBe('20%')
    await expect(images[9].style.backgroundPositionY).toBe('80%')

    // Coordinator takes priority over explicit x and y props ([10, 20, 30, 40] -> 60%, 40%)
    await expect(images[10].style.backgroundPositionX).toBe('66.6667%')
    await expect(images[10].style.backgroundPositionY).toBe('25%')

    // 11-13. tag-img combined with coordinator, x only, and y only
    const img11 = images[11].querySelector('img')
    await expect(img11).toBeInTheDocument()
    await expect(img11?.style.objectPosition).toBe('50% 20%')
    await expect(img11?.style.getPropertyValue('--sys-transform-originX')).toBe('50%')
    await expect(img11?.style.getPropertyValue('--sys-transform-originY')).toBe('20%')

    const img12 = images[12].querySelector('img')
    await expect(img12).toBeInTheDocument()
    await expect(img12?.style.getPropertyValue('--sys-transform-originX')).toBe('30%')
    await expect(img12?.style.getPropertyValue('--sys-transform-originY')).toBe('center')

    const img13 = images[13].querySelector('img')
    await expect(img13).toBeInTheDocument()
    await expect(img13?.style.getPropertyValue('--sys-transform-originX')).toBe('center')
    await expect(img13?.style.getPropertyValue('--sys-transform-originY')).toBe('70%')
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Источники picture, srcset, декодирование, приоритет и ленивая загрузка',
  render: () => ({
    components: { D1Image },
    setup() {
      return {
        image1,
        image2,
        pictureSources: [
          { src: image2, srcset: image2, media: '(width >= 640px)', type: 'image/jpeg', sizes: '100vw', width: 640, height: 480 },
          { src: image1, srcset: image1, media: '(width >= 320px)', type: 'image/jpeg', sizes: '50vw', width: 320, height: 240 }
        ]
      }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">picture (array)</div>
            <D1Image :value="image1" :picture="pictureSources" tag-img alt="Art direction picture"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">picture (record + CSS unit)</div>
            <D1Image :value="image1" :picture="{ '64rem': image2, '48rem': image1 }" tag-img lazy decoding="async" fetch-priority="high" alt="Breakpoint record picture"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">picture without tag-img</div>
            <D1Image :value="image1" :picture="{ 768: image2 }" alt="Background fallback"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">srcset (width keys)</div>
            <D1Image :value="image1" :srcset="{ 320: image1, 640: image2 }" tag-img alt="Width descriptor srcset"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">srcset (string)</div>
            <D1Image :value="image1" :srcset="image1 + ' 1x, ' + image2 + ' 2x'" tag-img/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">decoding="sync" + high</div>
            <D1Image :value="image1" tag-img decoding="sync" fetch-priority="high" alt="Sync high priority"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">decoding="auto" + auto</div>
            <D1Image :value="image1" tag-img decoding="auto" fetch-priority="auto" alt="Auto decoding and priority"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">lazy + preload-offset (tag-img)</div>
            <D1Image :value="image2" tag-img lazy preload-offset="512px" decoding="async" fetch-priority="low" alt="Lazy preloaded"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">lazy + preload-offset (bg)</div>
            <D1Image :value="image2" lazy preload-offset="256px" size="contain" alt="Lazy background"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const images = canvasElement.querySelectorAll<HTMLElement>('.d1-image')
    await expect(images.length).toBe(9)

    // 0. Picture tag (array): source elements with media query, type, sizes, width, height
    await expect(images[0].tagName.toLowerCase()).toBe('picture')
    const sources0 = images[0].querySelectorAll('source')
    await expect(sources0.length).toBe(2)
    await expect(sources0[0]).toHaveAttribute('media', '(width >= 640px)')
    await expect(sources0[0]).toHaveAttribute('type', 'image/jpeg')
    await expect(sources0[0]).toHaveAttribute('sizes', '100vw')
    await expect(sources0[0]).toHaveAttribute('width', '640')
    await expect(sources0[0]).toHaveAttribute('height', '480')
    await expect(images[0].querySelector('img')).toHaveAttribute('alt', 'Art direction picture')

    // 1. Picture tag (record with CSS unit keys) + lazy + decoding + fetchPriority
    await expect(images[1].tagName.toLowerCase()).toBe('picture')
    const sources1 = images[1].querySelectorAll('source')
    await expect(sources1.length).toBe(2)
    await expect(sources1[0]).toHaveAttribute('media', '(width >= 64rem)')
    await expect(sources1[1]).toHaveAttribute('media', '(width >= 48rem)')
    const img1 = images[1].querySelector('img')
    await expect(img1).toHaveAttribute('loading')
    await expect(img1).toHaveAttribute('decoding', 'async')
    await expect(img1).toHaveAttribute('fetchpriority', 'high')

    // 2. Picture prop without tag-img falls back to span background mode
    await expect(images[2].tagName.toLowerCase()).toBe('span')
    await expect(images[2]).toHaveClass('d1-image--background')
    await expect(images[2].querySelector('img')).toBeNull()
    await expect(images[2]).toHaveAttribute('aria-label', 'Background fallback')

    // 3. Srcset object with width descriptor numbers (320w, 640w)
    const img3 = images[3].querySelector('img')
    await expect(img3).toHaveAttribute('alt', 'Width descriptor srcset')
    await expect(img3?.getAttribute('srcset')).toContain('320w')
    await expect(img3?.getAttribute('srcset')).toContain('640w')

    // 4. Srcset raw string and default empty alt when alt is omitted
    const img4 = images[4].querySelector('img')
    await expect(img4).toHaveAttribute('alt', '')
    await expect(img4?.getAttribute('srcset')).toContain('1x')
    await expect(img4?.getAttribute('srcset')).toContain('2x')

    // 5. Decoding="sync" and fetchPriority="high"
    const img5 = images[5].querySelector('img')
    await expect(img5).toHaveAttribute('decoding', 'sync')
    await expect(img5).toHaveAttribute('fetchpriority', 'high')
    await expect(img5).toHaveAttribute('alt', 'Sync high priority')

    // 6. Decoding="auto" and fetchPriority="auto"
    const img6 = images[6].querySelector('img')
    await expect(img6).toHaveAttribute('decoding', 'auto')
    await expect(img6).toHaveAttribute('fetchpriority', 'auto')
    await expect(img6).toHaveAttribute('alt', 'Auto decoding and priority')

    // 7. Lazy loading + preloadOffset + decoding="async" + fetchPriority="low" on tag-img
    const img7 = images[7].querySelector('img')
    await expect(img7).toHaveAttribute('loading')
    await expect(img7).toHaveAttribute('decoding', 'async')
    await expect(img7).toHaveAttribute('fetchpriority', 'low')
    await expect(img7).toHaveAttribute('alt', 'Lazy preloaded')

    // 8. Lazy loading + preloadOffset + size="contain" + alt on background mode
    await expect(images[8]).toHaveClass('d1-image--type--image')
    await expect(images[8]).toHaveClass('d1-image--size--contain')
    await expect(images[8]).toHaveAttribute('aria-label', 'Lazy background')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Комбинации адаптивного масштабирования',
  render: () => ({
    components: { D1Image },
    setup() {
      return {
        phone1,
        phone2,
        phone3
      }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">objectWidth (X-axis)</div>
            <D1Image :value="phone1" adaptive object-width="76.2" adaptive-group="phones-x" adaptive-always/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">objectHeight (Y-axis)</div>
            <D1Image :value="phone2" adaptive object-height="150" adaptive-group="phones-y" adaptive-always/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">width + height + tag-img</div>
            <D1Image :value="phone3" adaptive object-width="129.9" object-height="160" adaptive-group="tablets-xy" adaptive-always tag-img alt="Adaptive tablet"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">adaptive + turn + disabled (bg)</div>
            <D1Image :value="phone1" adaptive object-width="76.2" adaptive-group="phones-state" adaptive-always turn disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">adaptive + turn + disabled (tag-img)</div>
            <D1Image :value="phone2" adaptive :object-width="71.9" :object-height="150" adaptive-group="phones-state" adaptive-always tag-img turn disabled alt="Adaptive rotated disabled"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const images = canvasElement.querySelectorAll<HTMLElement>('.d1-image')
    await expect(images.length).toBe(5)

    // All items have adaptive class
    for (const image of images) {
      await expect(image).toHaveClass('d1-image--adaptive')
    }

    // 0. X-axis adaptive background
    await expect(images[0]).toHaveClass('d1-image--background')

    // 1. Y-axis adaptive background (objectHeight only)
    await expect(images[1]).toHaveClass('d1-image--background')

    // 2. Adaptive tag-img with both objectWidth and objectHeight
    await expect(images[2]).toHaveClass('d1-image--img')
    await expect(images[2].querySelector('img')).toHaveAttribute('alt', 'Adaptive tablet')

    // 3. Adaptive background combined with turn and disabled
    await expect(images[3]).toHaveClass('d1-image--background')
    await expect(images[3]).toHaveClass('d1-image--turn')
    await expect(images[3]).toHaveClass('d1-image--disabled')

    // 4. Adaptive tag-img combined with turn and disabled
    await expect(images[4]).toHaveClass('d1-image--img')
    await expect(images[4]).toHaveClass('d1-image--turn')
    await expect(images[4]).toHaveClass('d1-image--disabled')
    await expect(images[4].querySelector('img')).toHaveAttribute('alt', 'Adaptive rotated disabled')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Событие load и публичные методы',
  render: () => ({
    components: { D1Image },
    setup() {
      const imageRef = ref<ImageExpose>()
      const currentSource = ref<string | null>(image1)
      const loadEventInfo = ref('Waiting for load...')
      const exposedType = computed(() => imageRef.value?.getType() ?? 'empty')
      const hasExposedData = computed(() => Boolean(imageRef.value?.getData()))

      const onLoad = (event: ImageEventData) => {
        const dimensions = typeof event.image === 'object' && event.image
          ? \`\${event.image.width}x\${event.image.height}\`
          : String(event.image ?? '')
        loadEventInfo.value = \`type: \${event.type}, data: \${dimensions}\`
      }

      return {
        image1,
        image2,
        imageRef,
        currentSource,
        loadEventInfo,
        exposedType,
        hasExposedData,
        onLoad
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="currentSource = image1">Image 1</button>
            <button class="wiki-storybook-button" @click="currentSource = image2">Image 2</button>
            <button class="wiki-storybook-button" @click="currentSource = 'home'">Icon</button>
            <button class="wiki-storybook-button" @click="currentSource = 'flag-vn'">Flag</button>
            <button class="wiki-storybook-button" @click="currentSource = null">Clear</button>
            <span>Last @load: {{ loadEventInfo }}</span>
            <span class="exposed-value">Type: {{ exposedType }} | Data: {{ hasExposedData }}</span>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--md">
            <D1Image
              ref="imageRef"
              :value="currentSource"
              :srcset="currentSource ? { '1x': currentSource } : undefined"
              size="contain"
              tag-img
              lazy
              @load="onLoad"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const component = canvasElement.querySelector<HTMLElement>('.d1-image')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveClass('d1-image--size--contain')
    await expect(component).toHaveClass('d1-image--type--image')

    const exposed = canvasElement.querySelector('.exposed-value')
    const checkLoad = async (source: string, width: number, height: number) => {
      const image = canvas.getByAltText<HTMLImageElement>('')
      await expect(image).toHaveAttribute('srcset', source + ' 1x')
      // JSDOM does not decode images. Supply the fixture dimensions on this element only.
      if ('jsdom' in globalThis) {
        Object.defineProperties(image, {
          complete: { value: true },
          currentSrc: { value: source },
          naturalWidth: { value: width },
          naturalHeight: { value: height }
        })
        await fireEvent.load(image)
      }
      await waitFor(async () => {
        await expect(canvasElement).toHaveTextContent('Last @load: type: image, data: ' + width + 'x' + height)
        await expect(exposed).toHaveTextContent('Type: image | Data: true')
      })
    }

    await checkLoad(image1, 1419, 2048)

    await step('Switch source to Icon', async () => {
      const iconButton = canvas.getByRole('button', { name: 'Icon' })
      await userEvent.click(iconButton)
      await expect(component).toHaveClass('d1-image--type--outlined')
      await expect(component).toHaveClass('material-symbols-outlined')
      await expect(component?.textContent?.trim()).toBe('home')
      await waitFor(() => expect(exposed).toHaveTextContent('Type: outlined | Data: false'))
    })

    await step('Switch source to Flag', async () => {
      const flagButton = canvas.getByRole('button', { name: 'Flag' })
      await userEvent.click(flagButton)
      await expect(component).toHaveClass('d1-image--type--flag')
      await waitFor(() => expect(exposed).toHaveTextContent('Type: flag | Data: true'))
    })

    await step('Switch source to Image 2', async () => {
      const image2Button = canvas.getByRole('button', { name: 'Image 2' })
      await userEvent.click(image2Button)
      await expect(component).toHaveClass('d1-image--type--image')
      await checkLoad(image2, 2048, 1346)
    })

    await step('Clear source with null', async () => {
      const clearButton = canvas.getByRole('button', { name: 'Clear' })
      await userEvent.click(clearButton)
      await expect(component).not.toHaveClass('d1-image--type--image')
      await expect(component).not.toHaveClass('d1-image--type--outlined')
      await expect(component).not.toHaveClass('d1-image--type--flag')
      await waitFor(() => expect(exposed).toHaveTextContent('Type: empty | Data: false'))
    })

    await step('Switch back to Image 1', async () => {
      const image1Button = canvas.getByRole('button', { name: 'Image 1' })
      await userEvent.click(image1Button)
      await expect(component).toHaveClass('d1-image--type--image')
      await checkLoad(image1, 1419, 2048)
    })
  }
}`,...X.parameters?.docs?.source}}}})))()}export{V as a,k as c,B as i,A as l,R as n,z as o,H as r,Q as s,j as t};