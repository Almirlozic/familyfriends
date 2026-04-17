import Image from "next/image";
import Cards from "../components/Card";
import Search from "../components/Search";
import Dog from "@/components/Dog";
import { Suspense } from "react";

export default function Home({ searchParams }) {
  return (
    <>
      <main>
        <Search />
        <Suspense fallback={<p>Loading dogs...</p>}>
          <Cards searchParams={searchParams} />
        </Suspense>
      </main>
    </>
  );
}
