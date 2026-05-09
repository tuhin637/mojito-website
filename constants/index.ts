const navLinks = [
 {
	id: "cocktails",
	title: "Cocktails",
 },
 {
	id: "about",
	title: "About Us",
 },
 {
	id: "art",
	title: "The Art",
 },
 {
	id: "contact",
	title: "Contact",
 },
];

const cocktailLists = [
 {
	name: "Chapel Hill Shiraz",
	country: "AU",
	detail: "Bottle",
	price: "$10",
 },
 {
	name: "Caten Malbec",
	country: "AR",
	detail: "Bottle",
	price: "$49",
 },
 {
	name: "Rhino Pale Ale",
	country: "CA",
	detail: "750 ml",
	price: "$20",
 },
 {
	name: "Irish Guinness",
	country: "IE",
	detail: "600 ml",
	price: "$29",
 },
];

const mockTailLists = [
 {
	name: "Tropical Bloom",
	country: "US",
	detail: "Bottle",
	price: "$10",
 },
 {
	name: "Passionfruit Mint",
	country: "US",
	detail: "Bottle",
	price: "$49",
 },
 {
	name: "Citrus Glow",
	country: "CA",
	detail: "750 ml",
	price: "$20",
 },
 {
	name: "Lavender Fizz",
	country: "IE",
	detail: "600 ml",
	price: "$29",
 },
];

const profileLists = [
 { imgPath: "/images/profile1.png" },
 { imgPath: "/images/profile2.png" },
 { imgPath: "/images/profile3.png" },
 { imgPath: "/images/profile4.png" },
];

const featureLists = [
 "Perfectly balanced blends",
 "Garnished to perfection",
 "Ice-cold every time",
 "Expertly shaken & stirred",
];

const goodLists = [
 "Handpicked ingredients",
 "Signature techniques",
 "Bartending artistry in action",
 "Freshly muddled flavors",
];

const storeInfo = {
 heading: "Where to Find Us",
 address: "456, Raq Blvd. #404, Los Angeles, CA 90210",
 contact: {
	phone: "(555) 987-6543",
	email: "hello@jsmcocktail.com",
 },
};

const openingHours = [
 { day: "Mon–Thu", time: "11:00am – 12am" },
 { day: "Fri", time: "11:00am – 2am" },
 { day: "Sat", time: "9:00am – 2am" },
 { day: "Sun", time: "9:00am – 1am" },
];

const socials = [
 { name: "Instagram", icon: "/images/insta.png", url: "#" },
 { name: "X (Twitter)", icon: "/images/x.png", url: "#" },
 { name: "Facebook", icon: "/images/fb.png", url: "#" },
];

const allCocktails = [
 {
	id: 1,
	name: "Classic Mojito",
	image: "/images/drink1.png",
	title: "Simple Ingredients, Bold Flavor",
	description:
	 "Crafted with fresh mint, zesty lime, premium white rum, and a splash of soda — the Classic Mojito is the ultimate summer sip. Light, crisp, and endlessly refreshing.",
 },
 {
	id: 2,
	name: "Raspberry Mojito",
	image: "/images/drink2.png",
	title: "A Fruity Twist on a Timeless Classic",
	description:
	 "Muddled raspberries meet fresh mint and sparkling soda for a vibrant, berry-forward mojito. Sweet, tangy, and beautifully pink — it is summer in a glass.",
 },
 {
	id: 3,
	name: "Violet Breeze",
	image: "/images/drink3.png",
	title: "Floral Notes, Crisp Finish",
	description:
	 "A delicate blend of violet liqueur, elderflower, and fresh citrus, topped with sparkling water. Elegant and aromatic — this one is as beautiful as it tastes.",
 },
 {
	id: 4,
	name: "Curacao Mojito",
	image: "/images/drink4.png",
	title: "Crafted With Care, Poured With Love",
	description:
	 "Blue Curacao gives this mojito its striking ocean hue, while fresh lime and mint keep it perfectly balanced. A showstopper at any gathering.",
 },
];

export {
 navLinks,
 cocktailLists,
 mockTailLists,
 profileLists,
 featureLists,
 goodLists,
 openingHours,
 storeInfo,
 socials,
 allCocktails,
};
