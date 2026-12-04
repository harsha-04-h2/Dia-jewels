import {notFound} from 'next/navigation';
import {products} from '@/lib/products';
import ProductDetail from '@/components/ProductDetail';
export function generateStaticParams(){return products.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const product=products.find(p=>p.slug===slug);return {title:`${product?.name||'Jewellery'} — Dia Jewels`,description:product?.description};}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const product=products.find(p=>p.slug===slug);if(!product)notFound();return <ProductDetail product={product}/>;}
