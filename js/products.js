// 商品データ(全ページで共有)
// main.js / item.js / likes.js より先に読み込むこと
// Phase 2 リファクタリング: 重複していた products 配列を1ファイルに統合
window.PRODUCTS = [
    {
        id: 1,
        brand: "NOVA",
        title: "NOVA<br>Distressed T-shirt<br>black",
        price: 28600,
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=500&fit=crop&q=80",
        genre: "t-shirt",
        comment: ""
    },
    {
        id: 2,
        brand: "NOVA",
        title: "NOVA<br>Distressed T-shirt<br>white",
        price: 28600,
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=500&fit=crop&q=80",
        genre: "t-shirt",
        comment: ""
    },
    {
        id: 3,
        brand: "NOVA",
        title: "NOVA<br>Wide Back Knit Sweater<br>black",
        price: 82500,
        image: "https://images.unsplash.com/photo-1577078243748-ca8a8ba88b6f?w=400&h=500&fit=crop&q=80",
        genre: "sweater",
        comment: ""
    },
    {
        id: 4,
        brand: "NOVA",
        title: "NOVA<br>Wide Back Knit Sweater<br>white",
        price: 82500,
        image: "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=400&h=500&fit=crop&q=80",
        genre: "sweater",
        comment: ""
    },
    {
        id: 5,
        brand: "NOVA",
        title: "NOVA<br>Wide Back Track Pants<br>black",
        price: 44000,
        image: "https://images.unsplash.com/photo-1551854336-c66e63f5c1a0?w=400&h=500&fit=crop&q=80",
        genre: "pants",
        comment: ""
    },
    {
        id: 6,
        brand: "NOVA",
        title: "NOVA<br>Wide Back Track Pants<br>gray",
        price: 44000,
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=500&fit=crop&q=80",
        genre: "pants",
        comment: ""
    },
    {
        id: 7,
        brand: "NOVA",
        title: "NOVA<br>Anorak Shirt<br>black",
        price: 70400,
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop&q=80",
        genre: "jacket",
        comment: ""
    },
    {
        id: 8,
        brand: "NOVA",
        title: "NOVA<br>Anorak Shirt<br>black",
        price: 70400,
        image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=500&fit=crop&q=80",
        genre: "jacket",
        comment: ""
    },
    {
        id: 9,
        brand: "NOVA",
        title: "NOVA<br>Cargo Pants<br>black",
        price: 71500,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop&q=80",
        genre: "pants",
        comment: ""
    },
    {
        id: 10,
        brand: "NOVA",
        title: "NOVA<br>Cargo Pants<br>black",
        price: 71500,
        image: "https://images.unsplash.com/photo-1584865288642-42078afe6942?w=400&h=500&fit=crop&q=80",
        genre: "pants",
        comment: ""
    },
    {
        id: 11,
        brand: "NOVA",
        title: "NOVA<br>Distressed Knit Sweater<br>black",
        price: 9900,
        image: "https://images.unsplash.com/photo-1610652492500-ded49ceeb378?w=400&h=500&fit=crop&q=80",
        genre: "sweater",
        comment: ""
    },
    {
        id: 12,
        brand: "NOVA",
        title: "NOVA<br>Distressed Knit Sweater<br>green",
        price: 63800,
        image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=400&h=500&fit=crop&q=80",
        genre: "sweater",
        comment: ""
    },
    {
        id: 13,
        brand: "NOVA",
        title: "NOVA<br>Lace-up Hooded Jacket<br>black",
        price: 63800,
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop&q=80",
        genre: "jacket",
        comment: ""
    },
    {
        id: 14,
        brand: "NOVA",
        title: "NOVA<br>Lace-up Hooded Jacket<br>white",
        price: 63800,
        image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=500&fit=crop&q=80",
        genre: "jacket",
        comment: ""
    },
    {
        id: 15,
        brand: "NOVA",
        title: "NOVA<br>【EXCLUSIVE】Print T-shirt<br>white",
        price: 22000,
        image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=500&fit=crop&q=80",
        genre: "t-shirt",
        comment: ""
    },
    {
        id: 16,
        brand: "NOVA",
        title: "NOVA<br>【EXCLUSIVE】Print T-shirt<br>black",
        price: 22000,
        image: "https://images.unsplash.com/photo-1622445275576-721325763afe?w=400&h=500&fit=crop&q=80",
        genre: "t-shirt",
        comment: ""
    },
    {
        id: 17,
        brand: "NOVA",
        title: "NOVA<br>Mendrill X GS Distressed Hoodie<br>black",
        price: 41800,
        image: "https://images.unsplash.com/photo-1542406775-ade58c52d2e4?w=400&h=500&fit=crop&q=80",
        genre: "hoodie",
        comment: ""
    },
    {
        id: 18,
        brand: "NOVA",
        title: "NOVA<br>Mendrill X GS Distressed Hoodie<br>gray",
        price: 41800,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop&q=80",
        genre: "hoodie",
        comment: ""
    },
    {
        id: 19,
        brand: "NOVA",
        title: "NOVA<br>Mendrill X GS Distressed Hoodie<br>navy",
        price: 41800,
        image: "https://images.unsplash.com/photo-1588117260148-b47818741c74?w=400&h=500&fit=crop&q=80",
        genre: "hoodie",
        comment: ""
    },
    {
        id: 20,
        brand: "NOVA",
        title: "NOVA<br>Combination Denim Jacket<br>black",
        price: 110000,
        image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=500&fit=crop&q=80",
        genre: "jacket",
        comment: ""
    },
    {
        id: 21,
        brand: "NOVA",
        title: "NOVA<br>Mendrill X GS Distressed Pants<br>black",
        price: 35200,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop&q=80",
        genre: "pants",
        comment: ""
    },
    {
        id: 22,
        brand: "NOVA",
        title: "NOVA<br>Mendrill X GS Distressed Pants<br>gray",
        price: 35200,
        image: "https://images.unsplash.com/photo-1584865288642-42078afe6942?w=400&h=500&fit=crop&q=80",
        genre: "pants",
        comment: ""
    },
    {
        id: 23,
        brand: "NOVA",
        title: "NOVA<br>Mendrill X GS Distressed Pants<br>black",
        price: 35200,
        image: "https://images.unsplash.com/photo-1551854336-c66e63f5c1a0?w=400&h=500&fit=crop&q=80",
        genre: "pants",
        comment: ""
    },
    {
        id: 24,
        brand: "NOVA",
        title: "NOVA<br>Light Denim Wide Pants<br>black",
        price: 57200,
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=500&fit=crop&q=80",
        genre: "pants",
        comment: ""
    },
    {
        id: 50,
        brand: "OBSIDIAN",
        title: "OBSIDIAN<br>Art Graphic Tee<br>black",
        price: 7700,
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=500&fit=crop&q=80",
        genre: "t-shirt",
        comment: ""
    },
    {
        id: 51,
        brand: "OBSIDIAN",
        title: "OBSIDIAN<br>Heart Logo Tee<br>white",
        price: 7700,
        image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=500&fit=crop&q=80",
        genre: "t-shirt",
        comment: ""
    },
    {
        id: 52,
        brand: "OBSIDIAN",
        title: "OBSIDIAN<br>Signature Tee<br>black",
        price: 8400,
        image: "https://images.unsplash.com/photo-1622445275576-721325763afe?w=400&h=500&fit=crop&q=80",
        genre: "t-shirt",
        comment: ""
    },
    {
        id: 53,
        brand: "OBSIDIAN",
        title: "OBSIDIAN<br>Monochrome Tee<br>white",
        price: 8400,
        image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400&h=500&fit=crop&q=80",
        genre: "t-shirt",
        comment: ""
    },
    {
        id: 54,
        brand: "OBSIDIAN",
        title: "OBSIDIAN<br>Gallery Print Tee<br>black",
        price: 8300,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop&q=80",
        genre: "t-shirt",
        comment: ""
    },
    {
        id: 55,
        brand: "OBSIDIAN",
        title: "OBSIDIAN<br>Minimal Tee<br>white",
        price: 8300,
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=500&fit=crop&q=80",
        genre: "t-shirt",
        comment: ""
    },
    {
        id: 56,
        brand: "OBSIDIAN",
        title: "OBSIDIAN<br>Wool Blazer<br>black",
        price: 29000,
        image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=500&fit=crop&q=80",
        genre: "jacket",
        comment: ""
    },
    {
        id: 57,
        brand: "OBSIDIAN",
        title: "OBSIDIAN<br>Atelier Jacket<br>white",
        price: 25000,
        image: "https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=400&h=500&fit=crop&q=80",
        genre: "jacket",
        comment: ""
    },
    {
        id: 58,
        brand: "OBSIDIAN",
        title: "OBSIDIAN<br>Gallery Coat<br>black",
        price: 29700,
        image: "https://images.unsplash.com/photo-1559551409-dadc959f76b8?w=400&h=500&fit=crop&q=80",
        genre: "jacket",
        comment: ""
    },
    {
        id: 59,
        brand: "OBSIDIAN",
        title: "OBSIDIAN<br>Wool Blazer<br>beige",
        price: 25300,
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&h=500&fit=crop&q=80",
        genre: "jacket",
        comment: ""
    },
    {
        id: 60,
        brand: "OBSIDIAN",
        title: "OBSIDIAN<br>Atelier Jacket<br>black",
        price: 25000,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop&q=80",
        genre: "jacket",
        comment: ""
    },
    {
        id: 61,
        brand: "OBSIDIAN",
        title: "OBSIDIAN<br>Atelier Hoodie<br>black",
        price: 23000,
        image: "https://images.unsplash.com/photo-1588117260148-b47818741c74?w=400&h=500&fit=crop&q=80",
        genre: "hoodie",
        comment: ""
    },
    {
        id: 62,
        brand: "OBSIDIAN",
        title: "OBSIDIAN<br>Studio Hoodie<br>white",
        price: 23000,
        image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=500&fit=crop&q=80",
        genre: "hoodie",
        comment: ""
    },
    {
        id: 63,
        brand: "OBSIDIAN",
        title: "OBSIDIAN<br>Gallery Hoodie<br>grey",
        price: 23000,
        image: "https://images.unsplash.com/photo-1614975059251-992f11792b9f?w=400&h=500&fit=crop&q=80",
        genre: "hoodie",
        comment: ""
    },
    {
        id: 64,
        brand: "OBSIDIAN",
        title: "OBSIDIAN<br>Atelier Hoodie<br>blue",
        price: 23000,
        image: "https://images.unsplash.com/photo-1556172732-9a2d8e1cb203?w=400&h=500&fit=crop&q=80",
        genre: "hoodie",
        comment: ""
    },
    {
        id: 65,
        brand: "OBSIDIAN",
        title: "OBSIDIAN<br>Studio Hoodie<br>black",
        price: 21000,
        image: "https://images.unsplash.com/photo-1542406775-ade58c52d2e4?w=400&h=500&fit=crop&q=80",
        genre: "hoodie",
        comment: ""
    },
    {
        id: 66,
        brand: "OBSIDIAN",
        title: "OBSIDIAN<br>Gallery Hoodie<br>grey",
        price: 23000,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop&q=80",
        genre: "hoodie",
        comment: ""
    },
    {
        id: 66,
        brand: "OBSIDIAN",
        title: "OBSIDIAN<br>Atelier Hoodie<br>black",
        price: 24000,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop&q=80",
        genre: "hoodie",
        comment: ""
    },
    {
        id: 100,
        brand: "VERDANT",
        title: "VERDANT<br>TRACK JACKET - POLY SMOOTH (EXCLUSIVE)<br>black",
        price: 28600,
        image: "https://images.unsplash.com/photo-1559551409-dadc959f76b8?w=400&h=500&fit=crop&q=80",
        genre: "jacket",
        comment: ""
    },
    {
        id: 101,
        brand: "VERDANT",
        title: "VERDANT<br>POLY SMOOTH (EXCLUSIVE)<br>black",
        price: 26400,
        image: "https://images.unsplash.com/photo-1551854336-c66e63f5c1a0?w=400&h=500&fit=crop&q=80",
        genre: "pants",
        comment: ""
    },
    {
        id: 102,
        brand: "VERDANT",
        title: "VERDANT<br>TRACK COACH JACKET (EXCLUSIVE)<br>gray",
        price: 28600,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop&q=80",
        genre: "jacket",
        comment: ""
    },
    {
        id: 103,
        brand: "VERDANT",
        title: "VERDANT<br>NARROW TRACK PANT - POLY SMOOTH (EXCLUSIVE)<br>gray",
        price: 26400,
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=500&fit=crop&q=80",
        genre: "pants",
        comment: ""
    },
    {
        id: 104,
        brand: "VERDANT",
        title: "VERDANT<br>PIPING COWBOY JAC - PE/PU DOUBLE CLOTH<br>black",
        price: 35200,
        image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=500&fit=crop&q=80",
        genre: "jacket",
        comment: ""
    },
    {
        id: 105,
        brand: "VERDANT",
        title: "VERDANT<br>PIPING COWBOY PANT - PE/PU DOUBLE CLOTH<br>black",
        price: 28600,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop&q=80",
        genre: "pants",
        comment: ""
    },
    {
        id: 106,
        brand: "VERDANT",
        title: "VERDANT<br>TRACK JACKET - POLY SMOOTH<br>blue",
        price: 28600,
        image: "https://images.unsplash.com/photo-1559551409-dadc959f76b8?w=400&h=500&fit=crop&q=80",
        genre: "jacket",
        comment: ""
    },
    {
        id: 107,
        brand: "VERDANT",
        title: "VERDANT<br>TRACK PANT - POLY SMOOTH (EXCLUSIVE)<br>blue",
        price: 23100,
        image: "https://images.unsplash.com/photo-1551854336-c66e63f5c1a0?w=400&h=500&fit=crop&q=80",
        genre: "pants",
        comment: ""
    },
    {
        id: 108,
        brand: "VERDANT",
        title: "VERDANT<br>V NECK CARDIGAN - CHIMAYO<br>black",
        price: 28600,
        image: "https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?w=400&h=500&fit=crop&q=80",
        genre: "tops",
        comment: ""
    },
    {
        id: 109,
        brand: "VERDANT",
        title: "VERDANT<br>SHAWL COLLAR S/S POLO - COTTON PIQUE<br>black",
        price: 28600,
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=500&fit=crop&q=80",
        genre: "t-shirt",
        comment: ""
    },
    {
        id: 110,
        brand: "VERDANT",
        title: "VERDANT<br>M.W. JEAN JACKET (EXCLUSIE)<br>blue",
        price: 46200,
        image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=500&fit=crop&q=80",
        genre: "jacket",
        comment: ""
    },
    {
        id: 111,
        brand: "VERDANT",
        title: "VERDANT<br>STRAIGHT JEAN (EXCLUSIVE)<br>blue",
        price: 36300,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop&q=80",
        genre: "pants",
        comment: ""
    },
    {
        id: 112,
        brand: "VERDANT",
        title: "VERDANT<br>L/S CREW NECK TEE - POLY JERSEY<br>black",
        price: 14300,
        image: "https://images.unsplash.com/photo-1622445275576-721325763afe?w=400&h=500&fit=crop&q=80",
        genre: "t-shirt",
        comment: ""
    },
    {
        id: 113,
        brand: "VERDANT",
        title: "VERDANT<br>L/S COWBOY ONE-UP SHIRT - POLY SATEEN<br>white",
        price: 26400,
        image: "https://images.unsplash.com/photo-1499971856191-1a420a42b498?w=400&h=500&fit=crop&q=80",
        genre: "tops",
        comment: ""
    },
    {
        id: 114,
        brand: "VERDANT",
        title: "VERDANT<br>FLANNEL SHIRT -> RIBBON WIDE SHIRT / OVER DYE /<br>black",
        price: 23100,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop&q=80",
        genre: "t-shirt",
        comment: ""
    },
    {
        id: 115,
        brand: "VERDANT",
        title: "VERDANT<br>H.D. PANT - BDU<br>OLV",
        price: 25300,
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=500&fit=crop&q=80",
        genre: "pants",
        comment: ""
    },
    {
        id: 116,
        brand: "VERDANT",
        title: "VERDANT<br>FIELD VEST - C/N OXFORD CLOTH<br>black",
        price: 51700,
        image: "https://images.unsplash.com/photo-1583846783214-7229a91b20ed?w=400&h=500&fit=crop&q=80",
        genre: "tops",
        comment: ""
    },
    {
        id: 117,
        brand: "VERDANT",
        title: "VERDANT<br>POLO SWEATER - ARROW<br>black",
        price: 23100,
        image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=500&fit=crop&q=80",
        genre: "t-shirt",
        comment: ""
    },
    {
        id: 118,
        brand: "VERDANT",
        title: "VERDANT<br>S/S CREW NECK TEE - POLY JERSEY<br>white",
        price: 12600,
        image: "https://images.unsplash.com/photo-1622445275576-721325763afe?w=400&h=500&fit=crop&q=80",
        genre: "t-shirt",
        comment: ""
    },
    {
        id: 119,
        brand: "VERDANT",
        title: "VERDANT<br>7 CUTS WIDE TEE - COLLEGE<br>ASSORTED",
        price: 10400,
        image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400&h=500&fit=crop&q=80",
        genre: "t-shirt",
        comment: ""
    },
];