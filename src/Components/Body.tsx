import React, { useState , useEffect} from "react";
import RestaurantCard,{withPromotedLabel} from './RestaurantCard'
import { Restaurant } from "../models/models";
import Shimmer from "../Components/Shimmer";
import {Link} from 'react-router'
import { useOnlineStatus } from "../utils/useOnlineStatus";
const Body = () =>{
    const [listOfRestaurants, setListOfRestaurants] = useState<Restaurant[]>([]) 
    const [searchText, setSearchText] = useState('') 
    const [filteredRestaurants, setFilteredRestaurants] = useState<Restaurant[]>([]) 
    const {onlineStatus} = useOnlineStatus()
    const RestaurantCardPromoted = withPromotedLabel(RestaurantCard)
    
    useEffect(()=>{
        fetchData()
    },[])

    const fetchData = async () =>{
        const data = await fetch('https://corsproxy.io/?https://namastedev.com/api/v1/listRestaurants');
        const json = await data.json();
        console.log(json?.data?.data)
        const restaurants = json?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants ?? [];
        const resultData: Restaurant[] = restaurants.map((resInfo: { info: Restaurant }) => resInfo.info);
        setListOfRestaurants(resultData)
        console.log(resultData)
        setFilteredRestaurants(resultData)
    }
    if(!onlineStatus){
        return (
            <div>Please check your connection!!!</div>
        )
    }
    
    return !listOfRestaurants?.length
        ? <Shimmer/>
        : (
            <div className='body flex flex-col items-center' >
                <div className='filter flex items-center m-4 p-4' >
                    <div className="search " >
                        <input 
                            type="text" 
                            className="search-box border h-[35]" 
                            value={searchText} onChange={(e)=>{setSearchText(e.target.value)}}
                        />
                        <button 
                            className="search-btn px-5 py-2 mr-15 rounded-lg cursor-pointer bg-green-100 ml-4" 
                            onClick={()=>{
                                const filteredList = listOfRestaurants?.filter(res => res.name?.toLowerCase()?.includes(searchText?.trim()?.toLowerCase()))
                                setFilteredRestaurants(filteredList)
                            }}
                        >
                            Search
                        </button>
                    </div>
                    <div>
                        <button 
                            className='filter-btn px-5 py-2 bg-gray-100 rounded-lg cursor-pointer' 
                            onClick={()=>{
                                const filteredList  = listOfRestaurants?.filter((res: Restaurant) => Number(res.avgRating) > 4) 
                                setFilteredRestaurants(filteredList)
                            }}
                        >
                            Top Rated Restaurants
                        </button>

                    </div>
                </div>
                <div className='res-container grid grid-cols-3 gap-10' >
                    {
                        filteredRestaurants?.filter(item => item?.id !== "456789")?.map((restaurant,index) => (
                            <Link key={restaurant?.id} to={`/restaurant/${restaurant?.id}`} >
                                {
                                    [2,4]?.includes(index)
                                    ? <RestaurantCardPromoted resData={restaurant}/>
                                    : <RestaurantCard  resData={restaurant}/>
                                }
                                
                            </Link>
                        ))
                    }
                    
                </div>
            </div>
        )
}
export default Body