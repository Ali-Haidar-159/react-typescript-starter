import type { JSX } from "react"
import { User } from "./components/User"

function App () : JSX.Element 
{

    return (

        <div>

            <h1>User Management</h1>

            <User parent={[{name:"Nurul" , nid:123589} , {name:"Nilufa" , nid:658744}]} name="ali" id={123} isStudent={true} language={["bangla" , "english"]}/>

        </div>

    )

}

export {App}