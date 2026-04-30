import React, { use, useState } from "react";
//import CustomerView from "./CustomerView";
import { addCustomer as addCustomerAction } from "./slices/customerSlice";
import { useDispatch } from "react-redux";


export default function CustomerAdd(){

    const [input, setInput] = useState("");
    // const [customers,setCustomers] = useState([]);
    const dispatch = useDispatch();
    function addCustomer() {
        if (input) {
            // setCustomers((previousState)=> [...previousState, input] );
            //console.log(customers);
            dispatch(addCustomerAction(input))
            setInput("");
        }
    }

    return <div>
        <h3>Add new customer</h3>
        <input type="text" value = {input} onChange={(e)=> setInput(e.target.value)}/>
        <button onClick={addCustomer}> Add</button>
    </div>
}