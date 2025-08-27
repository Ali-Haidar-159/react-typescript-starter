import type React from "react"

// type myType = {

//     children : React.ReactNode 

// }

type designType = {

    design : React.CSSProperties 

}

function Card (props : designType)
{

    return (<>
    
        {/* <h5>{props.children}</h5> */}
        <h1 style={props.design}>Bangladesh</h1>
    
    </>)

}

export {Card}