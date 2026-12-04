'use client';
import Link from 'next/link';
import { Heart, Plus, ArrowUpRight } from 'lucide-react';
import { Product, formatPrice } from '@/lib/products';
import { useShop } from './ShopProvider';

export default function ProductCard({product, index = 0}: {product: Product; index?: number}) {
  const {wishlist, toggleWish, setQuick, add} = useShop();
  const saved = wishlist.includes(product.id);
  return <article className="product-card">
    <div className="product-image-wrap">
      <Link href={`/products/${product.slug}/`} className="product-image-link" aria-label={`View ${product.name}`}>
        <img src={product.image} alt={product.name} className="product-main" loading={index < 2 ? 'eager' : 'lazy'} width={600} height={600}/>
        <img src={product.alternate} alt={`${product.name}, detail view`} className="product-alt" loading="lazy" width={600} height={600}/>
      </Link>
      {product.tag && <span className="product-tag">{product.tag}</span>}
      <button className={`wish-button ${saved ? 'is-saved' : ''}`} aria-label={`${saved ? 'Remove' : 'Save'} ${product.name} ${saved ? 'from' : 'to'} wishlist`} aria-pressed={saved} onClick={() => toggleWish(product.id)}><Heart size={18} strokeWidth={1.3} fill={saved ? 'currentColor' : 'none'}/></button>
      <div className="product-actions"><button onClick={() => setQuick(product)}>Quick view <ArrowUpRight size={13}/></button><button aria-label={`Add ${product.name} to bag`} onClick={() => product.category === 'Rings' ? setQuick(product) : add(product)}><Plus size={17}/></button></div>
    </div>
    <div className="product-caption"><Link href={`/products/${product.slug}/`}><h3>{product.name}</h3></Link><span>{formatPrice(product.price)}</span></div>
    <p className="product-subtitle">{product.metal} · {product.carat.toFixed(2)} ct lab-grown diamond</p>
    <div className="metal-dots" aria-label="Available in yellow, white and rose gold"><span className="metal-yellow"/><span className="metal-white"/><span className="metal-rose"/></div>
  </article>;
}
