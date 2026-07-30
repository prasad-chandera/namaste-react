import ItemCard from "./ItemCard";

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
    console.log(data)
    return (
        <div className="w-1/2 my-2 py-2  text-center mx-auto  " >
            <div className="  px-2 cursor-pointer bg-gray-200 py-2 flex justify-between border-gray-200 rounded-t-lg" > 
                <span>{data?.title}</span>
                <span>{'>'}</span>
            </div>
            <div className="px-4 py-5 bg-gray-50" >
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