import { useSearchParams } from "react-router-dom";
// import { ThemeContext} from "../context/themecontext";
function Home() {

    // const{data:data1} = useContext(ThemeContext);
    
    //   console.log(data1)

   const[data, setData] = useSearchParams();
   console.log(data.get('name'));
    console.log(data.get('email'));
    return (
        <>
        <p>This is Home Component</p>
        <button onClick={()=>{
            setData({name:data.get('name'),email:"yuvi@gmail.com"})
        }}
        >ChangeData</button>
        <p>{data.get('name')} {data.get('email')}</p>
        </>

    )
}
export default Home;