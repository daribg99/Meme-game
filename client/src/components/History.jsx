export function History(props){
    return(
        <>
        <h1>This is you game's history {props.user ? props.user.name : null}</h1>
        </>
    )
}