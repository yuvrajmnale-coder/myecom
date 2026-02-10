import { useRouteError }  from "react-router-dom";

function Errorpage() {
    const error = useRouteError();
    console.log(error);
    return (
        <>
            <h1>{error.data}</h1>
            <h2>{error.status}</h2>
            <h2>{error.statusText}</h2>
            <img src="https://thumbs.dreamstime.com/b/error-d-people-upset-metaphor-43976249.jpg"/>
        </>
    )
}
export default Errorpage;