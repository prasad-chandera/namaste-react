import React,{ useState } from 'react';
import ItemCard from "./ItemCard";
import { ChevronRight } from "lucide-react";
type RestaurantCategoryProps = {
    data?: {
        title?: string;
        itemCards?: Array<{
            card?: {
                info?: {
                    id?: string;
                };
            };
        }>;
    };
};

const RestaurantCategory = ({ data }: RestaurantCategoryProps) => {
    const [isOpen,setIsOpen] = useState(false)
    
    return (
        <div className="w-1/2 my-2 py-2  text-center mx-auto  transition-all" >
            <div 
                className="  px-2 cursor-pointer bg-gray-200 py-2 flex justify-between items-center border-gray-200 rounded-t-lg" 
                onClick={()=>{
                    setIsOpen(!isOpen)
                }}
            > 
                <span className="font-semibold">{data?.title}</span>
                <ChevronRight size={20} className={isOpen ? 'rotate-90' : 'rotate-0'}/>
            </div>
            {
                isOpen &&
                (
                    <div className="px-4 py-5 bg-gray-50 rounded-b-lg" >
                        {
                            data?.itemCards?.map((item:any) =>{
                                return (
                                    <ItemCard key={item?.card?.info?.id} data={item?.card?.info} />
                                )
                            })
                        }   

                    </div>

                )
            }
        </div>
    )
}

export default RestaurantCategory