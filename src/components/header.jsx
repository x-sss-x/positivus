import Positivus from "../assets/positivus.svg";
import { Button } from "./button";

export function Header() {
  return (
    <header className="flex justify-between px-[100px]">
      <img src={Positivus} className="h-14 w-[220px] aspect-video" />

      <div className="[&>a]:text-xl [&>a]:hover:underline [&>a]:hover:cursor-pointer flex items-center gap-10">
        <a>About us</a>
        <a>Services</a>
        <a>Use Cases</a>
        <a>Pricing</a>
        <a>Blog</a>

        <Button variant="outline">Request a quote</Button>
      </div>
    </header>
  );
}
