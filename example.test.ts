import {test,describe,vi,expect,Mocked} from 'vitest'
import { testFn,request } from './utils'
import axios from 'axios'
vi.mock('axios')
const mockAxios=axios as Mocked<typeof axios>   // 类型断言

// callback test
// mock
describe('function',()=>{
    test('create a mock function',()=>{
        const callback=vi.fn()
        testFn(12,callback)
        expect(callback).toHaveBeenCalled()
        expect(callback).toHaveBeenCalledWith(12)
    })
    test('spy on method',()=>{
        const obj={
            getName:()=>1
        }
        const spy=vi.spyOn(obj,'getName')
        obj.getName()
        expect(spy).toHaveBeenCalled()
        obj.getName()
        expect(spy).toHaveBeenCalledTimes(2)
    })
    test('mock third party module',async()=>{
        // mockAxios.get.mockImplementation(()=>Promise.resolve({data:123}))
        mockAxios.get.mockResolvedValue({data:123})
        const result=await request()
        expect(result).toBe(123)
    })
})