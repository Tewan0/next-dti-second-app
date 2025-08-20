import React from "react";
import Image from "next/image";
import coffee2 from "./images/coffee2.jpg";
import coffee3 from "./images/coffee3.jpg";

export default function Home() {
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold text-center text-amber-700">
        SAU-Coffee Cafe
      </h1>
      <h3 className="text-2xl font-bold text-center text-amber-700">
        ยินดีต้อนรับสู่ร้านกาแฟสาย U
      </h3>
      <hr className="my-4 mx-10" />
      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Numquam qui
        hic molestiae obcaecati quasi sint fuga adipisci itaque sequi labore.
      </p>
      <hr className="my-4 mx-10" />
      <Image
        src="/coffee1.jpg"
        alt="Coffee Image 1"
        width={180}
        height={200}
        className="flex mx-auto"
      />
      <div className="flex my-5 gap-7 justify-center">
        <Image
          src={coffee2}
          alt="Coffee Image 2"
          width={200}
          height={200}
        />
        <Image
          src={coffee3}
          alt="Coffee Image 3"
          width={200}
          height={200}
        />
      </div>
      <Image
        src="https://cdn.pixabay.com/photo/2024/02/02/22/05/audio-8549150_1280.jpg"
        alt="Coffee Image"
        width={200}
        height={200}
        className="flex mx-auto"
      />
    </div>
  );
}
