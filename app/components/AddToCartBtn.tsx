'use client';

import { useCart } from './CartSystem';

export default function AddToCartBtn({ product }: { product: any }) {
  const { addToCart } = useCart();

  return (
    <button 
      onClick={() => addToCart({
        id: product.slug?.current || product.title,
        title: product.title,
        price: product.price,
        imageUrl: product.imageUrl,
        quantity: 1
      })}
      className="flex-1 bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-black transition-all shadow-xl shadow-slate-200 active:scale-95 uppercase tracking-tight"
    >
      Add To Bag
    </button>
  );
}
