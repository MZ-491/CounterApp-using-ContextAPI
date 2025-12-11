import { createContext, useState } from "react";

export const CounterContext = createContext();

export const CounterProvider = (props) =>{

    const [count, setcount] = useState(0);
    return <CounterContext.Provider value={{count,setcount}}>
        {props.children}
    </CounterContext.Provider>
}