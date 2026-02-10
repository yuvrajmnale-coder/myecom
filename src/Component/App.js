import { useEffect, useState } from 'react';
import Cardlist from './Cardlist';
import useApi from './useApi';

function App() {
    // const [product,setProduct] = useState([]);
     const[url, setUrl] = useState("http://localhost:3000/product");
     const{ product:prod, loading :load} = useApi(url);
    // useEffect(() => {
    //     fetch(url)
    //     .then(data => data.json())
    
    //     .then(data2 => setProduct(data2));
    //  },[url]);

    //   console.log(product);
      console.log("render");
    return (
     <>
     <p>this is parent component App</p>
     {/* <button onClick={()=>setcnt(cnt+1)}>callapi</button> */}
     <div>
      <button onClick={()=>setUrl("http://localhost:3000/product")}>All</button>
      <button onClick={()=>setUrl(`http://localhost:3000/product?category=Laptop`)}>Laptop</button>
      <button onClick={()=>setUrl(`http://localhost:3000/product?category=Watch`)}>Watch</button>
      <button onClick={()=>setUrl(`http://localhost:3000/product?category=Smartphone`)}>Smartphone</button>
       <button onClick={()=>setUrl(`http://localhost:3000/product?category=Tv's`)}>Tv's</button>
     </div>
     {
      load && <div class="spinner-border text-danger"></div>
     }
        <Cardlist  product1 = {prod}/>
     </>
    )
}
export default App;