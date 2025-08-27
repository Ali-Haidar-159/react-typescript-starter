import { Card } from "./components/Card"
import { Test } from "./components/Test"

function App ()
{
    return (

        <div>

            <h1>User Management</h1>

            <Test check={false}/>

            <Card design={{color:"red"}} />

        </div>

    )
}

export {App}