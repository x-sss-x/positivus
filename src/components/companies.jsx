import React from "react";
import amazon from "../assets/amazon.svg";
import dribble from "../assets/dribble.svg";
import hubspot from "../assets/hubspot.svg";
import notion from "../assets/notion.svg";
import netflix from "../assets/netflix.svg";
import zoom from "../assets/zoom.svg";

export function Companies() {
  return (
    <section className="px-[100px] grayscale-100 [&>img]:h-12 flex justify-between">
      <img src={amazon} />
      <img src={dribble} />
      <img src={hubspot} />
      <img src={notion} />
      <img src={netflix} />
      <img src={zoom} />
    </section>
  );
}
