import { describe,expect,test} from 'vitest'
import {mount} from '@vue/test-utils'
import Button from './Button.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import Icon from '../Icon/Icon.vue'

describe('Button.vue',()=>{
    test('basic button',()=>{
        const wrapper=mount(Button,{
            props:{
                type:'primary'
            },
            slots:{
                default:'button'
            }
        })
        console.log(wrapper.html)
        expect(wrapper.classes()).toContain('vk-button--primary')
        // 测试slot
        // get,find
        expect(wrapper.get('button').text()).toBe('button')
        // 测试events
        wrapper.get('button').trigger('click')
        console.log(wrapper.emitted())
        expect(wrapper.emitted()).toHaveProperty('click')
    })
    test('disabled',()=>{
        const wrapper=mount(Button,{
            props:{
                disabled:true
            },
            slots:{
                default:'disabled'
            }
        })
        // attributes
        expect(wrapper.attributes('disabled')).toBeDefined()
        expect(wrapper.find('button').element.disabled).toBeDefined()

        // 测试events
        wrapper.get('button').trigger('click')
        expect(wrapper.emitted()).not.toHaveProperty('click')
    })
    test('icon',()=>{
        const wrapper=mount(Button,{
            props:{
                icon:'arrow-up'
            },
            slots:{
                default:'disabled'
            },
            global:{   // 引入第三方组件库时新增的属性
                stubs:['FontAwesomeIcon']
            }
        })
        console.log(wrapper.html())
        const iconElement=wrapper.findComponent(FontAwesomeIcon)
        expect(iconElement.exists()).toBeTruthy()
        expect(iconElement.attributes('icon')).toBe('arrow-up')
    })
    test('loading',()=>{
        const wrapper=mount(Button,{
            props:{
                loading:true
            },
            slots:{
                default:'loading'
            },
            global:{   // 引入第三方组件库时新增的属性
                stubs:['Icon']
            }
        })
        console.log(wrapper.html())
        const iconElement=wrapper.findComponent(Icon)
        expect(iconElement.exists()).toBeTruthy()
        expect(iconElement.attributes('icon')).toBe('spinner')
        expect(wrapper.attributes('disabled')).toBeDefined()
    })
})