import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{A as r,N as i,it as a,t as o}from"./vue.esm-bundler-DNBgFaE9.js";import{b as s,g as c}from"./MenuChoices-QxfO9VV4.js";import{i as l,n as u}from"./RulesView-Du8EFGdr.js";import{U as d}from"./suggested-CyESN3qt.js";import{n as f,t as p}from"./VariantSheet-CyRJCRqr.js";import{n as m,t as h}from"./Avatar-B42TWgv9.js";import{a as g,i as _,t as v}from"./data-display-DyI5DX1W.js";var y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;e((()=>{n(),u(),s(),o(),f(),d(),m(),g(),t(),{expect:y,within:b,waitFor:x}=__STORYBOOK_MODULE_TEST__,S={title:`Components/Avatar`,component:h,argTypes:{size:{control:`select`,options:[24,32,40,50,64,`small`,`default`,`large`],description:"Pixel size, or one of `small` | `default` | `large`.",table:{defaultValue:{summary:`50`}}},shape:{control:`inline-radio`,options:[`circle`,`square`],table:{defaultValue:{summary:`circle`}}},src:{control:`text`,description:`Image URL. Falls back to the slot when the image fails to load.`},alt:{control:`text`,table:{defaultValue:{summary:`Avatar`}}},icon:{control:!1,description:"Passed through to Ant `icon`. Prefer the `#icon` slot with an `MIcon`."},default:{control:`text`,description:`Initials / text content (default slot)`,table:{category:`Slots`}},iconSlot:{name:`icon`,control:!1,description:`Icon shown instead of the text content`,table:{category:`Slots`}}},args:{size:32,shape:`square`,src:``,alt:`Priya Sharma`,default:`PS`},render:e=>({components:{MAvatar:h},setup:()=>({args:e}),template:`<MAvatar v-bind="{ ...args, src: args.src || undefined }">{{ args.default }}</MAvatar>`}),parameters:{docs:{description:{component:"Avatars represent a person or an entity (requester, technician, group).\nShow a photo when one exists, otherwise initials or an icon. In product\nscreens prefer `FlotoUserAvatar`, which resolves the user by id and falls\nback to initials automatically — use `MAvatar` directly only for static content."}}}},C={},w={render:()=>({components:{MAvatar:h},template:`
      <div class="sb-row">
        <!-- The sizes the product passes to FlotoUserAvatar, all square as in the product. -->
        <MAvatar shape="square" :size="20">PS</MAvatar>
        <MAvatar shape="square" size="small">PS</MAvatar>
        <MAvatar shape="square" :size="24">PS</MAvatar>
        <MAvatar shape="square" :size="25">PS</MAvatar>
        <MAvatar shape="square" :size="32">PS</MAvatar>
        <MAvatar shape="square" :size="70">PS</MAvatar>
      </div>`})},T={render:()=>({components:{MAvatar:h},setup:()=>({a:v[1]}),template:`
      <div class="sb-row">
        <MAvatar shape="circle" :size="48" :src="a.avatar" :alt="a.name" />
        <MAvatar shape="square" :size="48" :src="a.avatar" :alt="a.name" />
        <MAvatar shape="circle" :size="48">{{ a.initials }}</MAvatar>
        <MAvatar shape="square" :size="48">{{ a.initials }}</MAvatar>
      </div>`})},E={render:()=>({components:{MAvatar:h},setup:()=>({agents:v,people:c.slice(0,6)}),template:`
      <div class="sb-col">
        <div class="sb-label">Image</div>
        <div class="sb-row">
          <MAvatar v-for="a in people" :key="a.name" :size="40" :src="a.src" :alt="a.name" />
        </div>
        <div class="sb-label">Initials</div>
        <div class="sb-row">
          <MAvatar v-for="a in agents" :key="a.id" :size="40" :style="{ backgroundColor: a.color }">{{ a.initials }}</MAvatar>
        </div>
        <div class="sb-label">Icon</div>
        <div class="sb-row">
          <MAvatar :size="40"><template #icon><MIcon name="user" /></template></MAvatar>
          <MAvatar :size="40" shape="square"><template #icon><MIcon name="users" /></template></MAvatar>
          <MAvatar :size="40" style="background-color:#14a37f"><template #icon><MIcon name="bot" /></template></MAvatar>
        </div>
      </div>`})},D={render:()=>({components:{MAvatar:h},template:`
      <div class="sb-row">
        <MAvatar :size="48" src="data:image/png;base64,broken" alt="Rahul Mehta">RM</MAvatar>
      </div>`})},O={render:()=>({components:{MAvatar:h},setup:()=>({shown:c.slice(0,4).map(e=>({...e,id:e.name,avatar:e.src})),extra:2}),template:`
      <div style="display:flex;align-items:center">
        <MAvatar
          v-for="(a, i) in shown"
          :key="a.id"
          :size="36"
          :src="a.avatar"
          :alt="a.name"
          :title="a.name"
          :style="{ marginInlineStart: i ? '-10px' : 0, border: '2px solid var(--page-background-color, #fff)' }"
        />
        <MAvatar :size="36" :title="extra + ' more'" style="margin-inline-start:-10px;border:2px solid var(--page-background-color, #fff);background:#dee5ed;color:#364658">+{{ extra }}</MAvatar>
      </div>`}),play:async({canvasElement:e})=>{let t=b(e);await x(()=>y(t.getByText(`+2`)).toBeVisible()),await y(e.querySelectorAll(`.ant-avatar`)).toHaveLength(5)}},k=r({setup:()=>()=>i(h,{size:40},{icon:()=>i(a(`MIcon`),{name:`user`})})}),A=(e,t)=>()=>i(h,{size:40,src:_(e,t)}),j=l(`Avatar`),M=p({component:h,name:`MAvatar`,slot:`PS`,base:{size:40},sections:[{prop:`shape`,default:`circle`,values:[`circle`,`square`]},{prop:`size`,hint:`default is 50px`,default:`50`,values:[`small`,`default`,`large`,32,40,50,64]},{title:`Content`,items:[{label:`initials (default slot)`,props:{}},{label:`#icon slot`,component:k},{label:`src (image)`,component:r({setup:()=>A(`Priya Sharma`,0)})}]}]}),N=[`Playground`,`Sizes`,`Shapes`,`ContentTypes`,`ImageFallback`,`StackedWithOverflow`,`Rules`,`AllVariants`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MAvatar },
    template: \`
      <div class="sb-row">
        <!-- The sizes the product passes to FlotoUserAvatar, all square as in the product. -->
        <MAvatar shape="square" :size="20">PS</MAvatar>
        <MAvatar shape="square" size="small">PS</MAvatar>
        <MAvatar shape="square" :size="24">PS</MAvatar>
        <MAvatar shape="square" :size="25">PS</MAvatar>
        <MAvatar shape="square" :size="32">PS</MAvatar>
        <MAvatar shape="square" :size="70">PS</MAvatar>
      </div>\`,
  }),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MAvatar },
    setup: () => ({ a: AGENTS[1] }),
    template: \`
      <div class="sb-row">
        <MAvatar shape="circle" :size="48" :src="a.avatar" :alt="a.name" />
        <MAvatar shape="square" :size="48" :src="a.avatar" :alt="a.name" />
        <MAvatar shape="circle" :size="48">{{ a.initials }}</MAvatar>
        <MAvatar shape="square" :size="48">{{ a.initials }}</MAvatar>
      </div>\`,
  }),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MAvatar },
    setup: () => ({ agents: AGENTS, people: PEOPLE.slice(0, 6) }),
    template: \`
      <div class="sb-col">
        <div class="sb-label">Image</div>
        <div class="sb-row">
          <MAvatar v-for="a in people" :key="a.name" :size="40" :src="a.src" :alt="a.name" />
        </div>
        <div class="sb-label">Initials</div>
        <div class="sb-row">
          <MAvatar v-for="a in agents" :key="a.id" :size="40" :style="{ backgroundColor: a.color }">{{ a.initials }}</MAvatar>
        </div>
        <div class="sb-label">Icon</div>
        <div class="sb-row">
          <MAvatar :size="40"><template #icon><MIcon name="user" /></template></MAvatar>
          <MAvatar :size="40" shape="square"><template #icon><MIcon name="users" /></template></MAvatar>
          <MAvatar :size="40" style="background-color:#14a37f"><template #icon><MIcon name="bot" /></template></MAvatar>
        </div>
      </div>\`,
  }),
}`,...E.parameters?.docs?.source},description:{story:`The three content types: photo, initials and icon.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MAvatar },
    template: \`
      <div class="sb-row">
        <MAvatar :size="48" src="data:image/png;base64,broken" alt="Rahul Mehta">RM</MAvatar>
      </div>\`,
  }),
}`,...D.parameters?.docs?.source},description:{story:`Broken image URL: the avatar falls back to its text content.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MAvatar },
    setup: () => ({ shown: PEOPLE.slice(0, 4).map((p) => ({ ...p, id: p.name, avatar: p.src })), extra: 2 }),
    template: \`
      <div style="display:flex;align-items:center">
        <MAvatar
          v-for="(a, i) in shown"
          :key="a.id"
          :size="36"
          :src="a.avatar"
          :alt="a.name"
          :title="a.name"
          :style="{ marginInlineStart: i ? '-10px' : 0, border: '2px solid var(--page-background-color, #fff)' }"
        />
        <MAvatar :size="36" :title="extra + ' more'" style="margin-inline-start:-10px;border:2px solid var(--page-background-color, #fff);background:#dee5ed;color:#364658">+{{ extra }}</MAvatar>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await waitFor(() => expect(canvas.getByText('+2')).toBeVisible())
    await expect(canvasElement.querySelectorAll('.ant-avatar')).toHaveLength(5)
  },
}`,...O.parameters?.docs?.source},description:{story:'`MAvatar` has no group component. Stacks of assignees are composed with\nnegative margins and a trailing "+N" avatar for the overflow.',...O.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`rulesStory('Avatar')`,...j.parameters?.docs?.source},description:{story:`Last on the page: which variant for which use case (CODE SUGGESTED; DEV SUGGESTED has its own page).`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`allVariants({
  component: MAvatar,
  name: 'MAvatar',
  slot: 'PS',
  base: { size: 40 },
  sections: [
    { prop: 'shape', default: 'circle', values: ['circle', 'square'] },
    { prop: 'size', hint: 'default is 50px', default: '50', values: ['small', 'default', 'large', 32, 40, 50, 64] },
    {
      title: 'Content',
      items: [
        { label: 'initials (default slot)', props: {} },
        { label: '#icon slot', component: vsAvatarIcon },
        { label: 'src (image)', component: V.defineComponent({ setup: () => vsAvatarImg('Priya Sharma', 0) }) },
      ],
    },
  ],
})`,...M.parameters?.docs?.source},description:{story:`Every shape, size and content type, with product usage.`,...M.parameters?.docs?.description}}}}))();export{M as AllVariants,E as ContentTypes,D as ImageFallback,C as Playground,j as Rules,T as Shapes,w as Sizes,O as StackedWithOverflow,N as __namedExportsOrder,S as default};