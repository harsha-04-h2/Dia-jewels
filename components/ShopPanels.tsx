'use client';
import {useState} from 'react';
import Link from 'next/link';
import {ShoppingBag, Heart, Search, Minus, Plus, ArrowRight, ArrowUpRight, Check, Diamond, Trash2} from 'lucide-react';
import {useShop} from './ShopProvider';
import Dialog from './Dialog';
import {AppointmentForm, ProfileForm} from './Forms';
import ProductOptions from './ProductOptions';
import {products, filterProducts, formatPrice, variantPrice} from '@/lib/products';

export default function ShopPanels() {
  const {panel,setPanel,cart,wishlist,update,remove,clear,quick,setQuick,ready} = useShop();
  const [query,setQuery] = useState('');
  const [order,setOrder] = useState('');
  const total = cart.reduce((n,item)=>{const p=products.find(p=>p.id===item.productId);return n+(p?variantPrice(p,item.metal)*item.quantity:0);},0);
  const close = () => setPanel(null);
  const searchResults = filterProducts(products,{query});
  const items = panel==='wishlist'?products.filter(p=>wishlist.includes(p.id)):searchResults;
  return <>
    <Dialog open={panel==='bag'} onClose={close} title={`Your shopping bag (${cart.reduce((n,p)=>n+p.quantity,0)})`}>
      {!ready?<p className="loading-state">Opening your collection…</p>:cart.length===0?<div className="empty-state"><ShoppingBag size={34} strokeWidth={1}/><h3>Your next forever piece<br/>is waiting.</h3><p>A little brilliance belongs here.</p><Link href="/collections/all/" className="button button-dark" onClick={close}>Explore the collection<ArrowRight size={15}/></Link></div>:<>
        <div className="cart-items">{cart.map(item=>{const product=products.find(p=>p.id===item.productId)!;return <article className="cart-item" key={item.key}><Link href={`/products/${product.slug}/`} onClick={close}><img src={product.image} alt={product.name} width={110} height={110}/></Link><div><Link href={`/products/${product.slug}/`} onClick={close}><h3>{product.name}</h3></Link><p>{item.metal} · {item.size==='One size'?'One size':`Size ${item.size}`}</p><span>{formatPrice(variantPrice(product,item.metal))}</span><div className="quantity"><button aria-label={`Decrease ${product.name} quantity`} disabled={item.quantity<=1} onClick={()=>update(item.key,-1)}><Minus size={12}/></button><span>{item.quantity}</span><button aria-label={`Increase ${product.name} quantity`} disabled={item.quantity>=99} onClick={()=>update(item.key,1)}><Plus size={12}/></button></div></div><button className="remove-item" aria-label={`Remove ${product.name} from bag`} onClick={()=>remove(item.key)}><Trash2 size={15}/></button></article>;})}</div>
        <div className="cart-summary"><div><span>Subtotal</span><strong>{formatPrice(total)}</strong></div><p>Sample prices include illustrative taxes. No payment will be taken.</p><button className="button button-dark" onClick={()=>{setOrder('');setPanel('checkout');}}>Continue to demo checkout<ArrowRight size={15}/></button><button className="text-link" onClick={close}>Continue exploring</button></div>
      </>}
    </Dialog>
    <Dialog open={panel==='search'||panel==='wishlist'} onClose={close} title={panel==='wishlist'?'Your private collection':'Find your forever piece'} wide>
      {panel==='search'&&<div className="search-field"><Search size={20}/><input aria-label="Search products" placeholder="Try “ring”, “pear” or “everyday”…" value={query} onChange={e=>setQuery(e.target.value)} autoFocus/></div>}
      {items.length===0?<div className="empty-state">{panel==='wishlist'?<Heart size={34} strokeWidth={1}/>:<Search size={34} strokeWidth={1}/>}<h3>{panel==='wishlist'?'Keep what speaks to you.':'Nothing here, just yet.'}</h3><p>{panel==='wishlist'?'Save a piece with the heart icon to make it yours.':'Try a different shape, category or product name.'}</p><Link className="button button-dark" href="/collections/all/" onClick={close}>Explore jewellery<ArrowRight size={15}/></Link></div>:<><p className="results-count">{items.length} {items.length===1?'piece':'pieces'} {panel==='wishlist'?'saved for you':'in the collection'}</p><div className="panel-product-grid">{items.map(p=><Link className="panel-product" href={`/products/${p.slug}/`} key={p.id} onClick={close}><img src={p.image} alt={p.name} width={300} height={300} loading="lazy"/><div><h3>{p.name}</h3><span>{formatPrice(p.price)} <ArrowUpRight size={14}/></span></div></Link>)}</div></>}
    </Dialog>
    <Dialog open={panel==='account'} onClose={close} title="Your DIA JEWELS world"><ProfileForm/></Dialog>
    <Dialog open={panel==='appointment'} onClose={close} title="A private appointment"><AppointmentForm/></Dialog>
    <Dialog open={!!quick} onClose={()=>setQuick(null)} title="A closer look" wide>{quick&&<div className="quick-layout"><img src={quick.image} alt={quick.name} width={600} height={600}/><div><ProductOptions product={quick} compact/><Link href={`/products/${quick.slug}/`} className="text-link" onClick={()=>setQuick(null)}>Discover every detail<ArrowUpRight size={15}/></Link></div></div>}</Dialog>
    <Dialog open={panel==='checkout'} onClose={close} title={order?'Your demo order':'The finishing touch'}>
      {order?<div className="success-state"><Check size={28}/><p className="eyebrow">A BEAUTIFUL BEGINNING</p><h3>Your forever story<br/>starts here.</h3><p>Demo order {order} is complete. No payment was taken and no information was sent.</p><button className="button button-dark" onClick={close}>Continue exploring<ArrowRight size={15}/></button></div>:cart.length===0?<div className="empty-state"><Diamond size={28}/><h3>Your bag is empty.</h3><button className="button button-dark" onClick={()=>setPanel('bag')}>Return to bag</button></div>:<form className="checkout-form" onSubmit={e=>{e.preventDefault();setOrder(`AG-${Date.now().toString().slice(-6)}`);clear();e.currentTarget.reset();}}><p className="form-note">Simulated checkout. Please use sample details. Nothing leaves your browser; there are no card fields.</p><div className="form-grid"><label className="field">Full name<input className="input" name="name" required autoComplete="name" placeholder="Your name"/></label><label className="field">Email address<input className="input" name="email" type="email" required autoComplete="email" placeholder="you@example.com"/></label><label className="field field-full">Address<input className="input" name="address" required placeholder="Sample shipping address"/></label><label className="field">City<input className="input" name="city" required placeholder="City"/></label><label className="field">PIN code<input className="input" name="pin" required inputMode="numeric" pattern="[0-9]{6}" placeholder="6-digit PIN"/></label></div><div className="checkout-total"><span>Demo order total</span><strong>{formatPrice(total)}</strong></div><label className="consent"><input type="checkbox" required/>I understand this is a demonstration, not a purchase.</label><button className="button button-dark" type="submit">Place demo order<ArrowRight size={15}/></button></form>}
    </Dialog>
  </>;
}
