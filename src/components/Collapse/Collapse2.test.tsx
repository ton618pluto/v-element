import {describe,test,expect} from 'vitest'
import {mount} from '@vue/test-utils'
import Collapse from './Collapse.vue'
import CollapseItem from './CollapseItem.vue'
// import {h} from 'vue'

describe('Collapse.vue',()=>{
    test('basic collapse',async ()=>{
        const wrapper=mount(Collapse,{
            props:{
                modelValue:['a']
            },
            slots:{
                default:
                    (
                        <>
                            <CollapseItem name="a" title='title a'>content a</CollapseItem>
                            <CollapseItem name="b" title='title b'>content b</CollapseItem>
                            <CollapseItem name="c" title='title c' disabled>content c</CollapseItem>
                        </>
                    )
            },
            global:{
                stubs:['Icon']
            },
            attachTo:document.body
        })

        // console.log(wrapper.html())

        const headers=wrapper.findAll('.vk-collapse-item__header')
        const contents=wrapper.findAll('.vk-collapse-item__wrapper')

        // 测试：长度
        expect(headers.length).toBe(3)
        expect(contents.length).toBe(3)

        // 测试：文本
        const firstHeader=headers[0]
        const secondHeader=headers[1]
        expect(firstHeader.text()).toBe('title a')

        // 测试：内容
        const firstContent=contents[0]
        const secondContent=contents[1]
        const disabledContent=contents[2]
        expect(firstContent.isVisible()).toBeTruthy()
        expect(secondContent.isVisible()).toBeFalsy()
        expect(firstContent.text()).toBe('content a')

        // 测试：行为
        await firstHeader.trigger('click')
        // console.log(firstContent.html())
        expect(firstContent.isVisible()).toBeFalsy()
        await secondHeader.trigger('click')
        expect(secondContent.isVisible()).toBeTruthy()
        expect(wrapper.emitted()).toHaveProperty('change')
        const changeEvent=wrapper.emitted('change') as any[]
        console.table(changeEvent)
        // expect(changeEvent).toHaveLength(1)
        expect(changeEvent).toHaveLength(2)
        expect(changeEvent[0]).toEqual([[]])
        expect(changeEvent[1]).toEqual([['b']])

        // 测试：disabled
        const disabledHeader=headers[2]
        expect(disabledHeader.classes()).toContain('is-disabled')
        await disabledHeader.trigger('click')
        expect(disabledContent.isVisible()).toBeFalsy()
    })

})