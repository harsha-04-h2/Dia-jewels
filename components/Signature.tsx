'use client';
import {useEffect,useRef} from 'react';
import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {assets} from '@/lib/assets';
export default function Signature() {
  const ref=useRef<HTMLElement>(null);
  useEffect(()=>{
    if(!ref.current||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx=gsap.context(()=>{
      const tl=gsap.timeline({scrollTrigger:{trigger:ref.current,start:'top top',end:'bottom bottom',scrub:1}});
      tl.to('.signature-frame-0',{scale:1.13,duration:1},0)
        .to('.signature-frame-1',{opacity:1,scale:1.07,duration:.5},.75)
        .to('.signature-frame-2',{opacity:1,scale:1.12,duration:.5},1.45)
        .to('.signature-chapter-0',{opacity:0,y:-16,duration:.2},.7)
        .fromTo('.signature-chapter-1',{opacity:0,y:16},{opacity:1,y:0,duration:.25},.82)
        .to('.signature-chapter-1',{opacity:0,y:-16,duration:.2},1.4)
        .fromTo('.signature-chapter-2',{opacity:0,y:16},{opacity:1,y:0,duration:.25},1.53)
        .to('.signature-progress-fill',{scaleX:1,duration:2},0);
    },ref);
    return()=>ctx.revert();
  },[]);
  return <section className="signature-scroll" ref={ref} aria-label="Signature diamond craftsmanship story"><div className="signature-stage">
    {[assets.signature,assets.signatureSide,assets.signatureMacro].map((src,i)=><img className={`signature-frame signature-frame-${i}`} src={src} alt={i===0?'A gold solitaire in cinematic light':i===1?'The six-prong crown seen in profile':'Macro detail of brilliant diamond facets'} key={src} width={1920} height={1080} loading="lazy"/>)}
    <div className="signature-shade"/><div className="signature-content"><p className="eyebrow">THE ÉTERNELLE SOLITAIRE</p><h2>Brilliance in<br/>Every <em>Detail.</em></h2><div className="signature-chapters"><div className="signature-chapter-0"><span>01 / THE CUT</span><h3>Light, held beautifully.</h3><p>A round brilliant silhouette. Every facet is a new conversation with light.</p></div><div className="signature-chapter-1"><span>02 / THE SETTING</span><h3>A considered embrace.</h3><p>A fine six-prong crown lifts the diamond, revealing its luminous profile.</p></div><div className="signature-chapter-2"><span>03 / THE FINISH</span><h3>Refined to the last detail.</h3><p>Softly polished gold. Delicate proportions. A piece imagined for a lifetime.</p></div></div><Link href="/products/eternelle-round-solitaire-ring/" className="text-link light-link">Discover Éternelle<ArrowUpRight size={16}/></Link></div><div className="signature-bottom"><span>SCROLL TO DISCOVER</span><div className="signature-progress"><div className="signature-progress-fill"/></div><span>A STUDY IN BRILLIANCE</span></div>
  </div></section>;
}
