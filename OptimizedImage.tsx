import { AdvancedImage } from "@cloudinary/react";
import { cloudinary } from "../config/cloudinary";

interface OptimizedImageProps {
  publicId?: string;
  imageUrl?: string;
  alt: string;
  className?: string;
}

const OptimizedImage = ({
  publicId,
  imageUrl,
  alt,
  className = "",
}: OptimizedImageProps) => {
  if (imageUrl) {
    const optimizedUrl =
      `https://res.cloudinary.com/fkrw3brg/image/fetch/f_auto,q_auto/${encodeURIComponent(imageUrl)}`;

    return (
      <img
        src={optimizedUrl}
        alt={alt}
        loading="lazy"
        className={className}
      />
    );
  }

  if (publicId) {
    const image = cloudinary
      .image(publicId)
      .format("auto")
      .quality("auto");

    return (
      <AdvancedImage
        cldImg={image}
        alt={alt}
        className={className}
      />
    );
  }

  return null;
};

export default OptimizedImage;