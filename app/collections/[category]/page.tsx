import {notFound} from 'next/navigation';
import {categories,Category} from '@/lib/products';
import Collection from '@/components/Collection';
export function generateStaticParams(){return ['all',...categories.map(c=>c.toLowerCase())].map(category=>({category}));}
export async function generateMetadata({params}:{params:Promise<{category:string}>}){const {category}=await params;return {title:`${category==='all'?'All Jewellery':category.charAt(0).toUpperCase()+category.slice(1)} — Dia Jewels`};}
export default async function Page({params}:{params:Promise<{category:string}>}){const {category}=await params;const selected=category==='all'?'All':categories.find(c=>c.toLowerCase()===category);if(!selected)notFound();return <Collection key={category} category={selected as Category|'All'}/>;}
