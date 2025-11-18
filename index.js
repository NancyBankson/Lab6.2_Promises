import { fetchProductCatalog, fetchProductReviews, fetchSalesReport } from "./apiSimulator.js";
export const product1 = {
    id: 1,
    name: "Banana slicer",
    price: 3.99,
};
export const review1 = {
    id: 1,
    reviews: [
        "This banana slicer changed my life.  I was once a lonely man.  There was no one to share my life with.  I purchased this banana slicer.  I was so astounded by the precision of this instrument, that I decided that I, too, should aspire to make the world a better place.  I plunged head-on into the world of non-profit volunteerism bliss.  That is where I met my soon-to-be-wife.  Together we are working to make the world a more fair and just place to live.  I am now complete, thanks to this banana slicer.",
        "It slices bananas well.  Would recommend."
    ]
};
export const product2 = {
    id: 2,
    name: "Time Machine",
    price: 99.99,
};
export const review2 = {
    id: 2,
    reviews: [
        "Time machine works as advertised.  I was able to travel back in time and correct mistakes.  I experienced a paradox, but that's my own fault.  Instructions warned against paradox.",
        "This machine does not travel through time.  I believe positive reviews are created by seller."
    ]
};
export const salesData = {
    totalSales: 16325,
    unitsSold: 25265,
    averagePrice: 51.99
};
fetchProductCatalog()
    .then((product1) => {
    console.log("Product Details: ", product1);
    return fetchProductReviews(product1.id);
})
    .then((review1) => {
    console.log("Product Reviews: ", review1);
    return fetchSalesReport();
})
    .then((salesData) => {
    console.log("Sales Report: ", salesData);
})
    .catch((e) => {
    console.error("Error", e);
});
//# sourceMappingURL=index.js.map