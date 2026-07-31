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
    },
    isOpen: boolean,
    onToggleIsOpen: ()=> void

};

const RestaurantCategory = ({ data, isOpen , onToggleIsOpen}: RestaurantCategoryProps) => {
    
    return (
        <div className="w-1/2 my-2 pt-2 text-center mx-auto transition-all" >
            <div 
                className={`px-2 cursor-pointer bg-gray-200 py-2 flex justify-between items-center border-gray-200 ${isOpen ? 'rounded-t-lg' : 'rounded-lg'}`} 
                onClick={onToggleIsOpen}
            > 
                <span className="font-semibold">{data?.title}</span>
                <ChevronRight size={20} className={`transition-transform duration-300 ${isOpen ? 'rotate-90' : 'rotate-0'}`} />
            </div>

            <div className={`overflow-hidden flex flex-col gap-10  px-4 bg-gray-50 rounded-b-lg transition-all duration-300 ease-in-out ${isOpen ? 'opacity-100 py-5' : 'max-h-0 opacity-0 py-0'}`}>
                {
                    data?.itemCards?.map((item:any) =>{
                        return (
                            <ItemCard key={item?.card?.info?.id} data={item?.card?.info} />
                        )
                    })
                }
            </div>
        </div>
    )
}

export default RestaurantCategory