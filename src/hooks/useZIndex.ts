import { ref , computed} from "vue"

const zIndex=ref(0)
const useZIndex=(initialValue=2000)=>{
    const initialZIndex=ref(initialValue)

    const curretnZIndex=computed(()=>{
        return zIndex.value+initialZIndex.value
    })

    const nextZIndex=()=>{
        zIndex.value++
        return curretnZIndex.value
    }

    return {
        initialZIndex,
        curretnZIndex,
        nextZIndex
    }
}

export default useZIndex