import {useState, useEffect} from 'react'
import Shimmer from "../Components/Shimmer";
import { useParams } from "react-router";
import { useRestaurantMenu } from "../utils/useRestaurantMenu";
import RestaurantCategory from './RestaurantCategory';

const RestaurantMenu = () => {
     
    const {resId} = useParams()
    const {resInfo} = useRestaurantMenu(resId)
    
    const [isOpenIndex,setIsOpenIndex] = useState<number | boolean>(0)
    
    if(resInfo === null) return <Shimmer/>
    
    const {name, cuisines, costForTwo} = resInfo?.cards?.[2]?.card?.card?.info
    
    const categories = resInfo?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter((item: any) => item?.card?.card?.["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory")


    return ( 
        <div className="text-center">
            <h1 className='font-bold my-6 text-2xl'>{name}</h1>
            <p  className='font-medium text-lg ' > {cuisines.join(', ')} - {costForTwo}</p>
            {
                categories?.map((category:any, index:number)=>
                    <RestaurantCategory data={category?.card?.card} key={category?.card?.card?.title} isOpen={isOpenIndex === index}  onToggleIsOpen={()=>{isOpenIndex === index ? setIsOpenIndex(false): setIsOpenIndex(index)}}  />
                )
            }
            
        </div>
    )
}

export default RestaurantMenu