const ImageCard = ({ src, alt }) => (
  <div className="min-w-[300px] sm:min-w-[380px] lg:min-w-[440px] h-64 sm:h-72 lg:h-80 rounded-3xl overflow-hidden border border-white/10 bg-white/5">
    <img 
      src={src}
      alt={alt}
      className="w-full h-full object-cover"
      loading='lazy' decoding='async'
    />
  </div>
);

export default ImageCard;