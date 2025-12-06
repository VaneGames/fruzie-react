import React from "react";
import styles from "./ProductGrid.module.css";
import ProductCard from "./ProductCard";
import type { Product } from "../../types/product";

interface ProductGridProps {
  products: Product[];
}

const ProductGrid: React.FC<ProductGridProps> = ({ products }) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.grid}>
        {products.map((item, index) => (
          <ProductCard
            key={index}
            name={item.name}
            mainImage={item.main}
            hoverImage={item.hover}
            link={item.link}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
