import { useEffect, useState } from "react"

 function useApi(url){

    const [product, setProduct] = useState([null]);
    const[loading, setLoading] = useState(false);
    useEffect(()=>{
        setLoading(true);
        fetch (url)
        .then(data =>data.json())
        .then(data2 =>setProduct(data2))
        .finally(()=>setLoading (false));
    },[url]);
         console.log(product);

       return {product, loading};
 }

 export default useApi;