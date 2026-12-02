import { memo } from "react";


const ChildComponent = memo(function({printHello}){
    console.log("");
    return <div>ChildComponent</div>
})

export default ChildComponent