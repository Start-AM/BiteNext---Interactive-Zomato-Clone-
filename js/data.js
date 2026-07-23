// ==========================================
// BITENEXT CENTRAL DATASTORE - js/data.js
// ==========================================

const CITIES_DATA = [
  'Delhi NCR', 'Mumbai', 'Bengaluru', 'Hyderabad', 'Chandigarh', 
  'Chennai', 'Kolkata', 'Pune', 'Jaipur', 'Ahmedabad', 
  'Lucknow', 'Indore', 'Kochi', 'Goa', 'Amritsar', 
  'Surat', 'Nagpur', 'Bhopal', 'Varanasi', 'Agra', 
  'Ludhiana', 'Coimbatore', 'Jodhpur', 'Noida', 'Gurugram'
];

const FOOD_CATEGORIES_DATA = [
  { name: 'Pizza', tag: 'pizza', img: 'https://b.zmtcdn.com/data/o2_assets/45f24a780ec544a02267ccd0da16ce231767592736.png' },
  { name: 'Burgers', tag: 'burgers', img: 'https://b.zmtcdn.com/data/o2_assets/e6b11be581b91b410684fa16287f565c1738647242.png' },
  { name: 'Biryani', tag: 'biryani', img: 'https://b.zmtcdn.com/data/o2_assets/5e7aab0f183b36fc12c29279f0cb55181742462245.png' },
  { name: 'Chinese', tag: 'chinese', img: 'https://b.zmtcdn.com/data/o2_assets/d19ec60986487a77bcb026e5efc3325f1742908200.png' },
  { name: 'Momos', tag: 'chinese', img: 'https://b.zmtcdn.com/data/o2_assets/e7533c4081d6140da37b9f430cb7b8051743006192.png' },
  { name: 'Rolls', tag: 'casual', img: 'https://b.zmtcdn.com/data/o2_assets/316495f4ba2a9c9d9aa97fed9fe61cf71743059024.png' },
  { name: 'Dosa', tag: 'south', img: 'https://b.zmtcdn.com/data/o2_assets/5f94743e20e3f668953fda8b0e56f2f71742996005.png' },
  { name: 'Cakes', tag: 'desserts', img: 'https://b.zmtcdn.com/data/o2_assets/bc9d2a579285cbdaa101b8fe2ba68f601741779645.png' },
  { name: 'Pasta', tag: 'pizza', img: 'https://b.zmtcdn.com/data/o2_assets/110a09a9d81f0e5305041c1b507d0f391743058910.png' },
  { name: 'Sandwiches', tag: 'healthy', img: 'https://b.zmtcdn.com/data/o2_assets/b4f62434088b0ddfa9b370991f58ca601743060218.png' },
  { name: 'Ice Cream', tag: 'desserts', img: 'https://b.zmtcdn.com/data/o2_assets/ef5bc22bc703882ccb11a5b75ad6704b1743059783.png' },
  { name: 'Sushi', tag: 'fine', img: 'https://b.zmtcdn.com/data/o2_assets/713443cc5944ce4284d7e49e75e2aacf1742466222.png' }
];

const COLLECTIONS_DATA = [
  { id: 'trending', title: '🔥 Trending This Week', count: '24 Places', tag: 'trending', img: 'https://b.zmtcdn.com/data/o2_assets/813952c961fd13588cb71867d84ea7dc1742455815.png', desc: 'The most popular hotspots foodies are talking about' },
  { id: 'romantic', title: '💑 Romantic Dining', count: '18 Places', tag: 'romantic', img: 'https://b.zmtcdn.com/data/o2_assets/06d090307e02772693ac06123b53459b1742455939.png', desc: 'Candlelight dinners and intimate ambiance for date night' },
  { id: 'budget', title: '💰 Pocket-Friendly', count: '42 Places', tag: 'budget', img: 'https://b.zmtcdn.com/data/o2_assets/6e27c9acde6045c272a28e6eb275727e1742455789.png', desc: 'Delicious meals under ₹300 without compromising taste' },
  { id: 'rooftop', title: '🌆 Rooftop Places', count: '15 Places', tag: 'rooftop', img: 'https://b.zmtcdn.com/data/o2_assets/867f86a10503998e437963bb37c451591742455764.png', desc: 'Stunning city views paired with great cocktails and food' },
  { id: 'cafes', title: '☕ Work & Chill Cafes', count: '36 Places', tag: 'cafes', img: 'https://b.zmtcdn.com/data/o2_assets/82f145180cd6f920a8a8617dda366a0a1742455963.png', desc: 'Cozy cafes with high-speed WiFi and artisanal coffee' },
  { id: 'family', title: '👨‍👩‍👧 Family Favorites', count: '30 Places', tag: 'family', img: 'https://b.zmtcdn.com/data/o2_assets/d0f1639403f80f8f2c19e0d538222e661742455804.png', desc: 'Spacious dining spots with multi-cuisine menus for all ages' }
];

const RESTAURANTS_DATA = [
  {
    id: 1,
    name: "Burger King",
    cuisine: "Burgers, American, Fast Food",
    rating: "4.3",
    ratingColor: "green",
    reviewsCount: "4.8k reviews",
    time: "20–30 mins",
    price: 350,
    priceText: "₹350 for two",
    location: "Connaught Place, New Delhi",
    address: "L-16, Inner Circle, Connaught Place, New Delhi 110001",
    timing: "10:00 AM – 11:00 PM",
    offer: "20% OFF up to ₹100",
    tag: "burgers",
    open: true,
    isDining: true,
    diningTags: ["Casual Dining", "Quick Service"],
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=500&fit=crop",
    heroImg: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=1200&h=400&fit=crop",
    about: "World-famous fast food chain serving flame-grilled Whoppers, crispy chicken burgers, fries, milkshakes, and delicious value meals.",
    menu: {
      "Flame Grilled Burgers": [
        { id: "bk-101", name: "Crispy Veg Burger", price: 79, desc: "Crispy patty with lettuce and creamy mayonnaise", veg: true, img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=300&h=200&fit=crop" },
        { id: "bk-102", name: "Veg Whopper", price: 169, desc: "Flame-grilled signature plant patty with fresh tomatoes, lettuce, pickles, and onion", veg: true, img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=300&h=200&fit=crop" },
        { id: "bk-103", name: "Chicken Whopper", price: 199, desc: "Flame-grilled chicken patty topped with juicy tomatoes, lettuce, mayo, and pickles", veg: false, offer: "20% OFF", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop" },
        { id: "bk-104", name: "Fiery Chicken Burger", price: 189, desc: "Spicy crispy chicken patty with jalapenos and spicy habanero sauce", veg: false, img: "https://images.unsplash.com/photo-1610440042657-612c34d95e9f?w=300&h=200&fit=crop" }
      ],
      "Sides & Snacks": [
        { id: "bk-201", name: "King Fries (Medium)", price: 99, desc: "Golden salted crispy fries cooked to perfection", veg: true, img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300&h=200&fit=crop" },
        { id: "bk-202", name: "Cheesy Fries", price: 129, desc: "Crispy fries smothered in hot liquid cheddar cheese", veg: true, img: "https://images.unsplash.com/photo-1585109649139-366815a0d713?w=300&h=200&fit=crop" },
        { id: "bk-203", name: "Chicken Fries (9 Pcs)", price: 149, desc: "Tender chicken in a crispy fry shape served with dip", veg: false, img: "https://images.unsplash.com/photo-1562967914-608f82629710?w=300&h=200&fit=crop" }
      ],
      "Beverages & Shakes": [
        { id: "bk-301", name: "Chocolate Thick Shake", price: 129, desc: "Rich and creamy chocolate ice cream milkshake", veg: true, img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=300&h=200&fit=crop" },
        { id: "bk-302", name: "Coca Cola (500ml)", price: 60, desc: "Refreshing ice-cold Coca Cola", veg: true, img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=300&h=200&fit=crop" }
      ]
    },
    reviews: [
      { name: "Aarav Sharma", rating: 5, text: "The Chicken Whopper was extremely juicy and served super hot! Fast delivery.", date: "1 day ago", initials: "AS" },
      { name: "Neha Verma", rating: 4, text: "Always crisp fries and great value meals. Highly recommended!", date: "3 days ago", initials: "NV" }
    ],
    photos: [
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop"
    ]
  },
  {
    id: 2,
    name: "Pizza Hut",
    cuisine: "Pizzas, Italian, Fast Food",
    rating: "4.2",
    ratingColor: "green",
    reviewsCount: "3.6k reviews",
    time: "30–40 mins",
    price: 500,
    priceText: "₹500 for two",
    location: "South Extension 2, New Delhi",
    address: "E-14, Main Market, South Extension 2, New Delhi",
    timing: "11:00 AM – 11:00 PM",
    offer: "FREE DELIVERY",
    tag: "pizza",
    open: true,
    isDining: true,
    diningTags: ["Family Dining", "Italian"],
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&h=500&fit=crop",
    heroImg: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=1200&h=400&fit=crop",
    about: "Home of the Pan Pizza! Savor hand-crafted pizzas loaded with mozzarella cheese, fresh garden toppings, garlic bread, and pastas.",
    menu: {
      "Signature Pizzas": [
        { id: "ph-101", name: "Margherita Pan Pizza", price: 249, desc: "Classic cheese pizza topped with 100% mozzarella cheese & tomato sauce", veg: true, img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=200&fit=crop" },
        { id: "ph-102", name: "Veggie Supreme Pizza", price: 399, desc: "Black olives, green capsicum, mushroom, onion, crisp capsicum and sweet corn", veg: true, img: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=300&h=200&fit=crop" },
        { id: "ph-103", name: "Chicken Supreme Pizza", price: 449, desc: "Herbed chicken, schezwan chicken meatballs, chicken tikka, capsicum, mushroom", veg: false, offer: "FREE DELIVERY", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=200&fit=crop" },
        { id: "ph-104", name: "Pepperoni Passion Pizza", price: 479, desc: "Double portion of spicy pepperoni and mozzarella cheese", veg: false, img: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=300&h=200&fit=crop" }
      ],
      "Sides & Garlic Bread": [
        { id: "ph-201", name: "Garlic Breadstix", price: 139, desc: "Baked garlic breadsticks served with creamy cheese dip", veg: true, img: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=300&h=200&fit=crop" },
        { id: "ph-202", name: "Spicy Baked Chicken Wings", price: 229, desc: "Tender chicken wings baked in spicy hot sauce", veg: false, img: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=300&h=200&fit=crop" }
      ]
    },
    reviews: [
      { name: "Rohan Kapoor", rating: 4, text: "Loved the crunchy crust and extra cheese topping on Supreme Pizza!", date: "2 days ago", initials: "RK" }
    ],
    photos: [
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop"
    ]
  },
  {
    id: 3,
    name: "KFC",
    cuisine: "Burgers, Fried Chicken, Fast Food",
    rating: "4.1",
    ratingColor: "green",
    reviewsCount: "5.1k reviews",
    time: "20–30 mins",
    price: 400,
    priceText: "₹400 for two",
    location: "Rajouri Garden, New Delhi",
    address: "Block J, Rajouri Garden, Main Ring Road, New Delhi",
    timing: "11:00 AM – 11:30 PM",
    offer: "30% OFF up to ₹150",
    tag: "burgers",
    open: true,
    isDining: false,
    diningTags: ["Quick Bites"],
    img: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=800&h=500&fit=crop",
    heroImg: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=1200&h=400&fit=crop",
    about: "It's Finger Lickin' Good! World famous original recipe secret herb crispy fried chicken, Zinger burgers, popcorn chicken and buckets.",
    menu: {
      "Chicken Buckets": [
        { id: "kfc-101", name: "Hot & Crispy Bucket (6 Pcs)", price: 549, desc: "6 pieces of juicy, crunchy hot & crispy fried chicken", veg: false, offer: "30% OFF", img: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=300&h=200&fit=crop" },
        { id: "kfc-102", name: "Chicken Popcorn Bucket (Large)", price: 289, desc: "Bite-sized tender crunchy boneless chicken pieces", veg: false, img: "https://images.unsplash.com/photo-1562967914-608f82629710?w=300&h=200&fit=crop" }
      ],
      "Zinger Burgers & Wraps": [
        { id: "kfc-201", name: "Classic Zinger Burger", price: 179, desc: "Signature crispy chicken fillet burger with lettuce and mayo", veg: false, img: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=300&h=200&fit=crop" },
        { id: "kfc-202", name: "Veg Zinger Burger", price: 149, desc: "Crispy spicy vegetable patty with mayo & lettuce", veg: true, img: "https://images.unsplash.com/photo-1543332164-6e82f355badc?w=300&h=200&fit=crop" }
      ]
    },
    reviews: [
      { name: "Priya Malhotra", rating: 5, text: "Hot & Crispy bucket arrived pipeline hot! Best fried chicken in town.", date: "5 days ago", initials: "PM" }
    ],
    photos: [
      "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400&h=300&fit=crop"
    ]
  },
  {
    id: 4,
    name: "Domino's Pizza",
    cuisine: "Pizzas, Italian, Desserts",
    rating: "4.0",
    ratingColor: "green",
    reviewsCount: "6.4k reviews",
    time: "25–35 mins",
    price: 400,
    priceText: "₹400 for two",
    location: "Vasant Kunj, New Delhi",
    address: "Ground Floor, Nelson Mandela Road, Vasant Kunj, New Delhi",
    timing: "10:30 AM – 1:00 AM",
    offer: "FLAT ₹120 OFF",
    tag: "pizza",
    open: true,
    isDining: false,
    diningTags: ["Delivery Specialist"],
    img: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=800&h=500&fit=crop",
    heroImg: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200&h=400&fit=crop",
    about: "India's favorite pizza delivery brand! 30-minute delivery guarantee, cheesy garlic bread, Choco Lava cake and hot pizzas.",
    menu: {
      "Bestseller Pizzas": [
        { id: "dom-101", name: "Peppy Paneer Pizza", price: 329, desc: "Flavorful paneer, crisp capsicum and spicy red paprika", veg: true, img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=200&fit=crop" },
        { id: "dom-102", name: "Indi Chicken Tikka Pizza", price: 429, desc: "Tandoori chicken tikka, red paprika, mint mayo and mozzarella", veg: false, offer: "FLAT ₹120 OFF", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=200&fit=crop" }
      ],
      "Sides & Desserts": [
        { id: "dom-201", name: "Stuffed Garlic Bread", price: 159, desc: "Garlic bread stuffed with mozzarella cheese, sweet corn & jalapenos", veg: true, img: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=300&h=200&fit=crop" },
        { id: "dom-202", name: "Choco Lava Cake", price: 109, desc: "Warm chocolate cake with a molten chocolate center", veg: true, img: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=300&h=200&fit=crop" }
      ]
    },
    reviews: [
      { name: "Siddharth Jain", rating: 4, text: "Choco lava cake was melted chocolate perfection!", date: "1 week ago", initials: "SJ" }
    ],
    photos: [
      "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=400&h=300&fit=crop"
    ]
  },
  {
    id: 5,
    name: "Biryani Blues",
    cuisine: "Biryani, Hyderabadi, Mughlai",
    rating: "4.4",
    ratingColor: "green",
    reviewsCount: "3.9k reviews",
    time: "35–45 mins",
    price: 500,
    priceText: "₹500 for two",
    location: "Sector 18, Noida",
    address: "K-12, Sector 18 Market, Noida, UP 201301",
    timing: "11:00 AM – 11:30 PM",
    offer: "15% OFF on ALL Orders",
    tag: "biryani",
    open: true,
    isDining: true,
    diningTags: ["Authentic Biryani", "Casual Dining"],
    img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&h=500&fit=crop",
    heroImg: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=1200&h=400&fit=crop",
    about: "Authentic Dum cooked Hyderabadi Biryani seasoned with aromatic spices, basmati rice, served with Mirchi Ka Salan and Raita.",
    menu: {
      "Dum Biryani Special": [
        { id: "bb-101", name: "Hyderabadi Chicken Dum Biryani", price: 329, desc: "Aromatic basmati rice cooked on dum with tender marinated chicken pieces", veg: false, offer: "15% OFF", img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300&h=200&fit=crop" },
        { id: "bb-102", name: "Hyderabadi Veg Dum Biryani", price: 269, desc: "Fresh garden vegetables dum cooked with fragrant basmati rice", veg: true, img: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=300&h=200&fit=crop" },
        { id: "bb-103", name: "Mutton Dum Biryani", price: 449, desc: "Juicy mutton pieces layered with saffron spiced rice", veg: false, img: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=300&h=200&fit=crop" }
      ],
      "Starters & Kebabs": [
        { id: "bb-201", name: "Chicken Tikka (6 Pcs)", price: 299, desc: "Smoky charcoal grilled chicken kebabs marinated in red chili yoghurt", veg: false, img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=300&h=200&fit=crop" }
      ]
    },
    reviews: [
      { name: "Kabir Mehta", rating: 5, text: "The rice grain length and salan flavor are unbeatable!", date: "Yesterday", initials: "KM" }
    ],
    photos: [
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&h=300&fit=crop"
    ]
  },
  {
    id: 6,
    name: "Haldiram's",
    cuisine: "North Indian, Sweets, Street Food, South Indian",
    rating: "4.3",
    ratingColor: "green",
    reviewsCount: "8.2k reviews",
    time: "25–35 mins",
    price: 300,
    priceText: "₹300 for two",
    location: "Chandni Chowk, New Delhi",
    address: "1454, Main Chandni Chowk Road, Delhi 110006",
    timing: "9:00 AM – 10:30 PM",
    offer: "10% OFF",
    tag: "south",
    open: true,
    isDining: true,
    diningTags: ["Pure Veg", "Family Dining", "Sweets"],
    img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&h=500&fit=crop",
    heroImg: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=1200&h=400&fit=crop",
    about: "Iconic Indian vegetarian culinary brand renowned for Chole Bhature, Raj Kachori, Pav Bhaji, South Indian dosas, and traditional sweets.",
    menu: {
      "Street Food & Snacks": [
        { id: "hr-101", name: "Special Chole Bhature", price: 179, desc: "2 fluffy fried bhaturas served with spicy Punjabi chole and pickles", veg: true, img: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=300&h=200&fit=crop" },
        { id: "hr-102", name: "Raj Kachori", price: 139, desc: "Crispy giant kachori stuffed with sprouts, potatoes, curd, and tangy chutneys", veg: true, img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop" }
      ],
      "Sweets & Desserts": [
        { id: "hr-201", name: "Gulab Jamun (4 Pcs)", price: 99, desc: "Soft melt-in-the-mouth khoya balls soaked in cardamom sugar syrup", veg: true, img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&h=200&fit=crop" },
        { id: "hr-202", name: "Rasgulla (4 Pcs)", price: 99, desc: "Traditional Bengali spongy cottage cheese balls in light sugar syrup", veg: true, img: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=300&h=200&fit=crop" }
      ]
    },
    reviews: [
      { name: "Meera Sen", rating: 5, text: "Raj Kachori is always top class here!", date: "4 days ago", initials: "MS" }
    ],
    photos: [
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop"
    ]
  },
  {
    id: 7,
    name: "Barbeque Nation",
    cuisine: "BBQ, North Indian, Buffet, Desserts",
    rating: "4.6",
    ratingColor: "green",
    reviewsCount: "9.5k reviews",
    time: "45–60 mins",
    price: 1200,
    priceText: "₹1200 for two",
    location: "Cyber Hub, Gurugram",
    address: "Unit 2A, Ground Floor, DLF Cyber Hub, Gurugram, HR",
    timing: "12:00 PM – 11:00 PM",
    offer: "Complimentary Dessert Box",
    tag: "fine",
    open: true,
    isDining: true,
    diningTags: ["Live Grill", "Buffet", "Family Dining"],
    img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=500&fit=crop",
    heroImg: "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&h=400&fit=crop",
    about: "Pioneer of live tabletop grill dining! Unlimited appetizers, rich main courses, live kulfi counter, and celebratory vibes.",
    menu: {
      "Buffet Box Specials": [
        { id: "bbn-101", name: "Non-Veg BBQ Feast Box", price: 699, desc: "Includes grilled chicken tikka, fish, mutton curry, biryani, butter naan & desserts", veg: false, offer: "Complimentary Dessert", img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=300&h=200&fit=crop" },
        { id: "bbn-102", name: "Veg BBQ Feast Box", price: 599, desc: "Cajun spicy potatoes, paneer tikka, veg biryani, dal makhani, roti & gulab jamun", veg: true, img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=300&h=200&fit=crop" }
      ]
    },
    reviews: [
      { name: "Vishal Rastogi", rating: 5, text: "Unmatched grill flavor and fantastic service for birthday parties!", date: "3 days ago", initials: "VR" }
    ],
    photos: [
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop"
    ]
  },
  {
    id: 8,
    name: "Social",
    cuisine: "Continental, Asian, Cocktails, Finger Food",
    rating: "4.5",
    ratingColor: "green",
    reviewsCount: "7.1k reviews",
    time: "35–45 mins",
    price: 1000,
    priceText: "₹1000 for two",
    location: "Hauz Khas Village, New Delhi",
    address: "9A & 12, Hauz Khas Village, New Delhi 110016",
    timing: "11:00 AM – 1:00 AM",
    offer: "20% OFF on Dining",
    tag: "rooftop",
    open: true,
    isDining: true,
    diningTags: ["Rooftop", "Bar & Pub", "Lake View"],
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=500&fit=crop",
    heroImg: "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=1200&h=400&fit=crop",
    about: "A vibrant blend of a workspace, lounge, and cafe with stunning lake views, inventive cocktails, and delicious fusion comfort food.",
    menu: {
      "Social Classics": [
        { id: "soc-101", name: "Death Wings", price: 299, desc: "Super spicy chicken wings coated in fiery hot chili glaze", veg: false, img: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=300&h=200&fit=crop" },
        { id: "soc-102", name: "China Box", price: 349, desc: "Hakka noodles served with chili paneer gravy in a box", veg: true, img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&h=200&fit=crop" }
      ]
    },
    reviews: [
      { name: "Tanya Roy", rating: 5, text: "Best rooftop sunset vibe in Delhi!", date: "1 week ago", initials: "TR" }
    ],
    photos: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop"
    ]
  },
  {
    id: 9,
    name: "The Big Chill Cafe",
    cuisine: "Italian, Continental, Desserts",
    rating: "4.7",
    ratingColor: "green",
    reviewsCount: "6.8k reviews",
    time: "40–50 mins",
    price: 1100,
    priceText: "₹1100 for two",
    location: "Khan Market, New Delhi",
    address: "68A, Khan Market, Middle Lane, New Delhi 110003",
    timing: "12:00 PM – 11:30 PM",
    offer: "Complimentary Mocktail",
    tag: "romantic",
    open: true,
    isDining: true,
    diningTags: ["Romantic", "Casual Dining", "Best Pastas"],
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=500&fit=crop",
    heroImg: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&h=400&fit=crop",
    about: "A legendary vintage retro-themed cafe famous for creamy pastas, wood-fired pizzas, thick milkshakes, and decadent cheesecakes.",
    menu: {
      "Italian Specialties": [
        { id: "bgc-101", name: "Penne in Creamy Vodka Sauce", price: 449, desc: "Penne pasta tossed in rich pink tomato cream vodka sauce", veg: true, img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300&h=200&fit=crop" },
        { id: "bgc-102", name: "Belgian Chocolate Cheesecake", price: 289, desc: "Rich dense Belgian dark chocolate cheesecake slice", veg: true, img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=300&h=200&fit=crop" }
      ]
    },
    reviews: [
      { name: "Devansh Dixit", rating: 5, text: "The Penne vodka pasta and cheesecake are legendary!", date: "2 days ago", initials: "DD" }
    ],
    photos: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop"
    ]
  },
  {
    id: 10,
    name: "Wow! Momo",
    cuisine: "Chinese, Momos, Fast Food",
    rating: "4.1",
    ratingColor: "green",
    reviewsCount: "2.8k reviews",
    time: "20–30 mins",
    price: 250,
    priceText: "₹250 for two",
    location: "Connaught Place, New Delhi",
    address: "Block F, Inner Circle, Connaught Place, New Delhi",
    timing: "10:30 AM – 11:00 PM",
    offer: "20% OFF",
    tag: "chinese",
    open: true,
    isDining: false,
    diningTags: ["Quick Bites"],
    img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=800&h=500&fit=crop",
    heroImg: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=1200&h=400&fit=crop",
    about: "India's largest momo chain serving steamed, fried, pan-fried momos, Moburgs (momo burgers), and spicy Schezwan dipping sauces.",
    menu: {
      "Momo Delights": [
        { id: "wm-101", name: "Steam Darjeeling Chicken Momo (6 Pcs)", price: 149, desc: "Juicy minced chicken steamed momos served with red hot sauce", veg: false, img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=300&h=200&fit=crop" },
        { id: "wm-102", name: "Paneer Pan Fried Schezwan Momo", price: 179, desc: "Pan fried paneer momos tossed in spicy Schezwan sauce", veg: true, img: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=300&h=200&fit=crop" }
      ]
    },
    reviews: [
      { name: "Ananya Roy", rating: 4, text: "Schezwan dipping sauce is fire 🔥!", date: "6 days ago", initials: "AR" }
    ],
    photos: [
      "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&h=300&fit=crop"
    ]
  },
  {
    id: 11,
    name: "Subway",
    cuisine: "Sandwiches, Healthy Food, Salads",
    rating: "4.1",
    ratingColor: "green",
    reviewsCount: "3.2k reviews",
    time: "20–30 mins",
    price: 300,
    priceText: "₹300 for two",
    location: "Cyber City, Gurugram",
    address: "Food Court, DLF Cyber Hub, Gurugram",
    timing: "8:00 AM – 11:00 PM",
    offer: "10% OFF",
    tag: "healthy",
    open: true,
    isDining: false,
    diningTags: ["Healthy", "Quick Service"],
    img: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=800&h=500&fit=crop",
    heroImg: "https://images.unsplash.com/photo-1554433607-66b5efe9d304?w=1200&h=400&fit=crop",
    about: "Build your own fresh sub! Custom fresh veggies, freshly baked breads, lean meats, cheeses, and signature sauces.",
    menu: {
      "Subs & Wraps": [
        { id: "sub-101", name: "Veggie Delite Sub (15cm)", price: 169, desc: "Crisp lettuce, tomatoes, cucumbers, green peppers and onions on freshly baked bread", veg: true, img: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=300&h=200&fit=crop" },
        { id: "sub-102", name: "Roasted Chicken Strip Sub", price: 229, desc: "Tender roasted chicken breast strips with your choice of veggies & sauces", veg: false, img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300&h=200&fit=crop" }
      ]
    },
    reviews: [
      { name: "Kunal Gupta", rating: 4, text: "Fresh veggies and wholesome breads!", date: "1 week ago", initials: "KG" }
    ],
    photos: [
      "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=400&h=300&fit=crop"
    ]
  },
  {
    id: 12,
    name: "Punjab Grill",
    cuisine: "North Indian, Mughlai, Kebab",
    rating: "4.6",
    ratingColor: "green",
    reviewsCount: "4.5k reviews",
    time: "40–50 mins",
    price: 1400,
    priceText: "₹1400 for two",
    location: "Select Citywalk, Saket, New Delhi",
    address: "2nd Floor, Select Citywalk Mall, Saket, New Delhi",
    timing: "12:00 PM – 11:30 PM",
    offer: "FLAT 20% OFF",
    tag: "fine",
    open: true,
    isDining: true,
    diningTags: ["Fine Dining", "North Indian", "Royal Ambiance"],
    img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&h=500&fit=crop",
    heroImg: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1200&h=400&fit=crop",
    about: "A grand celebration of rich North Indian royal Punjabi heritage cuisine. Charcoal-grilled tikka kebabs, rich butter chicken, and naan breads.",
    menu: {
      "Royal Main Course": [
        { id: "pg-101", name: "Murgh Makhani (Butter Chicken)", price: 489, desc: "Tender tandoori chicken cooked in rich velvety tomato butter gravy", veg: false, offer: "20% OFF", img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300&h=200&fit=crop" },
        { id: "pg-102", name: "Dal Punjab Grill", price: 389, desc: "Slow-cooked black lentils simmered overnight with cream and white butter", veg: true, img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=200&fit=crop" }
      ]
    },
    reviews: [
      { name: "Harpreet Singh", rating: 5, text: "Authentic royal Punjabi taste! The Dal Makhani is supreme.", date: "3 days ago", initials: "HS" }
    ],
    photos: [
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=300&fit=crop"
    ]
  }
];

const COUPONS_DATA = {
  'BITENEXT20': 50,
  'FIRSTORDER': 80,
  'FREEDEL': 30,
  'MEGA50': 100,
  'ZOMATO50': 60
};
