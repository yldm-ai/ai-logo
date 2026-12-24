"use client";

import { memo } from "react";

import type { IconType } from "@/types";

import { TITLE } from "../style";

const Icon: IconType = memo(({ size = "1em", style, ...rest }) => {
  return (
    <svg
      height={size}
      style={{ flex: "none", lineHeight: 1, ...style }}
      viewBox="0 0 24 24"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <title>{TITLE}</title>
      <path
        d="M18.8 0H5.2A5.2 5.2 0 000 5.2v13.6A5.2 5.2 0 005.2 24h13.6a5.2 5.2 0 005.2-5.2V5.2A5.2 5.2 0 0018.8 0z"
        fill="#0FB07F"
      />
      <path
        d="M9.844 15H14.156L14.578 17.625H15.656A1.078 1.078 0 0115.656 19.781H8.344A1.078 1.078 0 018.344 17.625H9.422z"
        fill="#A9F0D6"
      />
      <path
        d="M7.031 4.359H16.969A3.188 3.188 0 0120.156 7.547V12.516A3.188 3.188 0 0116.969 15.703H7.031A3.188 3.188 0 013.844 12.516V7.547A3.188 3.188 0 017.031 4.359z"
        fill="#fff"
      />
      <path
        d="M9.516 8.109A0.984 0.984 0 0110.5 9.094V10.969A0.984 0.984 0 019.516 11.953A0.984 0.984 0 018.531 10.969V9.094A0.984 0.984 0 019.516 8.109zM14.484 8.109A0.984 0.984 0 0115.469 9.094V10.969A0.984 0.984 0 0114.484 11.953A0.984 0.984 0 0113.5 10.969V9.094A0.984 0.984 0 0114.484 8.109z"
        fill="#053A2E"
      />
    </svg>
  );
});

export default Icon;
