"use client";

import { memo } from "react";

import type { IconType } from "@/types";

import { TITLE } from "../style";

const Icon: IconType = memo(({ size = "1em", style, ...rest }) => {
  return (
    <svg
      fill="currentColor"
      fillRule="evenodd"
      height={size}
      style={{ flex: "none", lineHeight: 1, ...style }}
      viewBox="0 0 24 24"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <title>{TITLE}</title>
      <path d="M4.69 0.655H19.31A4.69 4.69 0 0124 5.345V12.655A4.69 4.69 0 0119.31 17.345H15.339L15.793 20.172H17.379A1.586 1.586 0 0117.379 23.345H6.621A1.586 1.586 0 016.621 20.172H8.207L8.661 17.345H4.69A4.69 4.69 0 010 12.655V5.345A4.69 4.69 0 014.69 0.655zM8.345 6.172A1.448 1.448 0 019.793 7.621V10.379A1.448 1.448 0 018.345 11.828A1.448 1.448 0 016.897 10.379V7.621A1.448 1.448 0 018.345 6.172zM15.655 6.172A1.448 1.448 0 0117.103 7.621V10.379A1.448 1.448 0 0115.655 11.828A1.448 1.448 0 0114.207 10.379V7.621A1.448 1.448 0 0115.655 6.172z" />
    </svg>
  );
});

export default Icon;
