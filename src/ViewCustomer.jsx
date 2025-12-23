import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeCustomer } from './Slice/CustomerSlice'

export const ViewCustomer = (props) => {
    // const {customer} = props

    const customer = useSelector(state => state.customers)

   const dispatch = useDispatch()

    const deleteCustomer = (index) => {
      dispatch(removeCustomer(index))
    }
  return (
    <div>
        
        <ul style={{listStyle:"none"}} className='view'>
            <h2>View Customer</h2>
            {customer.map((data,index) => <li>{data} <button onClick={() => deleteCustomer(index)}>Delete</button></li>)}
        </ul>
    </div>
  )
}
