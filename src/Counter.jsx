import {useState} from "react";

function init(){
    return Math.random();
}

function Counter(){
    let [count,setcount] = useState(init); //initialization line
    console.log("component is rendered");
    console.log(`count = ${count}`);

    let incCount=()=>{
        setcount((currCount) => {
            return currCount+1;
        });
        console.log(`inside incCount, count = ${count}`);
        
    }

    return(
        <div>
           <h3>Count = {count}</h3>
           <button onClick={incCount}>Increase Count</button>
        </div>
    );
}

export default Counter;