import {useState, useEffect} from 'react'
import Shimmer from "../Components/Shimmer";
import { useParams } from "react-router";
import { useRestaurantMenu } from "../utils/useRestaurantMenu";
import RestaurantCategory from './RestaurantCategory';

const RestaurantMenu = () => {
     
    const {resId} = useParams()
    const {resInfo} = useRestaurantMenu(resId)
    
    
    if(resInfo === null) return <Shimmer/>
    
    const {name, cuisines, costForTwo} = resInfo?.cards?.[2]?.card?.card?.info
    
    const menuGroupCards = resInfo?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards
    const categories = resInfo?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter((item: any) => item?.card?.card?.["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory")


    return ( 
        <div className="text-center">
            <h1 className='font-bold my-6 text-2xl'>{name}</h1>
            <p  className='font-medium text-lg ' > {cuisines.join(', ')} - {costForTwo}</p>
            {
                categories?.map((category:any)=><RestaurantCategory data={category?.card?.card} key={category?.card?.card?.title}/>)
            }
            {/* {
                menuGroupCards?.map((cardItem:any,index:any) => (
                    <div className='menu-groups' key={index} >
                        <h3>{cardItem?.card?.card?.title}</h3>
                        <ul>
                            {
                                cardItem?.card?.card?.itemCards?.map((item:any) =>{
                                    return (
                                        <li key={item?.card?.info?.id} >{item?.card?.info?.name} - {Math.floor(item?.card?.info?.price)/100}</li>       
                                    )
                                })
                            }   

                        </ul>
                    </div>
                ))
            } */}
            
        </div>
    )
}

export default RestaurantMenu