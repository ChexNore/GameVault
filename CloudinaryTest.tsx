import OptimizedImage from "../components/OptimizedImage";

const CloudinaryTest = () => {
  return (
    <div className="min-h-screen bg-[#0b0b0d] p-8 text-white">
      <h1 className="mb-4 text-3xl font-bold">
        Cloudinary Test
      </h1>

      <p className="mb-6 text-gray-400">
        Testing optimized image delivery.
      </p>

      <div className="max-w-xl overflow-hidden rounded-xl">
        <OptimizedImage
          publicId="samples/ecommerce/leather-bag-gray"
          alt="Cloudinary test image"
          className="w-full"
        />
      </div>
    </div>
  );
};

export default CloudinaryTest;