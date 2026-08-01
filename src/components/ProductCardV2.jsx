export default function ProductCardV2({ product, increaseQty, decreaseQty, deleteProduct }) {
  const productImage = product.image || "https://unsplash.com";

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between p-4 mb-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 gap-4">
      
      <div className="flex items-center gap-4 w-full sm:w-auto">
        <div className="relative w-20 h-20 bg-gray-50 rounded-xl overflow-hidden shrink-0 border border-gray-100">
          <img 
            src={productImage} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
          <span className="absolute top-1 left-1 bg-gray-900/80 text-white text-[10px] px-1.5 py-0.5 rounded font-mono">
            #{product.id}
          </span>
        </div>
        
        <div>
          <h3 className="font-semibold text-gray-800 text-base line-clamp-1">{product.name}</h3>
          <p className="text-sm font-medium text-emerald-600 mt-1">₹{product.price.toLocaleString('en-IN')}</p>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100">
        
        <div className="flex items-center bg-gray-50 p-1 rounded-xl border border-gray-200">
          <button 
            onClick={() => decreaseQty(product.id)}
            className="w-8 h-8 flex items-center justify-center bg-white text-gray-600 hover:text-red-500 hover:bg-gray-100 rounded-lg active:scale-95 transition-all font-semibold shadow-sm"
          >
            -
          </button>
          <span className="w-10 text-center font-semibold text-gray-700 text-sm">
            {product.qty}
          </span>
          <button 
            onClick={() => increaseQty(product.id)}
            className="w-8 h-8 flex items-center justify-center bg-white text-gray-600 hover:text-emerald-500 hover:bg-gray-100 rounded-lg active:scale-95 transition-all font-semibold shadow-sm"
          >
            +
          </button>
        </div>

        <div className="text-right min-w-22.5">
          <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Total</p>
          <p className="text-base font-bold text-gray-900">
            ₹{(product.qty * product.price).toLocaleString('en-IN')}
          </p>
        </div>

        <button 
          onClick={() => deleteProduct(product.id)}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl active:scale-95 transition-all"
          title="Remove item"
        >
          <svg xmlns="http://w3.org" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>

      </div>
    </div>
  );
}
