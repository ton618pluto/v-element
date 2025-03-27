import {vi,test,describe,expect,beforeEach} from 'vitest'
import {mount} from '@vue/test-utils'
import Tooltip from './Tooltip.vue'
vi.mock('@popperjs/core')
const onVisibleChange=vi.fn()
describe('Tooltip.vue',()=>{
  beforeEach(()=>{
    vi.useFakeTimers()
  })
  test('basic tooltip',async ()=>{
    const wrapper=mount(()=>
      <div>
        <div id="outside">
          <Tooltip content='hello tooltip' trigger='click' onVisible-change={onVisibleChange}>
            <button id='trigger'>trigger</button>
          </Tooltip>
        </div>
      </div>
      ,{
        attachTo:document.body
      }
    )

    // 静态测试：trigger和popper是否存在
    const triggerArea=wrapper.find('#trigger')
    expect(triggerArea.exists()).toBeTruthy()
    expect(wrapper.find('.vk-tooltip__popper').exists()).toBeFalsy()
    console.log('before',wrapper.html());
    

    // 测试点击行为
    triggerArea.trigger('click')
    await vi.runAllTimers()   // 因为防抖中有定时器，所以需要模拟定时器，并等待DOM更新完毕
    expect(wrapper.find('.vk-tooltip__popper').exists()).toBeTruthy()
    expect(wrapper.get('.vk-tooltip__popper').text()).toBe('hello tooltip')
    expect(onVisibleChange).toHaveBeenCalledWith(true)
    console.log('after',wrapper.html());

    // triggerArea.trigger('click')
    // await vi.runAllTimers()   // 模拟定时器，并等待DOM更新完毕
    // expect(wrapper.find('.vk-tooltip__popper').exists()).toBeFalsy()
    // expect(onVisibleChange).toHaveBeenLastCalledWith(false)
    // console.log('after',wrapper.html());

    // 测试点击外侧
    wrapper.get('#outside').trigger('click')
    await vi.runAllTimers()
    expect(wrapper.find('.vk-tooltip__popper').exists()).toBeFalsy()
    expect(onVisibleChange).toHaveBeenLastCalledWith(false)
  })
})