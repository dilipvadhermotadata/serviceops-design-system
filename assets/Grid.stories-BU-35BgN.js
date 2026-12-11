import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{N as t,t as n}from"./vue.esm-bundler-DNBgFaE9.js";import{i as r,n as i,r as a,t as o}from"./Row-DiqdkYmW.js";import{n as s,t as c}from"./iframe-Be0r8N0f.js";import{n as l,r as u,t as d}from"./VariantSheet-D-YiejSQ.js";import{n as f,t as p}from"./variant-items-BNO6Iy1r.js";var m,h=e((()=>{i(),c(),i(),m=s(o)})),g,_=e((()=>{r(),c(),r(),g=s(a)})),v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P;e((()=>{n(),l(),p(),h(),_(),v={title:`Layout/Grid`,component:m,subcomponents:{MCol:g},argTypes:{gutter:{control:`object`,description:"Horizontal gap in px, a responsive object `{ xs, sm, md, lg }`, or `[h, v]`. Default `{ xs: 8, sm: 24, md: 12, lg: 12 }`."},align:{control:`inline-radio`,options:[void 0,`top`,`center`,`bottom`],description:"Vertical alignment (`center` → Ant `middle`)"},justify:{control:`select`,options:[void 0,`start`,`end`,`center`,`space-around`,`space-between`,`space-evenly`]},type:{control:!1,description:"Legacy, always `flex`"}},args:{gutter:16},render:e=>({components:{MRow:m,MCol:g},setup:()=>({args:e}),template:`
      <MRow v-bind="args">
        <MCol :size="4"><div class="sb-cell">size 4</div></MCol>
        <MCol :size="4"><div class="sb-cell">size 4</div></MCol>
        <MCol :size="4"><div class="sb-cell">size 4</div></MCol>
      </MRow>`}),decorators:[()=>({template:`
        <div>
          <component is="style">
            .sb-cell { background: var(--primary-alt, #e6f0ff); color: var(--primary, #1677ff); border-radius: 4px;
                       padding: 10px 8px; text-align: center; font-size: 12px; font-weight: 600; margin-bottom: 8px; }
            .sb-cell.alt { background: var(--neutral-lightest, #eef0f3); color: var(--page-text-color); }
          </component>
          <story />
        </div>`})],parameters:{docs:{description:{component:'`MRow` / `MCol` lay out forms and detail panels on a **12-column** grid.\nEvery column size (`size`, `offset`, `push`, `pull`, `xs`…`xxl`) is doubled\ninternally onto Ant\'s 24-column grid, so `size="6"` is half the row.\nA column without `size` grows to fill the remaining space; `autoSize`\nshrinks it to its content. Use it for form field layout; for simple inline\ngroups prefer flex utility classes (`flex`, `gap-2`).'}}}},y={},b={render:()=>({components:{MRow:m,MCol:g},setup:()=>({rows:[[12],[6,6],[4,4,4],[3,3,3,3],[8,4],[2,2,2,2,2,2]]}),template:`
      <div>
        <MRow v-for="(row, i) in rows" :key="i" :gutter="16">
          <MCol v-for="(s, j) in row" :key="j" :size="s"><div class="sb-cell" :class="{ alt: j % 2 }">{{ s }}</div></MCol>
        </MRow>
      </div>`})},x={render:()=>({components:{MRow:m,MCol:g},setup:()=>({gutters:[0,8,16,24,32]}),template:`
      <div>
        <template v-for="g in gutters" :key="g">
          <div class="sb-label">gutter {{ g }}</div>
          <MRow :gutter="g">
            <MCol v-for="n in 4" :key="n" :size="3"><div class="sb-cell">3</div></MCol>
          </MRow>
        </template>
        <div class="sb-label">gutter [16, 16] — horizontal and vertical</div>
        <MRow :gutter="[16, 16]">
          <MCol v-for="n in 6" :key="n" :size="4"><div class="sb-cell" style="margin:0">4</div></MCol>
        </MRow>
      </div>`})},S={render:()=>({components:{MRow:m,MCol:g},template:`
      <div>
        <div class="sb-label">fixed + fill</div>
        <MRow :gutter="16">
          <MCol :size="3"><div class="sb-cell">size 3</div></MCol>
          <MCol><div class="sb-cell alt">no size — fills remaining space</div></MCol>
        </MRow>
        <div class="sb-label">fill + autoSize</div>
        <MRow :gutter="16" align="center">
          <MCol><MInput placeholder="Search requests by subject or ID" /></MCol>
          <MCol auto-size><MButton>Search</MButton></MCol>
        </MRow>
      </div>`})},C={render:()=>({components:{MRow:m,MCol:g},template:`
      <div>
        <div class="sb-label">offset</div>
        <MRow :gutter="16"><MCol :size="4" :offset="4"><div class="sb-cell">size 4, offset 4</div></MCol></MRow>
        <MRow :gutter="16"><MCol :size="3" :offset="9"><div class="sb-cell">size 3, offset 9</div></MCol></MRow>
        <div class="sb-label">push / pull (visual reorder)</div>
        <MRow :gutter="16">
          <MCol :size="9" :push="3"><div class="sb-cell">1st in DOM — size 9 push 3</div></MCol>
          <MCol :size="3" :pull="9"><div class="sb-cell alt">2nd in DOM — size 3 pull 9</div></MCol>
        </MRow>
      </div>`})},w={render:()=>({components:{MRow:m,MCol:g},setup:()=>({justifies:[`start`,`center`,`end`,`space-between`,`space-around`]}),template:`
      <div>
        <template v-for="j in justifies" :key="j">
          <div class="sb-label">justify="{{ j }}"</div>
          <MRow :gutter="8" :justify="j" style="background:var(--neutral-lightest,#f5f5f5)">
            <MCol :size="2"><div class="sb-cell" style="margin:0">2</div></MCol>
            <MCol :size="2"><div class="sb-cell" style="margin:0">2</div></MCol>
            <MCol :size="2"><div class="sb-cell" style="margin:0">2</div></MCol>
          </MRow>
        </template>
        <div class="sb-label">align="center"</div>
        <MRow :gutter="8" align="center" style="background:var(--neutral-lightest,#f5f5f5)">
          <MCol :size="4"><div class="sb-cell" style="margin:0;height:80px">tall</div></MCol>
          <MCol :size="4"><div class="sb-cell" style="margin:0">short</div></MCol>
          <MCol :size="4"><div class="sb-cell" style="margin:0;height:40px">medium</div></MCol>
        </MRow>
      </div>`})},T={render:()=>({components:{MRow:m,MCol:g},template:`
      <MRow :gutter="16">
        <MCol v-for="n in 4" :key="n" :xs="12" :sm="6" :md="4" :lg="3">
          <div class="sb-cell" :class="{ alt: n % 2 === 0 }">xs 12 · sm 6 · md 4 · lg 3</div>
        </MCol>
      </MRow>`})},E={render:()=>({components:{MRow:m,MCol:g},template:`
      <div style="max-width:880px">
        <MRow :gutter="16">
          <MCol :size="12">
            <label class="block mb-1">Subject</label>
            <MInput model-value="Unable to connect to VPN from home office" class="mb-3" />
          </MCol>
          <MCol :size="6">
            <label class="block mb-1">Requester</label>
            <MInput model-value="Priya Nair" class="mb-3" />
          </MCol>
          <MCol :size="6">
            <label class="block mb-1">Department</label>
            <MInput model-value="Finance" class="mb-3" />
          </MCol>
          <MCol :size="4">
            <label class="block mb-1">Priority</label>
            <MInput model-value="High" />
          </MCol>
          <MCol :size="4">
            <label class="block mb-1">Urgency</label>
            <MInput model-value="Medium" />
          </MCol>
          <MCol :size="4">
            <label class="block mb-1">Impact</label>
            <MInput model-value="On Department" />
          </MCol>
        </MRow>
      </div>`})},D=Array.from({length:12},(e,t)=>t+1),O=(e,n)=>t(`div`,{class:[`sb-cell`,n&&`alt`]},e),k=e=>t(`div`,{style:`width:${e.w||240}px;border:1px dashed var(--border-color);padding:4px 4px 0`},[t(m,{gutter:8},()=>[t(g,e.col,()=>O(e.text)),e.filler!==!1&&t(g,null,()=>O(`rest`,!0))])]),k.props=[`col`,`text`,`w`,`filler`],A=e=>t(`div`,{style:`width:240px;border:1px dashed var(--border-color);padding:4px`},[t(m,{gutter:8,...e.row},()=>[t(g,{size:3},()=>t(`div`,{class:`sb-cell`,style:`margin:0;padding:18px 8px`},`A`)),t(g,{size:3},()=>t(`div`,{class:`sb-cell alt`,style:`margin:0`},`B`))])]),A.props=[`row`],j=(e,t,n)=>f(`MCol`,e,t,{propsFor:t=>({col:{[e]:Number(t)},text:`${e} ${t}`,w:n})}),M=(e,t,n)=>f(`MRow`,e,t,{default:n,propsFor:t=>({row:{[e]:isNaN(t)?t:Number(t)}})}),N=d({component:k,name:`MCol`,intro:`MCol is used ${u(`MCol`).uses.toLocaleString(`en-US`)} times and MRow ${u(`MRow`).uses.toLocaleString(`en-US`)} times. Sizes are out of 12 (doubled onto Ant's 24 grid). Grey chip = uses in the product code. Red = offered but never used. Amber = written in the product but outside what MCol/MRow support.`,sections:[{title:`MCol size`,hint:`1–12; 21 and 24 overflow the 12-column grid`,items:j(`size`,D)},{title:`MCol autoSize`,hint:`shrinks the column to its content`,items:f(`MCol`,`autoSize`,[!0],{propsFor:()=>({col:{autoSize:!0},text:`autoSize`})})},...[`xs`,`sm`,`md`,`lg`,`xl`,`xxl`].map(e=>({title:`MCol ${e} (breakpoint)`,hint:`out of 12, like size`,items:j(e,D,160)})),{title:`MCol span`,hint:`not an MCol prop: passes straight to Ant on the 24-column grid, so span 12 = half, not full`,items:f(`MCol`,`span`,[],{propsFor:e=>({col:{span:Number(e)},text:`span ${e}`})})},{title:`MCol: other attributes written in the product`,hint:`not MCol props (xsm, gutter, align); they do nothing`,items:[...f(`MCol`,`xsm`,[],{propsFor:()=>({col:{},text:`xsm`})}).map(e=>({...e,label:`xsm=${e.label}`})),...f(`MCol`,`gutter`,[],{propsFor:()=>({col:{},text:`gutter`})}).map(e=>({...e,label:`gutter=${e.label}`})),...f(`MCol`,`align`,[],{propsFor:()=>({col:{},text:`align`})}).map(e=>({...e,label:`align=${e.label}`}))]},{title:`MRow gutter (px)`,hint:`default is responsive { xs: 8, sm: 24, md: 12, lg: 12 }`,component:A,items:[{label:`(default)`,props:{row:{}},count:u(`MRow`).props.gutter?.[`(not set)`]||0},...M(`gutter`,[0,5,6,8,12,16,24,32])]},{title:`MRow justify`,component:A,items:M(`justify`,[`start`,`end`,`center`,`space-around`,`space-between`,`space-evenly`],`start`)},{title:`MRow align`,hint:`center is mapped to Ant "middle"`,component:A,items:M(`align`,[`top`,`middle`,`center`,`bottom`,`stretch`],`top`)},{title:`MRow type`,hint:`legacy prop, always flex: writing it does nothing`,component:A,items:M(`type`,[`flex`],`flex`)},{title:`MRow size`,hint:`not an MRow prop`,component:A,items:M(`size`,[])}]}),P=[`Playground`,`ColumnSizes`,`Gutters`,`AutoSize`,`OffsetPushPull`,`AlignAndJustify`,`Responsive`,`FormLayout`,`AllVariants`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MRow, MCol },
    setup: () => ({ rows: [[12], [6, 6], [4, 4, 4], [3, 3, 3, 3], [8, 4], [2, 2, 2, 2, 2, 2]] }),
    template: \`
      <div>
        <MRow v-for="(row, i) in rows" :key="i" :gutter="16">
          <MCol v-for="(s, j) in row" :key="j" :size="s"><div class="sb-cell" :class="{ alt: j % 2 }">{{ s }}</div></MCol>
        </MRow>
      </div>\`,
  }),
}`,...b.parameters?.docs?.source},description:{story:`Sizes are out of 12.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MRow, MCol },
    setup: () => ({ gutters: [0, 8, 16, 24, 32] }),
    template: \`
      <div>
        <template v-for="g in gutters" :key="g">
          <div class="sb-label">gutter {{ g }}</div>
          <MRow :gutter="g">
            <MCol v-for="n in 4" :key="n" :size="3"><div class="sb-cell">3</div></MCol>
          </MRow>
        </template>
        <div class="sb-label">gutter [16, 16] — horizontal and vertical</div>
        <MRow :gutter="[16, 16]">
          <MCol v-for="n in 6" :key="n" :size="4"><div class="sb-cell" style="margin:0">4</div></MCol>
        </MRow>
      </div>\`,
  }),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MRow, MCol },
    template: \`
      <div>
        <div class="sb-label">fixed + fill</div>
        <MRow :gutter="16">
          <MCol :size="3"><div class="sb-cell">size 3</div></MCol>
          <MCol><div class="sb-cell alt">no size — fills remaining space</div></MCol>
        </MRow>
        <div class="sb-label">fill + autoSize</div>
        <MRow :gutter="16" align="center">
          <MCol><MInput placeholder="Search requests by subject or ID" /></MCol>
          <MCol auto-size><MButton>Search</MButton></MCol>
        </MRow>
      </div>\`,
  }),
}`,...S.parameters?.docs?.source},description:{story:"Columns without `size` share the leftover space (flex-grow); `autoSize`\nhugs its content — used for the action button next to a form field.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MRow, MCol },
    template: \`
      <div>
        <div class="sb-label">offset</div>
        <MRow :gutter="16"><MCol :size="4" :offset="4"><div class="sb-cell">size 4, offset 4</div></MCol></MRow>
        <MRow :gutter="16"><MCol :size="3" :offset="9"><div class="sb-cell">size 3, offset 9</div></MCol></MRow>
        <div class="sb-label">push / pull (visual reorder)</div>
        <MRow :gutter="16">
          <MCol :size="9" :push="3"><div class="sb-cell">1st in DOM — size 9 push 3</div></MCol>
          <MCol :size="3" :pull="9"><div class="sb-cell alt">2nd in DOM — size 3 pull 9</div></MCol>
        </MRow>
      </div>\`,
  }),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MRow, MCol },
    setup: () => ({ justifies: ['start', 'center', 'end', 'space-between', 'space-around'] }),
    template: \`
      <div>
        <template v-for="j in justifies" :key="j">
          <div class="sb-label">justify="{{ j }}"</div>
          <MRow :gutter="8" :justify="j" style="background:var(--neutral-lightest,#f5f5f5)">
            <MCol :size="2"><div class="sb-cell" style="margin:0">2</div></MCol>
            <MCol :size="2"><div class="sb-cell" style="margin:0">2</div></MCol>
            <MCol :size="2"><div class="sb-cell" style="margin:0">2</div></MCol>
          </MRow>
        </template>
        <div class="sb-label">align="center"</div>
        <MRow :gutter="8" align="center" style="background:var(--neutral-lightest,#f5f5f5)">
          <MCol :size="4"><div class="sb-cell" style="margin:0;height:80px">tall</div></MCol>
          <MCol :size="4"><div class="sb-cell" style="margin:0">short</div></MCol>
          <MCol :size="4"><div class="sb-cell" style="margin:0;height:40px">medium</div></MCol>
        </MRow>
      </div>\`,
  }),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MRow, MCol },
    template: \`
      <MRow :gutter="16">
        <MCol v-for="n in 4" :key="n" :xs="12" :sm="6" :md="4" :lg="3">
          <div class="sb-cell" :class="{ alt: n % 2 === 0 }">xs 12 · sm 6 · md 4 · lg 3</div>
        </MCol>
      </MRow>\`,
  }),
}`,...T.parameters?.docs?.source},description:{story:"Breakpoint sizes (`xs` < 576, `sm` ≥ 576, `md` ≥ 768, `lg` ≥ 992, `xl` ≥ 1200). Resize the viewport to see columns reflow.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MRow, MCol },
    template: \`
      <div style="max-width:880px">
        <MRow :gutter="16">
          <MCol :size="12">
            <label class="block mb-1">Subject</label>
            <MInput model-value="Unable to connect to VPN from home office" class="mb-3" />
          </MCol>
          <MCol :size="6">
            <label class="block mb-1">Requester</label>
            <MInput model-value="Priya Nair" class="mb-3" />
          </MCol>
          <MCol :size="6">
            <label class="block mb-1">Department</label>
            <MInput model-value="Finance" class="mb-3" />
          </MCol>
          <MCol :size="4">
            <label class="block mb-1">Priority</label>
            <MInput model-value="High" />
          </MCol>
          <MCol :size="4">
            <label class="block mb-1">Urgency</label>
            <MInput model-value="Medium" />
          </MCol>
          <MCol :size="4">
            <label class="block mb-1">Impact</label>
            <MInput model-value="On Department" />
          </MCol>
        </MRow>
      </div>\`,
  }),
}`,...E.parameters?.docs?.source},description:{story:`Realistic use: a two-column request form, as in the product's create/edit forms.`,...E.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`allVariants({
  component: ColSample,
  name: 'MCol',
  intro:
    \`MCol is used \${usageOf('MCol').uses.toLocaleString('en-US')} times and MRow \${usageOf('MRow').uses.toLocaleString('en-US')} times. Sizes are out of 12 (doubled onto Ant's 24 grid). Grey chip = uses in the product code. Red = offered but never used. Amber = written in the product but outside what MCol/MRow support.\`,
  sections: [
    { title: 'MCol size', hint: '1–12; 21 and 24 overflow the 12-column grid', items: colItems('size', TWELVE) },
    {
      title: 'MCol autoSize',
      hint: 'shrinks the column to its content',
      items: itemsFor('MCol', 'autoSize', [true], { propsFor: () => ({ col: { autoSize: true }, text: 'autoSize' }) }),
    },
    ...['xs', 'sm', 'md', 'lg', 'xl', 'xxl'].map((bp) => ({
      title: \`MCol \${bp} (breakpoint)\`,
      hint: 'out of 12, like size',
      items: colItems(bp, TWELVE, 160),
    })),
    {
      title: 'MCol span',
      hint: 'not an MCol prop: passes straight to Ant on the 24-column grid, so span 12 = half, not full',
      items: itemsFor('MCol', 'span', [], { propsFor: (v) => ({ col: { span: Number(v) }, text: \`span \${v}\` }) }),
    },
    {
      title: 'MCol: other attributes written in the product',
      hint: 'not MCol props (xsm, gutter, align); they do nothing',
      items: [
        ...itemsFor('MCol', 'xsm', [], { propsFor: () => ({ col: {}, text: 'xsm' }) }).map((i) => ({ ...i, label: \`xsm=\${i.label}\` })),
        ...itemsFor('MCol', 'gutter', [], { propsFor: () => ({ col: {}, text: 'gutter' }) }).map((i) => ({ ...i, label: \`gutter=\${i.label}\` })),
        ...itemsFor('MCol', 'align', [], { propsFor: () => ({ col: {}, text: 'align' }) }).map((i) => ({ ...i, label: \`align=\${i.label}\` })),
      ],
    },
    {
      title: 'MRow gutter (px)',
      hint: 'default is responsive { xs: 8, sm: 24, md: 12, lg: 12 }',
      component: RowSample,
      items: [
        { label: '(default)', props: { row: {} }, count: usageOf('MRow').props.gutter?.['(not set)'] || 0 },
        ...rowItems('gutter', [0, 5, 6, 8, 12, 16, 24, 32]),
      ],
    },
    { title: 'MRow justify', component: RowSample, items: rowItems('justify', ['start', 'end', 'center', 'space-around', 'space-between', 'space-evenly'], 'start') },
    { title: 'MRow align', hint: 'center is mapped to Ant "middle"', component: RowSample, items: rowItems('align', ['top', 'middle', 'center', 'bottom', 'stretch'], 'top') },
    {
      title: 'MRow type',
      hint: 'legacy prop, always flex: writing it does nothing',
      component: RowSample,
      items: rowItems('type', ['flex'], 'flex'),
    },
    { title: 'MRow size', hint: 'not an MRow prop', component: RowSample, items: rowItems('size', []) },
  ],
})`,...N.parameters?.docs?.source},description:{story:`Every column size, breakpoint and row option, with how often the product uses each one (usage.json).`,...N.parameters?.docs?.description}}}}))();export{w as AlignAndJustify,N as AllVariants,S as AutoSize,b as ColumnSizes,E as FormLayout,x as Gutters,C as OffsetPushPull,y as Playground,T as Responsive,P as __namedExportsOrder,v as default};