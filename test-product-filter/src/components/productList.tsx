import { useMemo, useState } from 'react';
import type { Product } from '../models/ProductModel';

interface ProductListProps {
    products: Product[];
}

export function ProductList({ products }: ProductListProps) {
    const [categoryFilter, setCategoryFilter] = useState<string>('');
    const [searchTerm, setSearchTerm] = useState<string>('');

    //#region Filtering by category
    const categories = useMemo(() => Array.from(new Set(products.map(p => p.category).filter(Boolean))), [])
    const filteredProducts = useMemo(() => {
        let results = products
        if (categoryFilter !== '') {
            results = results.filter(p => p.category === categoryFilter)
        }
        if (searchTerm !== '') {
            results = results.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
        }
        return results
    }, [categoryFilter, searchTerm])

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            {/* Header Section */}
            <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-5 h-10 bg-red-600 rounded"></div>
                    <span className="text-red-600 font-semibold">Our Product</span>
                </div>
                <h2 className="text-4xl font-bold text-gray-900">Explore Our Product</h2>
            </div>

            <div className="mb-6 flex gap-4">
                <div className=" items-center gap-2">
                    <label htmlFor="categoryFilter" className="block text-sm font-medium text-gray-700 mb-2">Filter by Category</label>
                    <select className="w-full p-2 border border-gray-300 rounded-md" onChange={(e) => setCategoryFilter(e.target.value)}>
                        <option value="">All Categories</option>
                        {categories.map(category => (
                            <option key={category} value={category}>{category}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label htmlFor="priceFilter" className="block text-sm font-medium text-gray-700 mb-2">Search by Name</label>
                    <input type="text" className="w-full p-2 border border-gray-300 rounded-md" onChange={(e) => setSearchTerm(e.target.value)} />
                </div>

            </div>

            {/* Product Grid - 4 columns on large screens */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 ">
                {filteredProducts.map((product) => (
                    <div
                        key={product.id}
                        className="bg-white rounded-lg overflow-hidden group hover:shadow-lg transition-shadow duration-300"
                    >
                        {/* Image Container */}
                        <div className="relative bg-gray-100 aspect-square flex items-center justify-center overflow-hidden">
                            {/* Product Image */}
                            {product.image ? (
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-contain p-4"
                                />
                            ) : (
                                <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                                    <span className="text-gray-400">No Image</span>
                                </div>
                            )}

                            {/* Discount Badge */}
                            {product.discount && (
                                <div className="absolute top-3 left-3 bg-red-600 text-white px-2 py-1 rounded text-sm font-semibold">
                                    -{product.discount}%
                                </div>
                            )}

                            {/* Action Icons */}
                            <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-red-600 hover:text-white transition-colors">
                                    <svg
                                        className="w-4 h-4"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                        />
                                    </svg>
                                </button>
                                <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-red-600 hover:text-white transition-colors">
                                    <svg
                                        className="w-4 h-4"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                        />
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                        />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Product Info */}
                        <div className="p-4">
                            <h3 className="text-base font-semibold text-gray-900 mb-2 line-clamp-1">
                                {product.name}
                            </h3>

                            {/* Price */}
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-lg font-semibold text-gray-900">
                                    ${product.price.toFixed(2)}
                                </span>
                                {product.originalPrice && (
                                    <span className="text-sm text-gray-400 line-through">
                                        ${product.originalPrice.toFixed(2)}
                                    </span>
                                )}
                            </div>

                            {/* Rating - Add StarRating component if needed */}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}