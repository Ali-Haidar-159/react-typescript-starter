
type user = {
    name : string , 
    id:number , 
    isStudent:boolean,
    language : string[] ,
    parent : {
        name : string ,
        nid : number
    }[]
}

function User(props : user )
{
    return (<>
    
        {props.isStudent ? <h3 style={{color:"red"}}>My name is {props.name}</h3> : "Not a student"}
        {props.language.map(function(item,index){

            return <span key={index}>{item} </span>

        })}
        
        {props.parent.map(function(item,index){

            return <div key={index}>
                <p>{item.name}</p>
                <p>{item.nid}</p>
            </div>

        })}
    
    </>)
}

export {User }