import { product1, product2, review1, review2, products, reviews, salesData } from "./index.js";
// const productArray: Product[] = [product1, product2];
// const reviewArray: Review[] = [review1, review2];
export const fetchProductCatalog = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                resolve(products);
            }
            else {
                reject("Failed to fetch product catalog");
            }
        }, 1000);
    });
};
export const fetchProductReviews = (productId) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                resolve(reviews);
            }
            else {
                reject(`Failed to fetch reviews for product ID ${productId}`);
            }
        }, 1500);
    });
};
export const fetchSalesReport = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                resolve([
                    { totalSales: 675, unitsSold: 3700, averagePrice: 1200 },
                    { totalSales: 951, unitsSold: 1252, averagePrice: 200 },
                ]);
            }
            else {
                reject("Failed to fetch sales report");
            }
        }, 1000);
    });
};
//# sourceMappingURL=apiSimulator.js.map