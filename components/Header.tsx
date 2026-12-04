'use client';
import {useEffect, useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {Search, UserRound, Heart, ShoppingBag, Menu, X, ArrowUpRight, ChevronDown, Diamond} from 'lucide-react';
import {useShop} from './ShopProvider';
import {categories} from '@/lib/products';
import {assets} from '@/lib/assets';
const links = [ ['Collections','/collections/all/'], ['Rings','/collections/rings/'], ['Earrings','/collections/earrings/'], ['Necklaces','/collections/necklaces/'], ['Bracelets','/collections/bracelets/'], ['Bespoke Jewellery','/#bespoke'], ['Our Story','/#craftsmanship'] ];

export default function Header() {
  const {cart,wishlist,setPanel} = useShop();
  const path = usePathname();
  const [scrolled,setScrolled] = useState(false);
  const [mega,setMega] = useState(false);
  const [mobile,setMobile] = useState(false);
  useEffect(() => {const check = () => setScrolled(window.scrollY > 30); check(); window.addEventListener('scroll',check,{passive:true}); return () => window.removeEventListener('scroll',check);},[]);
  useEffect(() => {setMega(false);setMobile(false);},[path]);
  useEffect(() => {if(!mobile) return; const handler=(e:KeyboardEvent)=>{if(e.key==='Escape')setMobile(false);};document.addEventListener('keydown',handler);return()=>document.removeEventListener('keydown',handler);},[mobile]);
  const solid = scrolled || path !== '/' || mega || mobile;
  return <header className={`site-header ${solid ? 'header-solid' : ''}`} onMouseLeave={() => setMega(false)}>
    <div className="announcement"><span>A little brilliance. A lifetime of meaning.</span><span className="announcement-right">DIA JEWELS CONCEPT STOREFRONT · DEMO</span></div>
    <div className="header-main">
      <div className="header-left"><button className="mobile-menu-toggle icon-button" onClick={()=>setMobile(!mobile)} aria-label={mobile?'Close menu':'Open menu'} aria-expanded={mobile}>{mobile?<X size={21}/>:<Menu size={21}/>}</button><span className="header-caption">FINE JEWELLERY, REIMAGINED</span></div>
      <Link href="/" className="wordmark" aria-label="DIA JEWELS home"><span>DIA JEWELS</span><small>FINE JEWELS</small></Link>
      <div className="header-icons"><button className="icon-button" aria-label="Search jewellery" onClick={()=>setPanel('search')}><Search size={20}/></button><button className="icon-button account-icon" aria-label="Your account" onClick={()=>setPanel('account')}><UserRound size={19}/></button><button className="icon-button" aria-label={`Wishlist, ${wishlist.length} pieces`} onClick={()=>setPanel('wishlist')}><Heart size={19}/>{wishlist.length>0&&<i>{wishlist.length}</i>}</button><button className="icon-button" aria-label={`Shopping bag, ${cart.reduce((n,p)=>n+p.quantity,0)} pieces`} onClick={()=>setPanel('bag')}><ShoppingBag size={19}/><i>{cart.reduce((n,p)=>n+p.quantity,0)}</i></button></div>
    </div>
    <nav className="desktop-nav" aria-label="Main navigation">{links.map(([name,url],i)=><Link key={name} href={url} onMouseEnter={()=>setMega(i===0)} onFocus={()=>{if(i===0)setMega(true);}} aria-haspopup={i===0?true:undefined} aria-expanded={i===0?mega:undefined} onKeyDown={event=>{if(i===0&&(event.key==='Enter'||event.key==='ArrowDown')){event.preventDefault();setMega(true);document.querySelector<HTMLElement>('.mega-links a')?.focus();}}}>{name}{i===0&&<ChevronDown size={11}/>}</Link>)}</nav>
    {mega&&<div className="mega-menu" onKeyDown={e=>{if(e.key==='Escape')setMega(false);}}><div><p className="eyebrow">A WORLD OF BRILLIANCE</p><h2>Made to be<br/><em>yours.</em></h2><Link href="/collections/all/" onClick={()=>setMega(false)} className="text-link">Explore all jewellery <ArrowUpRight size={15}/></Link></div><div className="mega-links">{categories.map(cat=><Link href={`/collections/${cat.toLowerCase()}/`} key={cat} onClick={()=>setMega(false)}>{cat}<ArrowUpRight size={15}/></Link>)}<Link href="/#bespoke" onClick={()=>setMega(false)}>Bespoke creations<ArrowUpRight size={15}/></Link></div><Link className="mega-image" href="/collections/rings/" onClick={()=>setMega(false)}><img src={assets.ringsCategory} alt="Diamond solitaire rings on sculptural ivory stone" width={400} height={500}/><span>The Forever Collection <ArrowUpRight size={15}/></span></Link></div>}
    {mobile&&<nav className="mobile-nav" aria-label="Mobile navigation">{links.map(([name,url])=><Link key={name} href={url} onClick={()=>setMobile(false)}>{name}<ArrowUpRight size={17}/></Link>)}<Link href="/collections/pendants/" onClick={()=>setMobile(false)}>Pendants<ArrowUpRight size={17}/></Link><button onClick={()=>{setMobile(false);setPanel('account');}}>Your account<UserRound size={17}/></button><button onClick={()=>{setMobile(false);setPanel('appointment');}}>Book a private appointment<Diamond size={17}/></button><p>Thoughtfully designed. Personally yours.</p></nav>}
  </header>;
}
