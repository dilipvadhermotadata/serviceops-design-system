import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,pt as ee,t as te,y as i}from"./vue.esm-bundler-DNBgFaE9.js";import{a as ne,i as a,n as o,o as s,r as re,t as ie}from"./OptGroup-Dl76XzI5.js";import{as as ae,ls as c,n as l,os as u,ss as d,t as f,us as p}from"./iframe-Be0r8N0f.js";import{n as oe,t as se}from"./VariantSheet-D-YiejSQ.js";import{n as ce,t as le}from"./_known-ant-warnings-CQOMnDpo.js";import{a as ue,i as m,n as h,r as g,t as _}from"./_variant-items-BVap0D92.js";var v,y=e((()=>{s(),f(),s(),v=l(ne)})),b,de=e((()=>{a(),f(),a(),b=l(re)})),x,fe=e((()=>{o(),f(),o(),x=l(ie)})),S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{n(),te(),y(),de(),fe(),p(),le(),oe(),h(),t(),{fn:S,expect:C,userEvent:w,within:T,waitFor:E}=__STORYBOOK_MODULE_TEST__,ce(),D=u.map(e=>({value:e.id,label:e.name})),O=d.map(e=>({value:e.id,label:e.name})),k=c.map(e=>({value:e.id,label:e.name})),A=ae.map(e=>({value:e.id,label:e.name})),j=e=>T(document.body).findByText(e,{selector:`.ant-select-item-option-content`}),M=async e=>w.click(e.querySelector(`.ant-select-selector`)),N={title:`Components/Select`,component:v,subcomponents:{MSelectOption:b,MSelectOptGroup:x},argTypes:{value:{control:`object`,description:"Selected value (`v-model:value`). Array for `multiple` / `tags`."},options:{control:`object`,description:"Option objects. Label is read from `text`, `label`, `title` or `name`."},mode:{control:`inline-radio`,options:[`default`,`multiple`,`tags`],table:{defaultValue:{summary:`default`}}},placeholder:{control:`text`,table:{defaultValue:{summary:`Select...`}}},size:{control:`inline-radio`,options:[`small`,`default`,`large`],table:{defaultValue:{summary:`default`}}},allowClear:{control:`boolean`,table:{defaultValue:{summary:`true`}}},showSearch:{control:`boolean`,table:{defaultValue:{summary:`false`}}},showArrow:{control:`boolean`,table:{defaultValue:{summary:`true`}}},disabled:{control:`boolean`},loading:{control:`boolean`,description:`Swaps the arrow for a spinner.`},maxTagCount:{control:`number`,description:"Collapse extra tags into `+N` (multiple / tags)."},autoFocus:{control:`boolean`},autoClearSearchValue:{control:`boolean`,table:{defaultValue:{summary:`true`}}},defaultActiveFirstOption:{control:`boolean`,table:{defaultValue:{summary:`true`}}},dropdownMatchSelectWidth:{control:`boolean`,table:{defaultValue:{summary:`true`}}},labelInValue:{control:`boolean`},optionFilterProp:{control:`text`,table:{defaultValue:{summary:`label`}}},optionLabelProp:{control:`text`,table:{defaultValue:{summary:`label`}}},tokenSeparators:{control:`object`,description:`Characters that split typed text into tags (tags mode).`},filterOption:{control:!1,description:"Boolean or `(input, option) => boolean`. Default: case-insensitive match on the label."},dropdownClassName:{control:`text`},dropdownStyle:{control:`object`},getPopupContainer:{control:!1,description:"Defaults to `.__panel` or `document.body`."},"onUpdate:value":{action:`update:value`,table:{category:`Events`}},onChange:{action:`change`,table:{category:`Events`}},onSelect:{action:`select`,table:{category:`Events`}},onDeselect:{action:`deselect`,table:{category:`Events`}},onSearch:{action:`search`,table:{category:`Events`}},onShow:{action:`show`,description:`Dropdown opened.`,table:{category:`Events`}},onHide:{action:`hide`,description:`Dropdown closed.`,table:{category:`Events`}},default:{control:!1,description:"`MSelectOption` / `MSelectOptGroup` children (replaces `options`).",table:{category:`Slots`}},option:{control:!1,description:"Custom option content, scoped `{ option }` (with `options` prop).",table:{category:`Slots`}},notFoundContent:{control:!1,description:"Empty state (default `MNoData`).",table:{category:`Slots`}},dropdownRender:{control:!1,description:`Wraps the whole dropdown menu.`,table:{category:`Slots`}}},args:{options:D,placeholder:`Select priority`,mode:`default`,size:`default`,allowClear:!0,showSearch:!1,disabled:!1,loading:!1,onChange:S(),onSelect:S(),"onUpdate:value":S()},render:e=>({components:{MSelect:v},setup(){let t=r(e.value),n=i(()=>{let{value:t,...n}=e;return n});return ee(()=>e.value,e=>t.value=e),{rest:n,value:t}},template:`
      <div style="width:320px">
        <MSelect v-bind="rest" v-model:value="value" style="width:100%" />
        <div class="sb-label" style="margin-top:8px">Value: <code data-testid="value">{{ JSON.stringify(value) }}</code></div>
      </div>`}),parameters:{docs:{description:{component:"Picks one or more values from a known list (priority, status, technician …).\nBind with **`v-model:value`** (not `v-model`). Options come from the `options`\nprop (`{ value, label | text | name, disabled }`) or from `MSelectOption` /\n`MSelectOptGroup` children. Note `allowClear` defaults to **true** and\n`showSearch` to **false**. Entity lookups backed by the API should use the\nproduct pickers (`FlotoDropdownPicker`, Priority Picker …) instead; for a\nsmall set of always-visible choices use **Radio**."}}}},P={},F=[{value:1,label:`Low`},{value:2,label:`Medium`},{value:3,label:`High`},{value:4,label:`Urgent`}],I={args:{value:3}},L={render:()=>({components:{MSelect:v},setup:()=>({options:O}),template:`
      <div class="sb-col" style="width:280px">
        <MSelect size="small" :options="options" :value="1" />
        <MSelect :options="options" :value="2" />
        <MSelect size="large" :options="options" :value="3" />
      </div>`})},R={args:{mode:`multiple`,options:k,value:[100,101],placeholder:`Select technicians`}},z={args:{mode:`multiple`,options:k,value:[100,101,102,103,104],maxTagCount:2}},B={args:{mode:`tags`,options:[`vpn`,`hardware`,`network`,`onboarding`,`email`].map(e=>({value:e,label:e})),value:[`vpn`,`network`],tokenSeparators:[`,`],placeholder:`Add tags`}},V={args:{showSearch:!0,options:k,placeholder:`Search technician`}},H={render:()=>({components:{MSelect:v,MSelectOption:b},setup:()=>({value:r(2),statuses:d}),template:`
      <div style="width:280px">
        <MSelect v-model:value="value" style="width:100%" placeholder="Select status">
          <MSelectOption v-for="s in statuses" :key="s.id" :value="s.id" :label="s.name" :disabled="s.name === 'Closed'">
            <span style="display:inline-flex;align-items:center;gap:8px">
              <span :style="{ width: '8px', height: '8px', borderRadius: '50%', background: s.colourCode }" />
              {{ s.name }}{{ s.name === 'Closed' ? ' (needs resolution first)' : '' }}
            </span>
          </MSelectOption>
        </MSelect>
      </div>`})},U={args:{options:O.map(e=>({...e,disabled:[`Resolved`,`Closed`].includes(e.label)})),placeholder:`Change status`},play:async({canvasElement:e})=>{await M(e);let t=await j(`Closed`);await C(t.closest(`.ant-select-item-option`)).toHaveClass(`ant-select-item-option-disabled`)}},W={render:()=>({components:{MSelect:v,MSelectOption:b,MSelectOptGroup:x},setup:()=>({value:r(),groups:[{name:`Service Desk`,members:c.slice(0,2)},{name:`Network Team`,members:c.slice(2,4)},{name:`Database Team`,members:c.slice(4)}]}),template:`
      <div style="width:280px">
        <MSelect v-model:value="value" style="width:100%" placeholder="Assign to">
          <MSelectOptGroup v-for="g in groups" :key="g.name">
            <template #label>{{ g.name }}</template>
            <MSelectOption v-for="u in g.members" :key="u.id" :value="u.id" :label="u.name">{{ u.name }}</MSelectOption>
          </MSelectOptGroup>
        </MSelect>
      </div>`}),play:async({canvasElement:e})=>{await M(e),await E(()=>C(T(document.body).getByText(`Network Team`)).toBeVisible())}},G={render:()=>({components:{MSelect:v},setup:()=>({value:r(101),options:c.map(e=>({value:e.id,label:e.name,email:e.email}))}),template:`
      <div style="width:300px">
        <MSelect v-model:value="value" :options="options" style="width:100%">
          <template #option="{ option }">
            <div style="display:flex;flex-direction:column;line-height:1.3">
              <span>{{ option.label }}</span>
              <small class="text-neutral-light">{{ option.email }}</small>
            </div>
          </template>
        </MSelect>
      </div>`})},K={args:{loading:!0,options:[],placeholder:`Loading departments…`}},q={args:{options:[],placeholder:`Select department`},play:async({canvasElement:e})=>{await M(e),await E(()=>C(document.body.querySelector(`.ant-select-dropdown`)).toBeVisible())}},J={args:{showSearch:!0,placeholder:`Select CI / asset`,options:Array.from({length:200},(e,t)=>({value:t+1,label:`${[`LAPTOP`,`DESKTOP`,`SERVER`,`SWITCH`][t%4]}-${String(1e3+t)}`}))}},Y={render:()=>({components:{MSelect:v},setup:()=>({options:A}),template:`
      <div class="sb-col" style="width:280px">
        <div class="sb-label">Empty</div>
        <MSelect :options="options" placeholder="Select department" />
        <div class="sb-label">Selected</div>
        <MSelect :options="options" :value="2" />
        <div class="sb-label">Disabled</div>
        <MSelect :options="options" :value="1" disabled />
        <div class="sb-label">Error</div>
        <MSelect :options="options" status="error" placeholder="Department is required" />
        <div class="sb-label">No clear / no arrow</div>
        <MSelect :options="options" :value="3" :allow-clear="false" :show-arrow="false" />
      </div>`})},X={play:async({canvasElement:e,args:t})=>{let n=T(e);await M(e),await w.click(await j(`High`)),await E(()=>C(n.getByTestId(`value`)).toHaveTextContent(`3`)),await C(e.querySelector(`.ant-select-selection-item`)).toHaveTextContent(`High`),await C(t.onChange).toHaveBeenLastCalledWith(3),await C(t[`onUpdate:value`]).toHaveBeenLastCalledWith(3)}},Z={args:{mode:`multiple`,showSearch:!0,options:k,placeholder:`Select technicians`},play:async({canvasElement:e})=>{let t=T(e);await M(e);let n=e.querySelector(`.ant-select-selection-search-input`);await w.type(n,`pri`),await w.click(await j(`Priya Nair`)),await E(()=>C(t.getByTestId(`value`)).toHaveTextContent(`[101]`)),await w.type(n,`ken`),await w.click(await j(`Kenji Tanaka`)),await E(()=>C(t.getByTestId(`value`)).toHaveTextContent(`[101,104]`))}},Q=se({component:v,name:`MSelect`,base:{options:F,placeholder:`Select priority`},wrap:ue(200),sections:_([m(`MSelect`,`mode`,[`default`,`multiple`,`tags`],{default:`default`,itemProps:e=>e==="default"?{mode:e,value:3}:{mode:e,value:[2,3]}}),m(`MSelect`,`size`,[`small`,`default`,`large`],{default:`default`,props:{value:3}}),m(`MSelect`,`allowClear`,[!0,!1],{default:!0,props:{value:3}}),m(`MSelect`,`showSearch`,[!1,!0],{default:!1}),m(`MSelect`,`loading`,[!1,!0],{default:!1}),m(`MSelect`,`disabled`,[!1,!0],{default:!1,props:{value:3}}),g(`MSelect`,[`asInput`,`inputClasses`])])}),$=[`Playground`,`Preselected`,`Sizes`,`Multiple`,`MultipleCollapsed`,`Tags`,`Searchable`,`OptionChildren`,`DisabledOptions`,`Groups`,`CustomOptionSlot`,`Loading`,`Empty`,`ManyOptions`,`States`,`OpenAndSelect`,`SearchAndMultiSelect`,`AllVariants`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{}`,...P.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{ args: { value: 3 } }`,...I.parameters?.docs?.source},description:{story:`MSelect modes, sizes and states, with product usage.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MSelect },
    setup: () => ({ options: statusOptions }),
    template: \`
      <div class="sb-col" style="width:280px">
        <MSelect size="small" :options="options" :value="1" />
        <MSelect :options="options" :value="2" />
        <MSelect size="large" :options="options" :value="3" />
      </div>\`,
  }),
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: { mode: 'multiple', options: technicianOptions, value: [100, 101], placeholder: 'Select technicians' },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: { mode: 'multiple', options: technicianOptions, value: [100, 101, 102, 103, 104], maxTagCount: 2 },
}`,...z.parameters?.docs?.source},description:{story:"`maxTagCount` keeps a multi-select on one line.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    mode: 'tags',
    options: ['vpn', 'hardware', 'network', 'onboarding', 'email'].map((t) => ({ value: t, label: t })),
    value: ['vpn', 'network'],
    tokenSeparators: [','],
    placeholder: 'Add tags',
  },
}`,...B.parameters?.docs?.source},description:{story:"`tags` mode lets the user add free values (e.g. labels on a request); `,` splits entries.",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: { showSearch: true, options: technicianOptions, placeholder: 'Search technician' },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MSelect, MSelectOption },
    setup: () => ({ value: ref(2), statuses: STATUSES }),
    template: \`
      <div style="width:280px">
        <MSelect v-model:value="value" style="width:100%" placeholder="Select status">
          <MSelectOption v-for="s in statuses" :key="s.id" :value="s.id" :label="s.name" :disabled="s.name === 'Closed'">
            <span style="display:inline-flex;align-items:center;gap:8px">
              <span :style="{ width: '8px', height: '8px', borderRadius: '50%', background: s.colourCode }" />
              {{ s.name }}{{ s.name === 'Closed' ? ' (needs resolution first)' : '' }}
            </span>
          </MSelectOption>
        </MSelect>
      </div>\`,
  }),
}`,...H.parameters?.docs?.source},description:{story:"Children API: `MSelectOption` with a custom label, and disabled options.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    options: statusOptions.map((o) => ({ ...o, disabled: ['Resolved', 'Closed'].includes(o.label) })),
    placeholder: 'Change status',
  },
  play: async ({ canvasElement }) => {
    await openSelect(canvasElement)
    const closed = await optionContent('Closed')
    await expect(closed.closest('.ant-select-item-option')).toHaveClass('ant-select-item-option-disabled')
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MSelect, MSelectOption, MSelectOptGroup },
    setup: () => ({
      value: ref(),
      groups: [
        { name: 'Service Desk', members: USERS.slice(0, 2) },
        { name: 'Network Team', members: USERS.slice(2, 4) },
        { name: 'Database Team', members: USERS.slice(4) },
      ],
    }),
    template: \`
      <div style="width:280px">
        <MSelect v-model:value="value" style="width:100%" placeholder="Assign to">
          <MSelectOptGroup v-for="g in groups" :key="g.name">
            <template #label>{{ g.name }}</template>
            <MSelectOption v-for="u in g.members" :key="u.id" :value="u.id" :label="u.name">{{ u.name }}</MSelectOption>
          </MSelectOptGroup>
        </MSelect>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    await openSelect(canvasElement)
    await waitFor(() => expect(within(document.body).getByText('Network Team')).toBeVisible())
  },
}`,...W.parameters?.docs?.source},description:{story:"Grouped options with `MSelectOptGroup` (technicians by support group).",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MSelect },
    setup: () => ({ value: ref(101), options: USERS.map((u) => ({ value: u.id, label: u.name, email: u.email })) }),
    template: \`
      <div style="width:300px">
        <MSelect v-model:value="value" :options="options" style="width:100%">
          <template #option="{ option }">
            <div style="display:flex;flex-direction:column;line-height:1.3">
              <span>{{ option.label }}</span>
              <small class="text-neutral-light">{{ option.email }}</small>
            </div>
          </template>
        </MSelect>
      </div>\`,
  }),
}`,...G.parameters?.docs?.source},description:{story:"Custom option rendering through the scoped `option` slot.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{ args: { loading: true, options: [], placeholder: 'Loading departments…' } }`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: { options: [], placeholder: 'Select department' },
  play: async ({ canvasElement }) => {
    await openSelect(canvasElement)
    await waitFor(() => expect(document.body.querySelector('.ant-select-dropdown')).toBeVisible())
  },
}`,...q.parameters?.docs?.source},description:{story:"No options: the dropdown shows `MNoData`.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    showSearch: true,
    placeholder: 'Select CI / asset',
    options: Array.from({ length: 200 }, (_, i) => ({
      value: i + 1,
      label: \`\${['LAPTOP', 'DESKTOP', 'SERVER', 'SWITCH'][i % 4]}-\${String(1000 + i)}\`,
    })),
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MSelect },
    setup: () => ({ options: departmentOptions }),
    template: \`
      <div class="sb-col" style="width:280px">
        <div class="sb-label">Empty</div>
        <MSelect :options="options" placeholder="Select department" />
        <div class="sb-label">Selected</div>
        <MSelect :options="options" :value="2" />
        <div class="sb-label">Disabled</div>
        <MSelect :options="options" :value="1" disabled />
        <div class="sb-label">Error</div>
        <MSelect :options="options" status="error" placeholder="Department is required" />
        <div class="sb-label">No clear / no arrow</div>
        <MSelect :options="options" :value="3" :allow-clear="false" :show-arrow="false" />
      </div>\`,
  }),
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await openSelect(canvasElement)
    await userEvent.click(await optionContent('High'))
    await waitFor(() => expect(canvas.getByTestId('value')).toHaveTextContent('3'))
    await expect(canvasElement.querySelector('.ant-select-selection-item')).toHaveTextContent('High')
    await expect(args.onChange).toHaveBeenLastCalledWith(3)
    await expect(args['onUpdate:value']).toHaveBeenLastCalledWith(3)
  },
}`,...X.parameters?.docs?.source},description:{story:`Interaction test: open the dropdown, choose "High", value + events update.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: { mode: 'multiple', showSearch: true, options: technicianOptions, placeholder: 'Select technicians' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await openSelect(canvasElement)
    const search = canvasElement.querySelector('.ant-select-selection-search-input')
    await userEvent.type(search, 'pri')
    await userEvent.click(await optionContent('Priya Nair'))
    await waitFor(() => expect(canvas.getByTestId('value')).toHaveTextContent('[101]'))
    await userEvent.type(search, 'ken')
    await userEvent.click(await optionContent('Kenji Tanaka'))
    await waitFor(() => expect(canvas.getByTestId('value')).toHaveTextContent('[101,104]'))
  },
}`,...Z.parameters?.docs?.source},description:{story:`Interaction test: type to filter, then pick two technicians in multiple mode.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`allVariants({
  component: MSelect,
  name: 'MSelect',
  base: { options: SEL_OPTIONS, placeholder: 'Select priority' },
  wrap: width(200),
  sections: compact([
    section('MSelect', 'mode', ['default', 'multiple', 'tags'], {
      default: 'default',
      itemProps: (v) => (v === 'default' ? { mode: v, value: 3 } : { mode: v, value: [2, 3] }),
    }),
    section('MSelect', 'size', ['small', 'default', 'large'], { default: 'default', props: { value: 3 } }),
    section('MSelect', 'allowClear', [true, false], { default: true, props: { value: 3 } }),
    section('MSelect', 'showSearch', [false, true], { default: false }),
    section('MSelect', 'loading', [false, true], { default: false }),
    section('MSelect', 'disabled', [false, true], { default: false, props: { value: 3 } }),
    notProps('MSelect', ['asInput', 'inputClasses']),
  ]),
})`,...Q.parameters?.docs?.source}}}}))();export{Q as AllVariants,G as CustomOptionSlot,U as DisabledOptions,q as Empty,W as Groups,K as Loading,J as ManyOptions,R as Multiple,z as MultipleCollapsed,X as OpenAndSelect,H as OptionChildren,P as Playground,I as Preselected,Z as SearchAndMultiSelect,V as Searchable,L as Sizes,Y as States,B as Tags,$ as __namedExportsOrder,N as default};