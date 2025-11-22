export function ProductCard(props:any){
    return (
        <div>
            <img src={props.src} alt={props.title}/>
            <p>{props.title}</p>
            <p>$ {props.price}</p>
        </div>
    )
}