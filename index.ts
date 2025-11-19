import { fetchProductCatalog, fetchProductReviews, fetchSalesReport } from "./apiSimulator.js";

export interface Product {
    id: number; 
    name: string; 
    price: number;
}

export interface Review {
    id: number;
    reviews: string[];
}

export interface Report {
    totalSales: number;
    unitsSold: number;
    averagePrice: number;
}

export const product1: Product = {
    id: 1,
    name: "Banana slicer",
    price: 3.99,    
}

export const review1: Review = {
    id: 1,
    reviews: [
        "This banana slicer changed my life.  I was once a lonely man.  There was no one to share my life with.  I purchased this banana slicer.  I was so astounded by the precision of this instrument, that I decided that I, too, should aspire to make the world a better place.  I plunged head-on into the world of non-profit volunteerism bliss.  That is where I met my soon-to-be-wife.  Together we are working to make the world a more fair and just place to live.  I am now complete, thanks to this banana slicer.",
        "It slices bananas well.  Would recommend."
    ]
}

export const product2: Product = {
    id: 2,
    name: "Time Machine",
    price: 99.99,    
}

export const review2: Review = {
    id: 2,
    reviews: [
        "Time machine works as advertised.  I was able to travel back in time and correct mistakes.  I experienced a paradox, but that's my own fault.  Instructions warned against paradox.",
        "This machine does not travel through time.  I believe positive reviews are created by seller."
    ]
}

export const products: Product[] = [product1, product2];
export const reviews: Review[] = [review1, review2];

export const salesData: Report = {
    totalSales: 16325,
    unitsSold: 25265,
    averagePrice: 51.99
}

class NetworkError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "Network Error";
  }
}

class DataError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "Data Error";
  }
}

fetchProductCatalog()
    .then((products) => {
        console.log("Product Details: ", products[0]);
        console.log("Product Details: ", products[1]);
        const index = Math.floor(Math.random() * 2);
        return fetchProductReviews(products[index]!.id);        
    })
    .then((reviews) => {
        console.log("Product Reviews: ", reviews[0]);
        console.log("Product Reviews: ", reviews[1]);
        return fetchSalesReport();
    })
    .then((salesData) => {
        console.log("Sales Report: ", salesData);
    })
    .catch((e) => {
        if (e instanceof NetworkError) {
            console.error("Error", e.message);
        } else if (e instanceof DataError) {
            console.error("Error", e.message);
        } else console.error("Error", e)
    })
    .finally(() => console.log("Operation completed."));
    
