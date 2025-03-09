import axios from "axios"

export function testFn(num:number,callback:Function){
    if(num>10){
        callback(num)
    }
}

export async function request(){
    const {data}=await axios.get('fake.url')
    return data
}