import { Product } from "@/app/page"
import { Button } from "./Button"
import Image from "next/image"



export function ProductCard({name, description, price, inStock, category,imageUrl}:Product) {
    return(
        <div className="bg-gray-200 rounded-2xl p-4 text-black flex flex-col" >
            <div className=" relative h-24" >

            <Image src={imageUrl} alt={name} fill />
            </div>
            <span className="text-xl font-semibold" >{name}</span>
            <span>{description}</span>
            <span>${price}</span>
            <span>{ inStock ? <div className="size-2 bg-green-500" ></div> : <div className="size-2 bg-red-500" ></div>  }</span>
            <span>{category}</span>
            <Button>
                Buy Now
            </Button>
        </div>
    )
}