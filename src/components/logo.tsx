import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 50"
      width="130"
      height="40"
      aria-label="VidTrackr Lite"
      {...props}
    >
      <g fill="currentColor">
        <path d="M21.5,8.8c-0.8,0-1.5,0.7-1.5,1.5v29.4c0,0.8,0.7,1.5,1.5,1.5h1.7c0.8,0,1.5-0.7,1.5-1.5V10.3c0-0.8-0.7-1.5-1.5-1.5H21.5z" />
        <path d="M10.8,17.6L10.8,17.6c-1-1-1-2.6,0-3.5l6-6c1-1,2.6-1,3.5,0l0,0c1,1,1,2.6,0,3.5l-6,6C13.4,18.6,11.7,18.6,10.8,17.6z" />
        <path d="M4.8,24.1L4.8,24.1c-1-1-1-2.6,0-3.5l6-6c1-1,2.6-1,3.5,0l0,0c1,1,1,2.6,0,3.5l-6,6C7.4,25.1,5.7,25.1,4.8,24.1z" />
        <path d="M10.8,32.4L10.8,32.4c1-1,2.6-1,3.5,0l6,6c1,1,1,2.6,0,3.5l0,0c-1,1-2.6,1-3.5,0l-6-6C9.8,35,9.8,33.4,10.8,32.4z" />
        <path d="M4.8,38.9L4.8,38.9c1-1,2.6-1,3.5,0l6,6c1,1,1,2.6,0,3.5l0,0c-1,1-2.6,1-3.5,0l-6-6C3.8,41.5,3.8,39.9,4.8,38.9z" />
      </g>
      <text
        x="38"
        y="35"
        fontFamily="Lato, sans-serif"
        fontSize="30"
        fontWeight="bold"
        fill="currentColor"
      >
        VidTrackr
      </text>
      <text
        x="158"
        y="25"
        fontFamily="Lato, sans-serif"
        fontSize="16"
        fill="currentColor"
        opacity="0.8"
      >
        Lite
      </text>
    </svg>
  );
}
