import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,t as i,y as a}from"./vue.esm-bundler-DNBgFaE9.js";import{n as o,t as s}from"./AutoComplete-DFE6tti2.js";import{ls as c,n as l,t as u,us as d}from"./iframe-Be0r8N0f.js";import{i as f,n as p}from"./RulesView-F3JWwFS5.js";import{n as m,t as h}from"./VariantSheet-D-YiejSQ.js";import{n as g,t as _}from"./_known-ant-warnings-CQOMnDpo.js";import{a as v,i as y,n as b}from"./_variant-items-BVap0D92.js";var x,S=e((()=>{o(),u(),o(),x=l(s)})),C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z;e((()=>{n(),p(),i(),S(),d(),_(),m(),b(),t(),{fn:C,expect:w,userEvent:T,within:E,waitFor:D}=__STORYBOOK_MODULE_TEST__,g(),O=[`vpn`,`vpn-access`,`printer`,`password-reset`,`onboarding`,`offboarding`,`outlook`,`network`,`hardware`],k=e=>e.map(e=>({value:e,label:e})),A={title:`Components/AutoComplete`,component:x,argTypes:{options:{control:`object`,description:"Suggestion list `{ value, label }[]` (passed through to ant)."},placeholder:{control:`text`,table:{defaultValue:{summary:`Search...`}}},allowClear:{control:`boolean`,table:{defaultValue:{summary:`true`}}},backfill:{control:`boolean`,description:`Fill the input with the option under keyboard focus.`},defaultActiveFirstOption:{control:`boolean`,table:{defaultValue:{summary:`true`}}},defaultValue:{control:`text`},disabled:{control:`boolean`},autoFocus:{control:`boolean`},filterOption:{control:!1,description:"Boolean or `(input, option) => boolean`."},dropdownMatchSelectWidth:{control:`boolean`,table:{defaultValue:{summary:`true`}}},dropdownStyle:{control:`object`},size:{control:`inline-radio`,options:[`small`,`middle`,`large`],description:`Passed through.`},onChange:{action:`change`,description:`Text typed or option chosen.`,table:{category:`Events`}},onSearch:{action:`search`,description:"Text typed (use it to refresh `options`).",table:{category:`Events`}},onPressEnter:{action:`pressEnter`,table:{category:`Events`}},onShow:{action:`show`,table:{category:`Events`}},onHide:{action:`hide`,table:{category:`Events`}}},args:{placeholder:`Add a tag`,allowClear:!0,backfill:!1,disabled:!1,onChange:C(),onSearch:C()},render:e=>({components:{MAutoComplete:x},setup(){let t=r(``),n=a(()=>k(t.value?O.filter(e=>e.includes(t.value.toLowerCase())):O));return{rest:a(()=>{let{onChange:t,...n}=e;return n}),options:a(()=>e.options||n.value),text:t,onChange:n=>{t.value=n||``,e.onChange?.(n)}}},template:`
      <div style="width:320px">
        <MAutoComplete v-bind="rest" :options="options" style="width:100%" @change="onChange" />
        <div class="sb-label" style="margin-top:8px">Text: <code data-testid="value">{{ text }}</code></div>
      </div>`}),parameters:{docs:{description:{component:"Free-text input with suggestions — the typed text is always a valid value, the\nlist only helps (tags, e-mail recipients, mapping keys). Options come from the\n`options` attribute (`{ value, label }`), usually recomputed in `@search`.\nThe wrapper does **not** forward `value` to ant (it is uncontrolled), so\nlisten to `@change` for the current text. When the value **must** be one of\nthe options, use **Select** with `showSearch` instead."}}}},j={},M=[{value:`aarav.shah@example.com`},{value:`priya.nair@example.com`},{value:`admin@example.com`}],N={render:()=>({components:{MAutoComplete:x},setup(){let e=r([]);return{options:e,onSearch:t=>{let n=(t||``).split(`@`)[0];e.value=n?[`motadata.com`,`example.com`,`acme.io`].map(e=>({value:`${n}@${e}`,label:`${n}@${e}`})):[]}}},template:`
      <div style="width:320px">
        <MAutoComplete :options="options" placeholder="Notify e-mail" style="width:100%" @search="onSearch" />
      </div>`})},P={render:()=>({components:{MAutoComplete:x},setup:()=>({options:c.map(e=>({value:e.email,label:`${e.name} <${e.email}>`})),filter:(e,t)=>t.label.toLowerCase().includes((e||``).toLowerCase())}),template:`
      <div style="width:360px">
        <MAutoComplete :options="options" :filter-option="filter" placeholder="Requester" style="width:100%" />
      </div>`})},F={render:()=>({components:{MAutoComplete:x},setup:()=>({options:k(O)}),template:`
      <div class="sb-col" style="width:320px">
        <div class="sb-label">With default value</div>
        <MAutoComplete :options="options" default-value="printer" />
        <div class="sb-label">Disabled</div>
        <MAutoComplete :options="options" default-value="vpn" disabled />
        <div class="sb-label">Small</div>
        <MAutoComplete :options="options" size="small" placeholder="Small" />
      </div>`})},I={play:async({canvasElement:e,args:t})=>{let n=E(e),r=n.getByPlaceholderText(`Add a tag`);await T.type(r,`pass`),await w(t.onSearch).toHaveBeenLastCalledWith(`pass`);let i=await E(document.body).findByText(`password-reset`,{selector:`.ant-select-item-option-content`});await T.click(i),await D(()=>w(r).toHaveValue(`password-reset`)),await w(t.onChange).toHaveBeenLastCalledWith(`password-reset`),await w(n.getByTestId(`value`)).toHaveTextContent(`password-reset`)}},L=f(`AutoComplete`),R=h({component:x,name:`MAutoComplete`,base:{options:M,placeholder:`Email address`},wrap:v(220),sections:[y(`MAutoComplete`,`size`,[`small`,`middle`,`large`],{default:`middle`}),y(`MAutoComplete`,`bordered`,[!0,!1],{default:!0}),y(`MAutoComplete`,`allowClear`,[!0,!1],{default:!0,props:{value:`aarav.shah@example.com`}}),y(`MAutoComplete`,`backfill`,[!1,!0],{default:!1}),y(`MAutoComplete`,`disabled`,[!1,!0],{default:!1})]}),z=[`Playground`,`EmailSuggestions`,`StaticFiltered`,`States`,`TypeAndChoose`,`Rules`,`AllVariants`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{}`,...j.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MAutoComplete },
    setup() {
      const options = ref([])
      const onSearch = (text) => {
        const local = (text || '').split('@')[0]
        options.value = !local
          ? []
          : ['motadata.com', 'example.com', 'acme.io'].map((d) => ({ value: \`\${local}@\${d}\`, label: \`\${local}@\${d}\` }))
      }
      return { options, onSearch }
    },
    template: \`
      <div style="width:320px">
        <MAutoComplete :options="options" placeholder="Notify e-mail" style="width:100%" @search="onSearch" />
      </div>\`,
  }),
}`,...N.parameters?.docs?.source},description:{story:"E-mail recipients: suggest `name@domain` completions as the user types.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MAutoComplete },
    setup: () => ({
      options: USERS.map((u) => ({ value: u.email, label: \`\${u.name} <\${u.email}>\` })),
      filter: (input, option) => option.label.toLowerCase().includes((input || '').toLowerCase()),
    }),
    template: \`
      <div style="width:360px">
        <MAutoComplete :options="options" :filter-option="filter" placeholder="Requester" style="width:100%" />
      </div>\`,
  }),
}`,...P.parameters?.docs?.source},description:{story:"Suggest requesters from a static list, filtered by a custom `filterOption`.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MAutoComplete },
    setup: () => ({ options: toOptions(TAGS) }),
    template: \`
      <div class="sb-col" style="width:320px">
        <div class="sb-label">With default value</div>
        <MAutoComplete :options="options" default-value="printer" />
        <div class="sb-label">Disabled</div>
        <MAutoComplete :options="options" default-value="vpn" disabled />
        <div class="sb-label">Small</div>
        <MAutoComplete :options="options" size="small" placeholder="Small" />
      </div>\`,
  }),
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByPlaceholderText('Add a tag')
    await userEvent.type(input, 'pass')
    await expect(args.onSearch).toHaveBeenLastCalledWith('pass')
    const option = await within(document.body).findByText('password-reset', { selector: '.ant-select-item-option-content' })
    await userEvent.click(option)
    await waitFor(() => expect(input).toHaveValue('password-reset'))
    await expect(args.onChange).toHaveBeenLastCalledWith('password-reset')
    await expect(canvas.getByTestId('value')).toHaveTextContent('password-reset')
  },
}`,...I.parameters?.docs?.source},description:{story:"Interaction test: type to narrow suggestions, choose one, `change` carries the chosen value.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`rulesStory('AutoComplete')`,...L.parameters?.docs?.source},description:{story:`Last on the page: which variant for which use case (CODE SUGGESTED; DEV SUGGESTED has its own page).`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`allVariants({
  component: MAutoComplete,
  name: 'MAutoComplete',
  base: { options: AC_OPTIONS, placeholder: 'Email address' },
  wrap: width(220),
  sections: [
    section('MAutoComplete', 'size', ['small', 'middle', 'large'], { default: 'middle' }),
    section('MAutoComplete', 'bordered', [true, false], { default: true }),
    section('MAutoComplete', 'allowClear', [true, false], { default: true, props: { value: 'aarav.shah@example.com' } }),
    section('MAutoComplete', 'backfill', [false, true], { default: false }),
    section('MAutoComplete', 'disabled', [false, true], { default: false }),
  ],
})`,...R.parameters?.docs?.source},description:{story:`MAutoComplete sizes and states, with product usage.`,...R.parameters?.docs?.description}}}}))();export{R as AllVariants,N as EmailSuggestions,j as Playground,L as Rules,F as States,P as StaticFiltered,I as TypeAndChoose,z as __namedExportsOrder,A as default};