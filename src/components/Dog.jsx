"use client";
import Image from "next/image";
import Link from "next/link";
import FavoriteElement from "./FavoriteElement";

const Dog = ({ id, name, breed, img }) => {
  return (
    <div className="relative bg-white rounded-2xl overflow-hidden">
      <FavoriteElement id={id} breed={name} className="absolute top-2 right-2 z-20" />

      <Link href={`/detailview/${id}`}>
        <div className="relative w-full aspect-square">
          <Image
            src={img || "https://via.placeholder.com/300"}
            alt={name}
            fill
            className="object-cover"
          />
        </div>

        <div className="p-3">
          <h2 className="font-semibold">{name}</h2>
          <p className="text-sm text-gray-500">{breed}</p>
        </div>
      </Link>
    </div>
  );
};

export default Dog;
