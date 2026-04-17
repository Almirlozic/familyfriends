"use cache";
import Link from "next/link";
import Dog from "./Dog";
import FavoriteElement from "./FavoriteElement";

const Cards = async ({ searchParams }) => {
  const { query } = await searchParams;
  const url = query
    ? `https://api.thedogapi.com/v1/breeds/search?q=${query}`
    : "https://api.thedogapi.com/v1/breeds";
  try {
    const response = await fetch(url, {
      headers: {
        "x-api-key": process.env.DOG_API_KEY,
      },
    });
    console.log(response);

    const breeds = await response.json();

    return (
      <div className="grid grid-cols-2 gap-4 mb-20">
        {breeds.map((breed) => (
          <Dog
            key={breed.id}
            id={breed.id}
            name={breed.name}
            breed={breed.origin}
            img={breed.image?.url}
          />
        ))}
      </div>
    );
  } catch (error) {
    return <p>Failed to load dogs. Please try again later.</p>;
  }
};

export default Cards;
