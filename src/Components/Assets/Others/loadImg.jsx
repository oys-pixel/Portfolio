import { useEffect, useState } from "react";
import Loading from "../../Includes/Loading";

export function MyNewImage({ src, alt, className }) {
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const newImage = new Image();
    newImage.src = src;
    newImage.alt = alt;
    newImage.onload = () => {
      setImageLoaded(true);
    };
  }, [src]);
  return (
    <>
      {!imageLoaded ? (
        <Loading />
      ) : (
        imageLoaded && (
          <img
            src={src}
            alt={alt}
            className={`img-fluid position-relative  ${className} `}
          />
        )
      )}
    </>
  );
}
