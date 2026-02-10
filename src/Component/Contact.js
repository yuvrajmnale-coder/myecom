import  { useState } from 'react';
function Contact() {

    const [username,setUsername]=useState("yuvraj");
    const onChangeHandler=(event)=>{
        event.preventDefault();
    }
    const onSubmitHandler=(event)=>{
        console.log(event.target.value);
        setUsername(event.target.value);
    }
    return (
        <>
        <form onSubmit={onSubmitHandler}>
            <br/><br/>
            <input type="text"
            name="username" 
            value={username}
            onChange={onChangeHandler}
            /><br/><br/>
          <button>Submit</button>
        </form>
        </>
    )
}
export default Contact;