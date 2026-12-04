'use client';
import {useState} from 'react';
import {Heart, ArrowRight, Diamond} from 'lucide-react';
import {Product, formatPrice, variantPrice} from '@/lib/products';
import {useShop} from './ShopProvider';
export default function ProductOptions({product,compact=false}:{product:Product;compact?:boolean}) {
  const [metal,setMetal] = useState(product.metal);
  const [size,setSize] = useState('12');
  const [guide,setGuide] = useState(false);
  const {add,wishlist,toggleWish,setPanel,setQuick} = useShop();
  const saved = wishlist.includes(product.id);
  return <div className={`product-options ${compact?'compact-options':''}`}>
    <p className="eyebrow">THE DIA JEWELS SIGNATURE EDIT</p><h1>{product.name}</h1><p className="detail-price">{formatPrice(variantPrice(product,metal))}<small>Sample price · illustrative taxes included</small></p><p className="detail-description">{product.description}</p>
    <fieldset className="metal-selector"><legend>Metal <span>{metal} · 18k sample specification</span></legend><div>{product.metals.map(m=><button type="button" key={m} aria-pressed={metal===m} aria-label={m} onClick={()=>setMetal(m)} className={metal===m?'selected':''}><span className={`metal-${m.split(' ')[0].toLowerCase()}`}/>{m}</button>)}</div></fieldset>
    {product.category==='Rings'&&<div className="size-selector"><label htmlFor={`size-${product.id}-${compact?'quick':'detail'}`}>Ring size</label><button className="size-guide" type="button" onClick={()=>setGuide(!guide)} aria-expanded={guide}>Size guide</button><select id={`size-${product.id}-${compact?'quick':'detail'}`} className="input" value={size} onChange={e=>setSize(e.target.value)}>{['8','9','10','11','12','13','14','15','16','17','18','19','20'].map(n=><option key={n} value={n}>Indian size {n}</option>)}</select>{guide&&<p className="size-guide-content">Demo sizing guide: size 12 corresponds to approximately 16.5 mm internal diameter. Have your finger professionally measured before a real order; this demo does not guarantee fit.</p>}</div>}
    <div className="detail-cta"><button className="button button-dark" onClick={()=>{add(product,metal,product.category==='Rings'?size:'One size');setQuick(null);setPanel('bag');}}>Add to bag<ArrowRight size={17}/></button><button className="detail-wish" aria-label={`${saved?'Remove from':'Add to'} wishlist`} aria-pressed={saved} onClick={()=>toggleWish(product.id)}><Heart size={20} fill={saved?'currentColor':'none'} strokeWidth={1.3}/></button></div>
    <p className="demo-disclaimer"><Diamond size={13}/>Concept imagery and sample specifications. Not verified brand inventory.</p>
  </div>;
}
