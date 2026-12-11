import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,pt as i,t as a,y as o}from"./vue.esm-bundler-DNBgFaE9.js";import{c as s,s as c}from"./components-DiZw3HHf.js";import{n as l,t as u}from"./iframe-Be0r8N0f.js";import{n as d,t as f}from"./VariantSheet-D-YiejSQ.js";import{a as p,i as m,n as h}from"./_variant-items-BVap0D92.js";var g,_=e((()=>{s(),u(),s(),g=l(c)})),v,y,b,x,S,C,w,T,E,D,O,k,A,j;e((()=>{n(),a(),_(),d(),h(),t(),{fn:v,expect:y,userEvent:b,within:x,waitFor:S,fireEvent:C}=__STORYBOOK_MODULE_TEST__,w={title:`Components/Input Search`,component:g,argTypes:{modelValue:{control:`text`,description:"Bound value (`v-model`)."},type:{control:`text`,description:'When `"search"`, Enter is swallowed and re-emitted as `search`.',table:{defaultValue:{summary:`text`}}},defaultValue:{control:`text`},placeholder:{control:`text`},enterButton:{control:`boolean`,description:`Shows a filled primary search button (ant prop).`},loading:{control:`boolean`,description:`Spinner on the search button (ant prop).`},allowClear:{control:`boolean`},disabled:{control:`boolean`},size:{control:`inline-radio`,options:[`small`,`middle`,`large`]},"onUpdate:modelValue":{action:`update:modelValue`,table:{category:`Events`}},onSearch:{action:`search`,description:`Search button / Enter — receives the current text.`,table:{category:`Events`}},onEnterKey:{action:`enterKey`,description:"Declared, but ant `Input.Search` consumes Enter (it fires `search`), so this does not fire.",table:{category:`Events`}}},args:{placeholder:`Search requests by subject or ID`,enterButton:!1,loading:!1,allowClear:!0,disabled:!1,size:`middle`,onSearch:v(),onEnterKey:v()},render:e=>({components:{MInputSearch:g},setup(){let t=r(e.modelValue??``),n=o(()=>{let{modelValue:t,...n}=e;return n});return i(()=>e.modelValue,e=>t.value=e),{rest:n,value:t}},template:`
      <div style="width:380px">
        <MInputSearch v-bind="rest" v-model="value" />
        <div class="sb-label" style="margin-top:8px">Value: <code data-testid="value">{{ value }}</code></div>
      </div>`}),parameters:{docs:{description:{component:'Text box with a search action: emits `search` when the search button is\nclicked or Enter is pressed. Usually reached through `<MInput type="search">`.\nList pages should use the product\'s `FlotoSearchBar`, which wraps this with\ndebouncing; use this directly for small in-panel searches.'}}}},T={},E={args:{enterButton:!0}},D={args:{enterButton:!0,loading:!0,modelValue:`printer`}},O={render:()=>({components:{MInputSearch:g},template:`
      <div class="sb-col" style="width:380px">
        <MInputSearch size="small" placeholder="Small" />
        <MInputSearch placeholder="Search knowledge base" />
        <MInputSearch size="large" placeholder="Large with button" enter-button />
        <MInputSearch placeholder="Disabled" disabled />
        <MInput type="search" placeholder='Via <MInput type="search">' />
      </div>`})},k={play:async({canvasElement:e,args:t})=>{let n=x(e),r=n.getByPlaceholderText(/search requests/i);await b.type(r,`VPN`),await S(()=>y(n.getByTestId(`value`)).toHaveTextContent(`VPN`)),await b.click(e.querySelector(`.ant-input-search-button`)),await y(t.onSearch).toHaveBeenCalledWith(`VPN`),await C.keyDown(r,{key:`Enter`,code:`Enter`,keyCode:13}),await y(t.onSearch).toHaveBeenCalledTimes(2)}},A=f({component:g,name:`MInputSearch`,base:{placeholder:`Search requests`},wrap:p(240),sections:[m(`MInputSearch`,`enterButton`,[!1,!0],{default:!1}),m(`MInputSearch`,`size`,[`small`,`middle`,`large`],{default:`middle`}),m(`MInputSearch`,`loading`,[!1,!0],{default:!1,props:{enterButton:!0}}),m(`MInputSearch`,`disabled`,[!1,!0],{default:!1})]}),j=[`Playground`,`EnterButton`,`Loading`,`Variants`,`SearchBehaviour`,`AllVariants`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{ args: { enterButton: true } }`,...E.parameters?.docs?.source},description:{story:`MInputSearch variants. The product never renders it directly (search inputs use FlotoSearchBar).`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{ args: { enterButton: true, loading: true, modelValue: 'printer' } }`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MInputSearch },
    template: \`
      <div class="sb-col" style="width:380px">
        <MInputSearch size="small" placeholder="Small" />
        <MInputSearch placeholder="Search knowledge base" />
        <MInputSearch size="large" placeholder="Large with button" enter-button />
        <MInputSearch placeholder="Disabled" disabled />
        <MInput type="search" placeholder='Via <MInput type="search">' />
      </div>\`,
  }),
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByPlaceholderText(/search requests/i)
    await userEvent.type(input, 'VPN')
    await waitFor(() => expect(canvas.getByTestId('value')).toHaveTextContent('VPN'))
    await userEvent.click(canvasElement.querySelector('.ant-input-search-button'))
    await expect(args.onSearch).toHaveBeenCalledWith('VPN')
    await fireEvent.keyDown(input, { key: 'Enter', code: 'Enter', keyCode: 13 })
    // ant's Input.Search handles Enter itself and calls search; \`enterKey\` is not reached.
    await expect(args.onSearch).toHaveBeenCalledTimes(2)
  },
}`,...k.parameters?.docs?.source},description:{story:"Interaction test: typing updates v-model; the search button and Enter both emit `search` with the text.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`allVariants({
  component: MInputSearch,
  name: 'MInputSearch',
  base: { placeholder: 'Search requests' },
  wrap: width(240),
  sections: [
    section('MInputSearch', 'enterButton', [false, true], { default: false }),
    section('MInputSearch', 'size', ['small', 'middle', 'large'], { default: 'middle' }),
    section('MInputSearch', 'loading', [false, true], { default: false, props: { enterButton: true } }),
    section('MInputSearch', 'disabled', [false, true], { default: false }),
  ],
})`,...A.parameters?.docs?.source}}}}))();export{A as AllVariants,E as EnterButton,D as Loading,T as Playground,k as SearchBehaviour,O as Variants,j as __namedExportsOrder,w as default};