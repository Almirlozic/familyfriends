import { discoverValidationDepths } from "next/dist/server/app-render/instant-validation/instant-validation";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Image src="https://placecats.com/neo/200/300" alt="A cat" width={200} height={300} />
    </div>
  );
}
