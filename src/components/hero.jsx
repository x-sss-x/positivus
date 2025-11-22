import { Button } from "./button";
import Meghaphone from "../assets/meghaphone.svg";

export function Hero() {
  return (
    <section className="px-[100px] flex justify-between">
      <div className="space-y-[35px] max-w-lg">
        <h1 className="text-6xl leading-20 font-medium">
          Navigating the digital landscape for success
        </h1>
        <p className="text-xl leading-7">
          Our digital marketing agency helps businesses grow and succeed online
          through a range of services including SEO, PPC, social media
          marketing, and content creation.
        </p>
        <Button>Book a consultation</Button>
      </div>
      <img src={Meghaphone} className="w-[600px]   aspect-square h-[515px]" />
    </section>
  );
}
