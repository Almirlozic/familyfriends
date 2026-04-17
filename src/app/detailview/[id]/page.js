import Image from "next/image";
import { IoChevronBackSharp } from "react-icons/io5";

import FavoriteElement from "../../../components/FavoriteElement";
import Link from "next/link";

const Detailview = async ({ params }) => {
  const { id } = await params;

  const response = await fetch(`https://api.thedogapi.com/v1/breeds/${id}`, {
    headers: {
      "x-api-key": process.env.DOG_API_KEY,
    },
  });

  const data = await response.json();
  const traits = data.temperament?.split(", ");
  const colorClasses = [
    "bg-red-200 text-red-800",
    "bg-blue-200 text-blue-800",
    "bg-green-200 text-green-800",
    "bg-yellow-200 text-yellow-800",
    "bg-pink-200 text-pink-800",
    "bg-purple-200 text-purple-800",
  ];

  return (
    <>
      <div className="relative w-full max-w-md mx-auto">
        <Image
          src={data.image.url}
          alt={data.name}
          width={400}
          height={400}
          className="w-full rounded-lg object-cover"
        />

        <div className="absolute top-4 left-0 w-full flex justify-between px-4 z-20">
          <div className="flex items-center justify-center rounded-full bg-white/80 p-2">
            <Link href="/">
              <IoChevronBackSharp className="text-black" />
            </Link>
          </div>

          <div className="flex items-center justify-center">
            <FavoriteElement id={data.id} breed={data.name} />
          </div>
        </div>
      </div>
      <h2 className="text-2xl font-bold mb-4 mt-4">{data.name}</h2>
      <div className="flex flex-wrap gap-2 mt-4">
        {traits?.map((trait, index) => (
          <button
            key={trait}
            className={`px-3 py-1 rounded-full text-sm ${
              colorClasses[index % colorClasses.length]
            }`}
          >
            {trait}
          </button>
        ))}
      </div>
      <div className="mt-10 leading-loose mb-20">
        <h3 className="text-gray-400">Breed description</h3>
        <p>{data.description}</p>
        <h3 className="text-gray-400 mt-4">Breed history</h3>
        <p>{data.history}</p>
      </div>
    </>
  );
};

export default Detailview;
