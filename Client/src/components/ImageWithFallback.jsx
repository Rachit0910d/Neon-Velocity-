import { useState } from "react";

const ImageWithFallback = ({
  src,
  fallbackSrc = "/images/default.png",
  alt,
  ...props
}) => {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <img
      src={imgSrc}
      alt={alt}
      onError={() => setImgSrc(fallbackSrc)}
      {...props}
    />
  );
};

export default ImageWithFallback;