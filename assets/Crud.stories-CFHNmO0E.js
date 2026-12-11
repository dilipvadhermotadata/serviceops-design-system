import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,t as i}from"./vue.esm-bundler-DNBgFaE9.js";import{lr as a,n as o,os as s,t as c,ur as l,us as u}from"./iframe-Be0r8N0f.js";import{r as d,t as f}from"./AutoVariants-CdN6_Ohk.js";var p,m=e((()=>{l(),c(),l(),p=o(a)})),h,g,_,v,y,b,x,S,C,w,T,E,D;e((()=>{n(),i(),m(),u(),d(),t(),{expect:h,fn:g,userEvent:_,within:v,waitFor:y}=__STORYBOOK_MODULE_TEST__,b=[{id:1,name:`Hardware Failure`,priorityId:3},{id:2,name:`Software Installation`,priorityId:2},{id:3,name:`Access Request`,priorityId:1}],x={title:`App Components/Data/Crud`,component:p,argTypes:{pageSize:{control:`number`,description:`Kept for API parity with the container (default 25).`},defaultItem:{control:`object`,description:"Merged into every item opened with `create()`."},createFn:{control:!1,description:"`(item) => Promise<item>` — called for items without `id`."},updateFn:{control:!1,description:"`(item) => Promise<item>` — called for items with `id`."},deleteFn:{control:!1,description:"`(item) => Promise`"},getFn:{control:!1,description:"Optional loader used by `edit(item)` before opening the form."},onFormHide:{action:`form-hide`,table:{category:`Events`}},default:{control:!1,table:{category:`Slots`},description:"`{ activeItem, editingItem, activateItem, resetActiveItem, create, edit, submitForm, remove, hideForm, processing, setProcessing, resetForm }`"}},args:{pageSize:25,defaultItem:{priorityId:2},createFn:g(e=>new Promise(t=>setTimeout(()=>t({...e,id:Date.now()}),400))),updateFn:g(e=>new Promise(t=>setTimeout(()=>t({...e}),400))),deleteFn:g(()=>Promise.resolve()),onFormHide:g()},render:e=>({setup(){let t=r([...b]);return{args:e,items:t,priorityName:e=>(s.find(t=>t.id===e)||{}).name,save:(e,n)=>e(n).then(e=>{let n=t.value.findIndex(t=>t.id===e.id);n>=0?t.value.splice(n,1,e):t.value.push(e)}),del:(e,n)=>e(n).then(()=>t.value=t.value.filter(e=>e.id!==n.id))}},template:`
      <FlotoCrud v-bind="args" v-slot="{ create, edit, editingItem, hideForm, submitForm, remove, processing, activeItem, activateItem }">
        <div style="max-width: 560px">
          <div class="flex items-center justify-between mb-2">
            <h5 class="mb-0">Categories</h5>
            <MButton @click="create()">Add Category</MButton>
          </div>
          <div
            v-for="item in items"
            :key="item.id"
            class="flex items-center justify-between p-2 mb-1 rounded border border-solid cursor-pointer"
            :class="activeItem && activeItem.id === item.id ? 'border-primary' : 'border-neutral-lighter'"
            :data-testid="'row-' + item.id"
            @click="activateItem(item)"
          >
            <span>{{ item.name }} <small class="text-neutral-light ml-2">{{ priorityName(item.priorityId) }}</small></span>
            <span class="flex">
              <MButton variant="transparent" class="small-icon-button" :aria-label="'Edit ' + item.name" @click.stop="edit(item)"><MIcon name="pencil" /></MButton>
              <MButton variant="transparent" class="small-icon-button" :aria-label="'Delete ' + item.name" @click.stop="del(remove, item)"><MIcon name="trash-alt" /></MButton>
            </span>
          </div>
          <div v-if="editingItem" class="mt-3 p-3 rounded border border-solid border-neutral-lighter" data-testid="inline-form">
            <h6>{{ editingItem.id ? 'Edit Category' : 'New Category' }}</h6>
            <MInput v-model="editingItem.name" placeholder="Category name" aria-label="Category name" />
            <div class="mt-2">
              <MButton class="mr-2" :loading="processing" @click="save(submitForm, editingItem)">Save</MButton>
              <MButton variant="default" @click="hideForm">Cancel</MButton>
            </div>
          </div>
        </div>
      </FlotoCrud>`})},S={},C={play:async({canvasElement:e,args:t})=>{let n=v(e);await _.click(n.getByRole(`button`,{name:`Add Category`}));let r=await n.findByLabelText(`Category name`);await _.type(r,`Network Outage`),await _.click(n.getByRole(`button`,{name:`Save`})),await y(()=>h(t.createFn).toHaveBeenCalledWith(h.objectContaining({name:`Network Outage`,priorityId:2}))),await y(()=>h(n.getByText(`Network Outage`)).toBeVisible()),await y(()=>h(n.queryByTestId(`inline-form`)).toBeNull()),await h(t.onFormHide).toHaveBeenCalled()}},w={play:async({canvasElement:e,args:t})=>{let n=v(e);await _.click(n.getByRole(`button`,{name:`Edit Access Request`}));let r=await n.findByLabelText(`Category name`);await _.clear(r),await _.type(r,`Access & Permissions`),await _.click(n.getByRole(`button`,{name:`Save`})),await y(()=>h(t.updateFn).toHaveBeenCalledWith(h.objectContaining({id:3,name:`Access & Permissions`}))),await y(()=>h(n.getByText(`Access & Permissions`)).toBeVisible())}},T={play:async({canvasElement:e,args:t})=>{let n=v(e);await _.click(n.getByTestId(`row-2`)),await y(()=>h(n.getByTestId(`row-2`).className).toMatch(/border-primary/)),await _.click(n.getByRole(`button`,{name:`Delete Hardware Failure`})),await y(()=>h(t.deleteFn).toHaveBeenCalled()),await y(()=>h(n.queryByText(`Hardware Failure`)).toBeNull())}},E=f(x,`FlotoCrud`),D=[`Playground`,`CreateFlow`,`EditFlow`,`ActivateAndDelete`,`AllVariants`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Add Category' }))
    const input = await canvas.findByLabelText('Category name')
    await userEvent.type(input, 'Network Outage')
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
    await waitFor(() => expect(args.createFn).toHaveBeenCalledWith(expect.objectContaining({ name: 'Network Outage', priorityId: 2 })))
    await waitFor(() => expect(canvas.getByText('Network Outage')).toBeVisible())
    await waitFor(() => expect(canvas.queryByTestId('inline-form')).toBeNull())
    await expect(args.onFormHide).toHaveBeenCalled()
  },
}`,...C.parameters?.docs?.source},description:{story:"`create()` opens an item merged with `defaultItem`; Save routes to `createFn`.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Edit Access Request' }))
    const input = await canvas.findByLabelText('Category name')
    await userEvent.clear(input)
    await userEvent.type(input, 'Access & Permissions')
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
    await waitFor(() => expect(args.updateFn).toHaveBeenCalledWith(expect.objectContaining({ id: 3, name: 'Access & Permissions' })))
    await waitFor(() => expect(canvas.getByText('Access & Permissions')).toBeVisible())
  },
}`,...w.parameters?.docs?.source},description:{story:"`edit(item)` clones the item; Save routes to `updateFn` because it has an `id`.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByTestId('row-2'))
    await waitFor(() => expect(canvas.getByTestId('row-2').className).toMatch(/border-primary/))
    await userEvent.click(canvas.getByRole('button', { name: 'Delete Hardware Failure' }))
    await waitFor(() => expect(args.deleteFn).toHaveBeenCalled())
    await waitFor(() => expect(canvas.queryByText('Hardware Failure')).toBeNull())
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoCrud')`,...E.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...E.parameters?.docs?.description}}}}))();export{T as ActivateAndDelete,E as AllVariants,C as CreateFlow,w as EditFlow,S as Playground,D as __namedExportsOrder,x as default};