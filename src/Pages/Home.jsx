import React, { useContext, useState } from 'react'
import Nav from '../Components/Nav'
import { Categories } from '../Categories.jsx'
import Card from '../Components/Card.jsx'
import { food_items } from '../food.js'
import { dataContext } from '../Context/UserContext.jsx'
import { RxCross2 } from 'react-icons/rx'
import Card2 from '../Components/Card2.jsx'
import { useSelector } from 'react-redux'

const Home = () => {
  let {cate, setCate, input, showCart,setShowCart} = useContext(dataContext);
  

  function filter(category) {
    if(category === "All"){ 
      setCate(food_items);
    }
    else{
       let newList = food_items.filter((item)=>(
          item.food_category === category 
       ))
      //  console.log(newList);
       setCate(newList);
    }

  }

  let items = useSelector(state => state.cart);
  
  let subTotal = items.reduce((total, item) => total+item.qty*item.price ,0)
  let deliveryFee = 20;
  let taxes = subTotal*0.5/100;
  let total = Math.floor(subTotal+deliveryFee+taxes);
  console.log(subTotal);
  return (
    <div className='bg-slate-200 w-full min-h-screen'>
        <Nav />
        {!input ?  <div className='flex flex-wrap justify-center items-center gap-5 w-[100%]'>
            {Categories.map((item)=>{
               return (
                <div className='w-[140px] h-[150px] bg-white flex flex-col items-center gap-5 p-5 text-[20px]
                font-semibold text-gray-600 rounded-lg shadow-xl hover:bg-green-200 cursor-pointer 
                transtion-all duration-300' onClick={() => {filter(item.name)}}>
                    {item.icon}
                    {item.name}
                </div>   
                     
               )
            })}
        </div> 
        :  null
        }
        
       <div className='w-full flex flex-wrap gap-[20px] p-5 justify-center items-center pt-8 pb-8'>
        {cate.length>1?
           cate.map((item)=>(
            <Card id={item.id}
              name = {item.food_name} 
              image = {item.food_image}
              price = {item.price}
              type = {item.food_type}
            />
          )) : 
          <div className='text-center text-2xl text-green-500 font-semibold pt-5'>
             No Dish Found 
          </div>
        }
          
        </div>  

        <div className={`w-full md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white
         shadow-xl p-6 transition-all duration-500 flex flex-col items-center overflow-auto
         ${showCart ? "translate-x-0" : "translate-x-full"}`}>
          <header className='w-[100%] flex justify-between items-center'>
              <span className='text-green-400 text-[18px] font-semibold'>Order Items</span>
              <RxCross2 className='w-[20px] h-[30px] text-green-400 text-[18px] font-semibold
                cursor-pointer hover:text-gray-600 ' onClick={()=>setShowCart(false)}/> 
          </header>

          {/* <Card2 /> */}
          {items.length>0?
           <>
          <div className='w-full mt-9 flex flex-col gap-8'>
          {items.map((item) => (
            <Card2 name = {item.name}
              price = {item.price}
              image = {item.image}
              id= {item.id}
              qty = {item.qty}
              />
          ))}
          </div>
          
          <div className='w-full border-t-2 border-b-2 border-gray-400 mt-7 flex flex-col gap-2 p-8 '>
            <div className='w-full flex justify-between items-center'>
              <span className='text-lg text-gray font-semibold'>SubTotal</span>
              <span className='text-green-400 font-semibold text-lg'>Rs: {subTotal}/-</span>
            </div>
           
              <div className='w-full flex justify-between items-center'>
              <span className='text-lg text-gray font-semibold'>Delivery Fee</span>
              <span className='text-green-400 font-semibold text-lg'>Rs: {deliveryFee}/-</span>
            </div>
              <div className='w-full flex justify-between items-center'>
              <span className='text-lg text-gray font-semibold'>Taxes</span>
              <span className='text-green-400 font-semibold text-lg'>Rs: {taxes}/-</span>
            </div>
          
            
          </div>
             <div className='w-full flex justify-between items-center p-9'>
              <span className='text-2xl text-gray-600 font-semibold'>Total</span>
              <span className='text-green-400 font-semibold text-2xl'>Rs: {total}/-</span>
            </div>

            <button className="w-[80%] p-3 bg-green-500 rounded-lg text-white hover:bg-green-400
             transition-all">Place Order</button>
          </>: 
          <div className='text-center text-2xl text-green-500 font-semibold pt-5'>
            Empty Cart
          </div>
          }
          {/* <>
          <div className='w-full mt-9 flex flex-col gap-8'>
          {items.map((item) => (
            <Card2 name = {item.name}
              price = {item.price}
              image = {item.image}
              id= {item.id}
              qty = {item.qty}
              />
          ))}
          </div>
          
          <div className='w-full border-t-2 border-b-2 border-gray-400 mt-7 flex flex-col gap-2 p-8 '>
            <div className='w-full flex justify-between items-center'>
              <span className='text-lg text-gray font-semibold'>SubTotal</span>
              <span className='text-green-400 font-semibold text-lg'>Rs: {subTotal}/-</span>
            </div>
           
              <div className='w-full flex justify-between items-center'>
              <span className='text-lg text-gray font-semibold'>Delivery Fee</span>
              <span className='text-green-400 font-semibold text-lg'>Rs: {deliveryFee}/-</span>
            </div>
              <div className='w-full flex justify-between items-center'>
              <span className='text-lg text-gray font-semibold'>Taxes</span>
              <span className='text-green-400 font-semibold text-lg'>Rs: {taxes}/-</span>
            </div>
          
            
          </div>
             <div className='w-full flex justify-between items-center p-9'>
              <span className='text-2xl text-gray-600 font-semibold'>Total</span>
              <span className='text-green-400 font-semibold text-2xl'>Rs: {total}/-</span>
            </div>

            <button className="w-[80%] p-3 bg-green-500 rounded-lg text-white hover:bg-green-400
             transition-all">Place Order</button>
          </> */}
        </div>     
    </div>
  )
}

export default Home