import { createContext, useState } from "react";

export const ThemeContext =  createContext();


const ThemeProvider = (props) => {

    const[theme, setTheme] = useState('light');

    return  (
        <>
       <ThemeContext.Provider value={{theme:"light"}}>
      {props.childern}     
    </ThemeContext.Provider>
 
        </>
    )

    
}

export default ThemeProvider;