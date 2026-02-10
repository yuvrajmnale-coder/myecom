import { Link } from "react-router-dom";

function Card(props) {
  return (
    <>
      <div className="card" style={{ width:400 }}>
        <img src={props.img} className="card-img-top" alt="Card image" />
        <div className="card-body">
          <h4 className="card-title">{props.id}</h4>
          <p className="card-text">{props.name} </p>
          <p className="card-text">{props.category} </p>
          <p className="card-text">{props.price} </p>
          {/* <a href="#" className="btn btn-primary"> */}
          <Link className="btn btn-primary" to={`/product/${props.id}`}>ReadMore</Link>
        </div>
      </div>
    </>
  );
}
export default Card;
