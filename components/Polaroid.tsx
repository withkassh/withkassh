"use client";

import { useState } from "react";

// Drop your photo at /public/me.jpg and it will show up here automatically.
export default function Polaroid() {
  const [src, setSrc] = useState("/me.jpg");
  return (
    <figure className="polaroid">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="Portrait of Kassh" onError={() => setSrc("/portrait-placeholder.svg")} />
      <figcaption>with kassh</figcaption>
    </figure>
  );
}
