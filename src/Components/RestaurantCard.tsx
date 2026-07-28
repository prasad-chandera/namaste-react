import type { ComponentType } from "react";
import { CDN_URL } from "../utils/constants";
import { Restaurant } from "../models/models";

export interface RestaurantCardProps {
    resData: Restaurant;
}

const RestaurantCard = (props: RestaurantCardProps) => {
    const { resData } = props;
    const { name, cuisines, avgRating, costForTwo, cloudinaryImageId } = resData;

    return (
        <div className='res-card w-[350] p-4 bg-gray-100 rounded-lg hover:bg-gray-200 hover:scale-98 hover:transition duration-300 ease-in-out'>
            <img
                alt="res-logo"
                className='res-logo rounded-lg mb-2 h-[200] w-100 object-cover'
                src={cloudinaryImageId ? `${CDN_URL}/${cloudinaryImageId}` : CDN_URL}
            />
            <h3 className="font-bold pb-1 text-lg">{name}</h3>
            <h4 className="text-black-100 pb-2">{cuisines?.join(', ')}</h4>
            <h4 className="pb-2">{avgRating} stars</h4>
            <h4>{costForTwo}</h4>
        </div>
    );
};

export const withPromotedLabel = (RestaurantCard: ComponentType<RestaurantCardProps>) => {
    const WithPromotedLabel = (props: RestaurantCardProps) => {
        return (
            <div className="relative" >
                <div className="bg-green-600 text-white px-5 py-1 rounded text-sm inline-block mb-2 absolute top-0 left-0 z-1">Promoted</div>
                <RestaurantCard {...props} />
            </div>
        );
    };

    return WithPromotedLabel;
};

export default RestaurantCard