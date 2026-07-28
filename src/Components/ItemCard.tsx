type ItemCardProps = {
    data?: {
        name?: string;
        price?: number;
        description?: string;
    };
};

const ItemCard = ({ data }: ItemCardProps) => {
    return (
        <div className="text-left" >
            <div>{data?.name} - {Math.floor((data?.price ?? 0) / 100)}</div>
            <div>{data?.description}</div>
        </div>
    )
}

export default ItemCard