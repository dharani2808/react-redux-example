import React, { use } from "react";
import { useSelector } from "react-redux";
import { deleteCustomer , updateCustomer} from "./slices/customerSlice";
import { useDispatch } from "react-redux";

export default function CustomerView() {

    const customers = useSelector( (state) =>state.customers )
    const dispatch = useDispatch();

    function deleteHandler(index) {
        dispatch ( deleteCustomer(index) )

    }
    function updateHandler(index){
        const currentName = customers[index];
        const newName = prompt("Update name:",currentName);
        if(newName){
            dispatch(updateCustomer({index,newName}));
        }
    }

    return <div>
        <h3>Customer List:</h3>
        <ul style = { {listStyle: 'none'}}>
            { 
                customers.map((customer,index) =><li>{customer} <button onClick={ () => deleteHandler(index)}>Delete</button>
                <button onClick={ ()=> updateHandler(index)}>Update</button></li>)
            }
            
        </ul>
    </div>
}