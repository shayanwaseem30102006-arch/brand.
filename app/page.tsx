import { client } from '../sanity/lib/client';
import StoreFront from './StoreFront';

export const revalidate = 0; 

export default async function Home() {
  const products = await client.fetch(`*[_type == "product"] | order(_createdAt desc) {
    title,
    price,
    category,
    "imageUrl": images[0].asset->url,
    slug,
    _createdAt
  }`);

  return (
    <main>
      <StoreFront products={products} />
    </main>
  );
}
