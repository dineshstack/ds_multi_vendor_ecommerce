'use client'
import { StarIcon } from 'lucide-react'
import { Link } from '@inertiajs/react';
import React from 'react'
import InertiaImage from '@/components/e-commerce/InertiaImage.jsx';

const ProductCard = ({ product }) => {

    const currency = import.meta.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'

    // calculate the average rating of the product
    const rating = Math.round(product.rating.reduce((acc, curr) => acc + curr.rating, 0) / product.rating.length);

    return (
        <Link href={`/product/${product.id}`} className='group max-xl:mx-auto block'>
            <div className='bg-[#F5F5F5] h-40 sm:w-60 sm:h-68 rounded-lg flex items-center justify-center overflow-hidden p-4'> {/* Added padding and overflow-hidden */}
                <InertiaImage
                    width={500}
                    height={500}
                    className='max-h-full max-w-full object-contain group-hover:scale-110 transition duration-300' /* Changed to object-contain */
                    src={product.images[0]}
                    alt={product.name}
                />
            </div>
            <div className='flex justify-between gap-3 text-sm text-slate-800 pt-2 max-w-60'>
                <div className='flex-1 min-w-0'> {/* Added for better text handling */}
                    <p className='truncate'>{product.name}</p> {/* Added truncate for long names */}
                    <div className='flex'>
                        {Array(5).fill('').map((_, index) => (
                            <StarIcon key={index} size={14} className='text-transparent mt-0.5' fill={rating >= index + 1 ? "#00C950" : "#D1D5DB"} />
                        ))}
                    </div>
                </div>
                <p className='whitespace-nowrap'>{currency}{product.price}</p> {/* Prevent price wrapping */}
            </div>
        </Link>
    )
}

export default ProductCard
