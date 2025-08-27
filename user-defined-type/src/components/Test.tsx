
type status = {
    check : boolean
}

function Test(props : status)
{

    return (<>
    
        {props.check ? <p>Data is fetched successfully</p> : <p>Failed</p>}
    
    </>)

}

export {Test}