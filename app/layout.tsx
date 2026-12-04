import type {Metadata} from 'next';
import {Cormorant_Garamond,Manrope} from 'next/font/google';
import './globals.css';
import {ShopProvider} from '@/components/ShopProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ShopPanels from '@/components/ShopPanels';
import {SmoothScroll} from '@/components/Motion';
const cormorant=Cormorant_Garamond({subsets:['latin'],weight:['400','500','600'],style:['normal','italic'],variable:'--font-editorial',display:'swap'});
const manrope=Manrope({subsets:['latin'],weight:['400','500','600','700'],variable:'--font-interface',display:'swap'});
export const metadata:Metadata={title:'Dia Jewels — The Art of Forever',description:'An editorial luxury jewellery concept. Explore sixteen sample lab-grown diamond designs, bespoke inspiration, and a fully interactive local demo shopping experience.',icons:{icon:'/favicon.svg'}};
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en"><body className={`${cormorant.variable} ${manrope.variable}`}><a className="skip-link" href="#main-content">Skip to content</a><ShopProvider><SmoothScroll/><Header/><div id="main-content">{children}</div><Footer/><ShopPanels/></ShopProvider></body></html>;
}
