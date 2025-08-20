import { Itim, Sriracha } from "next/font/google";
import localFont2 from "next/font/local";

const kartLaiSilp = localFont2({
  src: "./../fonts/Kart-Lai silp DEMO.ttf",
});

const itim = Itim({
  subsets: ["latin"],
  weight: ["400"],
});

const sriracha = Sriracha({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Page() {
  return (
    <div>
      <h1>
        About Page
      </h1>
      <h3 className={itim.className}>
        เกี่ยวกับเรา
      </h3>
      <h3 className={sriracha.className}>
        ยินดีต้อนรับสู่ร้านกาแฟ
      </h3>
      <hr />
      <p className={kartLaiSilp.className}>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Perferendis similique facere laboriosam ut voluptate. Temporibus iste provident aspernatur cum perferendis.
      </p>
    </div>
  )
}
