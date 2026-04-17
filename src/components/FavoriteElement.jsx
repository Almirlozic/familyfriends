"use client";
import { FaRegStar } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { useFavorites } from "@/store/favorite";

const Favorite = ({ id, breed, className }) => {
  const { favorites, setFavorite, removeFavorite } = useFavorites();
  if (favorites.some((favorite) => favorite.id === id)) {
    return (
      <FaStar
        size={18}
        onClick={(e) => {
          removeFavorite(id);
        }}
        className={`bg-gray-300/30 text-white w-6 h-6 p-1 rounded-full cursor-pointer ${className}`}
      />
    );
  } else {
    return (
      <FaRegStar
        size={18}
        onClick={(e) => {
          setFavorite(id, breed);
        }}
        className={`bg-gray-300/30 text-white w-6 h-6 p-1 rounded-full cursor-pointer ${className}`}
      />
    );
  }
};

export default Favorite;
