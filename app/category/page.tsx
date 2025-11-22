"use client";

import { useSearchParams } from 'next/navigation';
import { Images } from '@/dummyData/dummyImages';
import Link from "next/link";
import { ImageCard } from '@/components/ImageCard';

export default function CategoryPage() {
    const params = useSearchParams();
    const sel_category = params.get('category');
    

    return (
        <div className="min-h-screen flex flex-col items-center bg-[#f4f4f4] px-5 py-6 font-[Poppins]">
            <h1 className="font-semibold text-center text-[#9932CC] text-3xl mb-3">
                Select category:
            </h1>
            <div className="flex flex-wrap justify-center gap-4 my-4">
                <Link className="font-semibold text-lg text-gray-700 hover:text-[#9932CC] transition" href="/category?page=1&category=flower">Flower</Link> 
                <Link className="font-semibold text-lg text-gray-700 hover:text-[#9932CC] transition" href="/category?page=1&category=gemstones">Gemstones</Link> 
                <Link className="font-semibold text-lg text-gray-700 hover:text-[#9932CC] transition" href="/category?page=1&category=city">City</Link>
            </div>
            <div className="w-full flex justify-center flex-wrap gap-6 mt-6">
                {Images.filter(image => image.category === sel_category).map((image, idx) => (
                    <div key={idx}>
                        <ImageCard src={image.src} title={image.title} category={image.category} desc={image.desc}/>
                    </div>
                ))}
            </div>
        </div>
    )
};