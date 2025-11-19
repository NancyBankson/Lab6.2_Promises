import type { Product, Review } from "./index.js";
export declare const fetchProductCatalog: () => Promise<Product[]>;
export declare const fetchProductReviews: (productId: number) => Promise<Review[]>;
export declare const fetchSalesReport: () => Promise<{
    totalSales: number;
    unitsSold: number;
    averagePrice: number;
}[]>;
//# sourceMappingURL=apiSimulator.d.ts.map