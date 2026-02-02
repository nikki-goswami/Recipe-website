
import Cartbtn from "./Cartbtn";
import Link from "next/link";

export default function RecipeCard({thumbnail,price,title,id}) {
  return (
    <div className="w-72 bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">

      {/* Thumbnail */}
      {/* first frist step h */}
         {/* <Link href="/recipesDeatils"> */}
         {/* second step h dynamic routing krne ke liye recipeDeatils ke sath id  bhejenge */}

          <Link href={`/recipesDeatils/${id}`}> 

      <img
        src={thumbnail}
        alt="Recipe"
        className="w-full h-44 object-cover"
      />
</Link>
      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">
          {title}
        </h3>

        <p className="mt-1 text-orange-500 font-bold text-lg">
          ₹{price}
        </p>

        {/* Button */}
        {/* buuton card cart btn mein gya kiyun uspr eventlister lagega  */}
         {/* <button className="mt-4 w-full bg-orange-500 text-white py-2 rounded-lg font-medium hover:bg-orange-600 transition">
          Add to Cart
        </button>  */}
        <Cartbtn id={id} price={price} title={title} thumbnail={thumbnail}/>
      </div>

    </div>
  );
}
