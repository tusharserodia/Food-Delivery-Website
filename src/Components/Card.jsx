import React from "react";
import image1 from "../assets/image1.avif";
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch } from "react-redux";
import { AddItem } from "../Redux/cartSlice";
import { toast} from 'react-toastify';

const Card = ({name, image, id, price, type}) => {
  let dispatch = useDispatch();
  return (
    <div className="w-[300px] h-[400px] bg-white p-3 flex flex-col gap-[12px] shadow-lg hover:border-2 border-green-300
     cursor-pointer">
      <div className="w-[100%] h-[60%] overflow-hidden rounded-lg">
        <img src={image} alt="" className="object-cover "/>
      </div>

      <div className="text-2xl font-semibold ">{name}</div>
      <div className="w-full flex justify-between items-center">
        <div className="text-green-600 text-lg font-bold">Rs: {price} /-</div>
        <div className="flex justify-center items-center gap-[8px] text-green-500 text-lg font-semibold">
          {type == "veg" ? <LuLeafyGreen /> : <GiChickenOven /> }
          <span>{type}</span>
         </div>
      </div>
      <button className="w-full p-3 bg-green-500 rounded-lg text-white hover:bg-green-400 transition-all"
       onClick={()=>{dispatch(AddItem({id: id, name: name, price: price, image: image, qty: 1}));
       toast.success("item Added");
       }}>Add To Dish</button>
    </div>
  );
};

export default Card;
