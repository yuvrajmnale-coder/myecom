import { useParams } from "react-router-dom";
import useApi from "./useApi";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Productd() {
    const navigate=useNavigate();
  const params = useParams();
  console.log(params.pid);
  const { product: prod } = useApi(
    `https://localhost:3000/product/${params.pid}`,
  );
  console.log(prod);
  return (
    <>
      {prod && (
        <div className="card" style={{ width: 400 }}>
          <img src={prod.img1} className="card-img-top" alt="Card image" />
          <div className="card-body">
            <h4 className="card-title">{prod.id}</h4>
            <p className="card-text">{prod.name} </p>
            <p className="card-text">{prod.category} </p>
            <p className="card-text">{prod.price} </p>
            {/* <a href="#" className="btn btn-primary"> */}
            <Link className="btn btn-primary" >AddToCard</Link>
            <Link className="btn btn-primary">
            onclick={()=>{
                setTimeout(()=>{
                    navigate('/product')
                },3000)
            }} GoBack</Link>
          </div>
        </div>
      )}
    </>
  );
}
export default Productd;
