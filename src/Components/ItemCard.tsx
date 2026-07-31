import { CDN_URL } from "../utils/constants";

type ItemCardProps = {
    data?: {
        name?: string;
        price?: number;
        description?: string;
        imageId?: string;
    };
};

const ItemCard = ({ data }: ItemCardProps) => {
    console.log(data)
    return (
        <div className="flex justify-between shadow-red-500" >
            <div className="text-left" >
                <div className="font-semibold text-md" >{data?.name}</div>
                <div className="font-semibold text-md mb-2" >₹ {Math.floor((data?.price ?? 0) / 100)}</div>
                <div className="font-regular text-gray-400">{data?.description}</div>
            </div>
            <div className="text-right h-auto w-40 relative" >
                <img
                    alt="res-logo"
                    className='rounded-lg mb-2  object-cover'
                    src={data?.imageId ? `${CDN_URL}/${data?.imageId}` : CDN_URL}
                />
                <button className=" py-1 px-6 rounded-md bg-white text-sm font-semibold cursor-pointer text-green-500 border border-gray-200 absolute bottom-[-5%] left-[30%] hover:bg-gray-200" >ADD</button>
            </div>
        </div>
    )
}

export default ItemCard