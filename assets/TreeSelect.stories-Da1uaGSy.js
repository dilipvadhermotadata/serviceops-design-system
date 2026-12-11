import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,pt as i,t as a,y as o}from"./vue.esm-bundler-DNBgFaE9.js";import{n as s,t as c}from"./TreeSelect-C6hE0GvU.js";import{n as l,t as u}from"./iframe-Be0r8N0f.js";import{n as d,t as f}from"./VariantSheet-D-YiejSQ.js";import{a as p,i as m,n as h}from"./_variant-items-BVap0D92.js";var g,_=e((()=>{s(),u(),s(),g=l(c)})),v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I;e((()=>{n(),a(),_(),d(),h(),t(),{fn:v,expect:y,userEvent:b,within:x,waitFor:S}=__STORYBOOK_MODULE_TEST__,C=(e,t,n)=>({value:e,key:e,label:t,title:t,...n?{children:n}:{}}),w=[C(1,`Hardware`,[C(11,`Laptop`),C(12,`Desktop`),C(13,`Printer`),C(14,`Mobile Device`)]),C(2,`Software`,[C(21,`Microsoft 365`,[C(211,`Outlook`),C(212,`Teams`),C(213,`OneDrive`)]),C(22,`ERP`),C(23,`Antivirus`)]),C(3,`Network`,[C(31,`VPN`),C(32,`Wi-Fi`),C(33,`Firewall Rule`)]),C(4,`Access Management`,[C(41,`Password Reset`),C(42,`New Account`),C(43,`Permission Change`)])],T={title:`Components/TreeSelect`,component:g,argTypes:{modelValue:{control:`object`,description:"Selected value(s). Bind with `:model-value` + `@change`."},options:{control:`object`,description:`Tree data (required).`},multiple:{control:`boolean`},treeCheckable:{control:`boolean`,description:`Checkboxes on nodes (implies multiple).`},showSearch:{control:`boolean`,table:{defaultValue:{summary:`true`}}},allowClear:{control:`boolean`,table:{defaultValue:{summary:`true`}}},disabled:{control:`boolean`},placeholder:{control:`text`,table:{defaultValue:{summary:`Select`}}},size:{control:`inline-radio`,options:[void 0,`small`,`middle`,`large`]},dropdownMatchSelectWidth:{control:`boolean`,table:{defaultValue:{summary:`false`}}},dropdownStyle:{control:`object`},dropdownClassName:{control:`text`},labelInValue:{control:`boolean`},treeNodeLabelProp:{control:`text`,table:{defaultValue:{summary:`label`}}},treeNodeFilterProp:{control:`text`,table:{defaultValue:{summary:`label`}}},filterTreeNode:{control:!1},loadData:{control:!1,description:"Async loader `(node) => Promise` for lazy children."},getPopupContainer:{control:!1},treeDefaultExpandAll:{control:`boolean`,description:"Falls through to ant `TreeSelect`."},onChange:{action:`change`,table:{category:`Events`}},suffixIcon:{control:!1,table:{category:`Slots`}},clearIcon:{control:!1,table:{category:`Slots`}}},args:{options:w,placeholder:`Select category`,multiple:!1,treeCheckable:!1,showSearch:!0,allowClear:!0,disabled:!1,treeDefaultExpandAll:!0,dropdownStyle:{maxHeight:`320px`,overflow:`auto`},onChange:v()},render:e=>({components:{MTreeSelect:g},setup(){let t=r(e.modelValue),n=o(()=>{let{modelValue:t,onChange:n,...r}=e;return r});return i(()=>e.modelValue,e=>t.value=e),{rest:n,value:t,handle:n=>{t.value=n,e.onChange?.(n)}}},template:`
      <div style="width:320px">
        <MTreeSelect v-bind="rest" :model-value="value" style="width:100%" @change="handle" />
        <div class="sb-label" style="margin-top:8px">Value: <code data-testid="value">{{ JSON.stringify(value) }}</code></div>
      </div>`}),parameters:{docs:{description:{component:"Picks from a hierarchy — request / service categories, locations, CI classes.\nSearch is on by default (`showSearch: true`, matching `label`). Nodes are\n`{ value, key, label, children }`. The wrapper emits **only `change`** (no\n`update:modelValue`), so bind `:model-value` + `@change`. Selected nodes are\nshown with `SHOW_ALL`. For a flat list use **Select**."}}}},E={},D={args:{modelValue:211}},O={args:{multiple:!0,modelValue:[31,32],placeholder:`Select categories`}},k={args:{treeCheckable:!0,modelValue:[1,11,12,13,14],placeholder:`Applicable categories`,maxTagCount:3}},A={args:{treeDefaultExpandAll:!1}},j={render:()=>({components:{MTreeSelect:g},setup:()=>({options:w}),template:`
      <div class="sb-col" style="width:300px">
        <div class="sb-label">Disabled</div>
        <MTreeSelect :options="options" :model-value="31" disabled />
        <div class="sb-label">Small</div>
        <MTreeSelect :options="options" :model-value="12" size="small" />
        <div class="sb-label">Error</div>
        <MTreeSelect :options="options" status="error" placeholder="Category is required" />
        <div class="sb-label">Empty tree</div>
        <MTreeSelect :options="[]" placeholder="No categories configured" />
      </div>`})},M={render:()=>({components:{MTreeSelect:g},setup(){let e=r([{value:`in`,key:`in`,label:`India`,title:`India`},{value:`ae`,key:`ae`,label:`UAE`,title:`UAE`},{value:`uk`,key:`uk`,label:`United Kingdom`,title:`United Kingdom`}]),t={in:[`Ahmedabad HQ`,`Bengaluru`],ae:[`Dubai`],uk:[`London`]};return{options:e,loadData:n=>new Promise(r=>{let i=e.value.find(e=>e.value===n.value);if(!i||i.children)return r();setTimeout(()=>{i.children=t[i.value].map(e=>({value:e,key:e,label:e,title:e,isLeaf:!0})),e.value=[...e.value],r()},600)}),value:r()}},template:`
      <div style="width:300px">
        <MTreeSelect :options="options" :load-data="loadData" :model-value="value" placeholder="Select location" @change="value = $event" />
      </div>`})},N={play:async({canvasElement:e,args:t})=>{let n=x(e);await b.click(e.querySelector(`.ant-select-selector`));let r=x(document.body);await b.click(await r.findByText(`Outlook`,{selector:`.ant-select-tree-title`})),await S(()=>y(n.getByTestId(`value`)).toHaveTextContent(`211`)),await y(t.onChange).toHaveBeenCalled(),await y(e.querySelector(`.ant-select-selection-item`)).toHaveTextContent(`Outlook`)}},P={play:async({canvasElement:e})=>{let t=x(e);await b.click(e.querySelector(`.ant-select-selector`)),await b.type(e.querySelector(`.ant-select-selection-search-input`),`vpn`);let n=x(document.body);await S(()=>y(n.queryByText(`Laptop`,{selector:`.ant-select-tree-title`})).toBeNull()),await b.click(await n.findByText(`VPN`,{selector:`.ant-select-tree-title`})),await S(()=>y(t.getByTestId(`value`)).toHaveTextContent(`31`))}},F=f({component:g,name:`MTreeSelect`,base:{options:w,placeholder:`Select category`},wrap:p(240),sections:[m(`MTreeSelect`,`selection`,[`single`,`multiple`,`treeCheckable`],{title:`selection`,default:`single`,itemProps:e=>e===`single`?{modelValue:211}:e===`multiple`?{multiple:!0,modelValue:[31,32]}:{treeCheckable:!0,modelValue:[31,32]}}),m(`MTreeSelect`,`size`,[`small`,`middle`,`large`],{default:`middle`,props:{modelValue:211}}),m(`MTreeSelect`,`allowClear`,[!0,!1],{default:!0,props:{modelValue:211}}),m(`MTreeSelect`,`disabled`,[!1,!0],{default:!1,props:{modelValue:211}})]}),I=[`Playground`,`Preselected`,`Multiple`,`Checkable`,`Collapsed`,`States`,`LazyLoad`,`OpenAndSelect`,`SearchAndSelect`,`AllVariants`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{ args: { modelValue: 211 } }`,...D.parameters?.docs?.source},description:{story:`MTreeSelect modes and states. Not used directly in the product (pickers use FlotoTreePicker).`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{ args: { multiple: true, modelValue: [31, 32], placeholder: 'Select categories' } }`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: { treeCheckable: true, modelValue: [1, 11, 12, 13, 14], placeholder: 'Applicable categories', maxTagCount: 3 },
}`,...k.parameters?.docs?.source},description:{story:"`treeCheckable`: checking a parent checks all children; ideal for scope / filter pickers.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{ args: { treeDefaultExpandAll: false } }`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MTreeSelect },
    setup: () => ({ options: CATEGORIES }),
    template: \`
      <div class="sb-col" style="width:300px">
        <div class="sb-label">Disabled</div>
        <MTreeSelect :options="options" :model-value="31" disabled />
        <div class="sb-label">Small</div>
        <MTreeSelect :options="options" :model-value="12" size="small" />
        <div class="sb-label">Error</div>
        <MTreeSelect :options="options" status="error" placeholder="Category is required" />
        <div class="sb-label">Empty tree</div>
        <MTreeSelect :options="[]" placeholder="No categories configured" />
      </div>\`,
  }),
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MTreeSelect },
    setup() {
      const options = ref([
        { value: 'in', key: 'in', label: 'India', title: 'India' },
        { value: 'ae', key: 'ae', label: 'UAE', title: 'UAE' },
        { value: 'uk', key: 'uk', label: 'United Kingdom', title: 'United Kingdom' },
      ])
      const sites = { in: ['Ahmedabad HQ', 'Bengaluru'], ae: ['Dubai'], uk: ['London'] }
      const loadData = (treeNode) =>
        new Promise((resolve) => {
          const parent = options.value.find((o) => o.value === treeNode.value)
          if (!parent || parent.children) return resolve()
          setTimeout(() => {
            parent.children = sites[parent.value].map((s) => ({ value: s, key: s, label: s, title: s, isLeaf: true }))
            options.value = [...options.value]
            resolve()
          }, 600)
        })
      return { options, loadData, value: ref() }
    },
    template: \`
      <div style="width:300px">
        <MTreeSelect :options="options" :load-data="loadData" :model-value="value" placeholder="Select location" @change="value = $event" />
      </div>\`,
  }),
}`,...M.parameters?.docs?.source},description:{story:"Lazy children via `loadData` (e.g. location tree fetched level by level).",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvasElement.querySelector('.ant-select-selector'))
    const body = within(document.body)
    await userEvent.click(await body.findByText('Outlook', { selector: '.ant-select-tree-title' }))
    await waitFor(() => expect(canvas.getByTestId('value')).toHaveTextContent('211'))
    await expect(args.onChange).toHaveBeenCalled()
    await expect(canvasElement.querySelector('.ant-select-selection-item')).toHaveTextContent('Outlook')
  },
}`,...N.parameters?.docs?.source},description:{story:"Interaction test: open, pick a nested category, value + `change` update.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvasElement.querySelector('.ant-select-selector'))
    await userEvent.type(canvasElement.querySelector('.ant-select-selection-search-input'), 'vpn')
    const body = within(document.body)
    await waitFor(() => expect(body.queryByText('Laptop', { selector: '.ant-select-tree-title' })).toBeNull())
    await userEvent.click(await body.findByText('VPN', { selector: '.ant-select-tree-title' }))
    await waitFor(() => expect(canvas.getByTestId('value')).toHaveTextContent('31'))
  },
}`,...P.parameters?.docs?.source},description:{story:`Interaction test: type to filter the tree, then choose the match.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`allVariants({
  component: MTreeSelect,
  name: 'MTreeSelect',
  base: { options: CATEGORIES, placeholder: 'Select category' },
  wrap: width(240),
  sections: [
    section('MTreeSelect', 'selection', ['single', 'multiple', 'treeCheckable'], {
      title: 'selection',
      default: 'single',
      itemProps: (v) =>
        v === 'single' ? { modelValue: 211 } : v === 'multiple' ? { multiple: true, modelValue: [31, 32] } : { treeCheckable: true, modelValue: [31, 32] },
    }),
    section('MTreeSelect', 'size', ['small', 'middle', 'large'], { default: 'middle', props: { modelValue: 211 } }),
    section('MTreeSelect', 'allowClear', [true, false], { default: true, props: { modelValue: 211 } }),
    section('MTreeSelect', 'disabled', [false, true], { default: false, props: { modelValue: 211 } }),
  ],
})`,...F.parameters?.docs?.source}}}}))();export{F as AllVariants,k as Checkable,A as Collapsed,M as LazyLoad,O as Multiple,N as OpenAndSelect,E as Playground,D as Preselected,P as SearchAndSelect,j as States,I as __namedExportsOrder,T as default};