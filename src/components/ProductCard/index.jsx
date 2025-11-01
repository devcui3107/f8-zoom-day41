import { ShoppingCart, Star } from 'lucide-react'

function ProductCard({ product }) {
  if (!product) return null

  const {
    title,
    description,
    price,
    discountPercentage,
    rating,
    brand,
    thumbnail,
    category,
  } = product

  const finalPrice = (price - (price * discountPercentage) / 100).toFixed(2)

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300">
      {/* Thumbnail */}
      <div className="relative">
        <img src={thumbnail} alt={title} className="w-full h-48 object-cover" />
        {discountPercentage > 0 && (
          <span className="absolute top-3 left-3 bg-primary text-white text-xs font-semibold px-2 py-1 rounded-md shadow">
            -{discountPercentage}%
          </span>
        )}
      </div>

      <div className="p-4 space-y-3">
        {/* Title */}
        <h3 className="text-lg font-bold text-gray-800 line-clamp-1">
          {title}
        </h3>

        {/* Brand & Category */}
        <div className="text-sm text-gray-500">
          <span className="capitalize">{category}</span> •{' '}
          <span className="font-medium">{brand}</span>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 line-clamp-2">{description}</p>

        {/* Price */}
        <div className="flex items-center justify-between mt-2">
          <div>
            <p className="text-xl font-semibold text-primary">${finalPrice}</p>
            {discountPercentage > 0 && (
              <p className="text-xs text-gray-400 line-through">${price}</p>
            )}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1">
            <Star
              size={16}
              className={`${
                rating >= 4
                  ? 'text-yellow-400 fill-yellow-400'
                  : 'text-gray-300'
              }`}
            />
            <span className="text-sm font-medium text-gray-700">
              {rating.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Button */}
        <button className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white py-2 rounded-lg text-sm font-semibold mt-3 transition-all duration-200">
          <ShoppingCart size={16} />
          Thêm vào giỏ
        </button>
      </div>
    </div>
  )
}

export default ProductCard
