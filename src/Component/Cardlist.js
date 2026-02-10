import Card from "./Card";

function Cardlist({product1}) {


    console.log(product1);
    return (
        <>
       <p>This is component Cardlist</p>
        {
        product1 && product1.map((p,ind) => {
            return (<Card {...p} key={ind} />)
        })
    }
        </>
    )
}
export  default Cardlist