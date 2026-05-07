import { client } from '../../../sanity/lib/client';
import { notFound } from 'next/navigation';
import AddToCartBtn from '../../components/AddToCartBtn';
import ProductGallery from '../../components/ProductGallery';

export const revalidate = 0; 

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const currentSlug = resolvedParams.slug;

  const query = `*[_type == "product" && slug.current == $slug][0]{
    title,
    price,
    category,
    description,
    "imageUrls": images[].asset->url
  }`;
  
  const product = await client.fetch(query, { slug: currentSlug });

  if (!product) {
    return notFound();
  }

  const singleImageUrl = product.imageUrls && product.imageUrls.length > 0 ? product.imageUrls[0] : '';

  return (
    <main className="min-h-screen bg-white text-slate-900 py-16 px-6 md:px-12">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 items-start">
        
        {/* GALLERY COMPONENT */}
        <div className="w-full lg:w-1/2">
          <ProductGallery images={product.imageUrls} title={product.title} />
        </div>

        <div className="w-full lg:w-1/2 flex flex-col justify-center lg:sticky lg:top-32">
          <div className="mb-10">
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-4 text-slate-900 uppercase">
              {product.title}
            </h1>
            <p className="text-2xl font-black text-slate-900">Rs. {product.price}</p>
          </div>
          
          <div className="space-y-6 mb-12">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">Description</p>
            <p className="text-lg text-slate-600 leading-relaxed whitespace-pre-wrap font-medium">
              {product.description || "Premium quality materials designed for an exceptional fit and feel. This selected piece represents our commitment to timeless style and comfort."}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-slate-100">
            <AddToCartBtn product={{
              ...product, 
              imageUrl: singleImageUrl, 
              slug: { current: currentSlug } 
            }} />
            
            <a href="/" className="px-10 py-4 rounded-2xl border border-slate-200 text-slate-600 font-bold hover:border-black hover:text-black transition-all flex items-center justify-center uppercase tracking-tight">
              Back to Collection
            </a>
          </div>
          
          <div className="mt-12 grid grid-cols-2 gap-8 pt-12 border-t border-slate-100">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Shipping</p>
              <p className="text-xs font-bold text-slate-600">Free global deployment on orders over Rs. 5000</p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Returns</p>
              <p className="text-xs font-bold text-slate-600">30-day effortless returns and exchanges</p>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
