"use client";
import { useEffect, useState } from "react";
import Skeleton from "../common/Skeleton";
import ProductItem from "./ProductItem";
import { PRODUCT_DATA, type Product } from "@/datas/products";

interface ProductListProps {
    category: string | undefined;
}

export default function ProductList({ category }: ProductListProps) {

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        setLoading(true);
        const fetchProducts = async () => {
            try {
                const response = await fetch("/api/product");
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                const data = await response.json();
                if (!Array.isArray(data)) throw new Error("invalid response");
                const filtered = data.filter((p: Product) => p.category === category);
                setProducts(filtered);
            } catch (error) {
                setProducts(PRODUCT_DATA.filter((p) => p.category === category));
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();

    }, [category]);

    if (loading) {
        return (
            <div className="display-flex-flow pc:justify-start pc:gap-9.25">
                {Array.from({ length: 3 }).map((_, index) => (
                    <Skeleton key={index} />
                ))}
            </div>
        );
    }
    if (products.length === 0) return <div className="loading">해당 카테고리의 제품이 존재하지 않습니다.</div>

    return (
        <div className="display-flex-flow pc:justify-start pc:gap-9.25">
            {products.map((p) =>
                <ProductItem key={p.id} product={p} />
            )}
        </div>
    )
}