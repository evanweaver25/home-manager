/* The made-up homes everyone starts with. Dates move with the calendar, so the samples always look current. */
import { plus, gap, TODAY } from './dates.js';
export const USUAL = [['Paper towels', 12], ['Toilet paper', 24], ['Trash bags', 40], ['Dish soap', 3], ['Laundry detergent', 2], ['Hand soap', 6], ['Light bulbs', 12], ['Bottled water', 48], ['Coffee', 4], ['Batteries', 16]];
export const DETAILS = ['Wi-Fi', 'Alarm', 'Water shutoff', 'Breaker panel', 'Trash', 'Spare keys', 'House manager'];
const HOMES = [
  { id: 'rye', draw: 'rye', name: 'Harbor House', city: 'Rye, New York', size: '6 bedrooms, 7,200 square feet, built 1928', bays: 3,
    facts: [['Wi-Fi', 'HarborGuest, password in your vault'], ['Alarm', 'Panel by the kitchen door'], ['Water shutoff', 'Basement, left of the boiler'], ['Breaker panel', 'Garage, back wall'], ['Trash', 'Tuesday and Friday, bins out by 7 am'], ['Spare keys', 'Lockbox at the side door'], ['House manager', 'Marisol Vega']] },
  { id: 'palm', draw: 'palm', name: 'Ocean Villa', city: 'Palm Beach, Florida', size: '5 bedrooms, 6,100 square feet, built 2016', bays: 3,
    facts: [['Wi-Fi', 'OceanVilla, password in your vault'], ['Alarm', 'Panel in the front hall'], ['Water shutoff', 'East side, behind the hedge'], ['Breaker panel', 'Laundry room'], ['Trash', 'Monday and Thursday'], ['Storm shutters', 'Remote in the hall drawer'], ['House manager', 'Ines Duarte']] },
  { id: 'aspen', draw: 'aspen', name: 'Pine Lodge', city: 'Aspen, Colorado', size: '4 bedrooms, 4,400 square feet, built 1999', bays: 2,
    facts: [['Wi-Fi', 'PineLodge, password in your vault'], ['Alarm', 'Panel in the mudroom'], ['Water shutoff', 'Crawl space, by the hatch'], ['Heat when empty', 'Hold at 55 degrees'], ['Snow', 'Cleared after 3 inches'], ['Trash', 'Wednesday, bear-safe bin'], ['House manager', 'Paula Kemp']] },
  { id: 'city', draw: 'city', name: 'City Apartment', city: 'Tribeca, New York', size: '3 bedrooms, 2,300 square feet, 5th floor', bays: 1,
    facts: [['Wi-Fi', 'Apt5, password in your vault'], ['Doorman', 'Front desk, 24 hours'], ['Water shutoff', 'Under the kitchen sink'], ['Breaker panel', 'Hall closet'], ['Trash', 'Chute at the end of the hall'], ['Deliveries', 'Package room, lobby'], ['House manager', 'Marisol Vega']] },
];
const CARS = [
  { id: 'c1', style: 'suv', color: '#808a9f', name: 'Range Rover', info: '2024, dark blue, 11,200 miles', note: 'Service due in March', home: 'rye' },
  { id: 'c2', style: 'wagon', color: '#dadee4', name: 'Volvo wagon', info: '2022, silver, 28,900 miles', note: 'Winter tires on', home: 'rye' },
  { id: 'c3', style: 'convertible', color: '#ebe5d4', name: 'Mercedes convertible', info: '1988, cream, 61,400 miles', note: 'Keep on the battery charger', home: 'palm' },
  { id: 'c4', style: 'cart', color: '#b4c9e3', name: 'Electric cart', info: '2023, pale blue', note: 'Registration expired December 1', bad: true, home: 'palm' },
  { id: 'c5', style: 'pickup', color: '#b0b6be', name: 'Ford pickup', info: '2021, grey, 19,700 miles', note: 'Plow is attached', home: 'aspen' },
  { id: 'c6', style: 'motorcycle', color: '#cd8d7e', nobay: true, name: 'Triumph motorcycle', info: '2019, red, 4,100 miles', note: 'Side wall, on the charger', home: 'rye' },
  { id: 'c7', style: 'sports', color: '#dadee4', name: 'Porsche 911', info: '2021, silver, 9,800 miles', note: 'Doorman has the key', home: 'city' },
  { id: 'c8', style: 'boat', color: '#808a9f', nobay: true, name: 'Runabout', info: '2018, navy, 22 feet', note: 'At the dock', home: 'palm' },
  { id: 'c9', style: 'offroader', color: '#a9b8ac', name: 'Land Rover Defender', info: '2023, green, 14,500 miles', note: 'Snow tires on', home: 'aspen' },
  { id: 'c10', style: 'snowmobile', color: '#e3c98a', nobay: true, name: 'Snowmobile', info: '2022, yellow', note: 'In the shed, fuel is full', home: 'aspen' },
];
const JEWELS = [
  { id: 'j1', style: 'ring', color: '#d3ab5c', second: '#d6e6f2', name: 'Diamond ring', home: 'rye', safe: true },
  { id: 'j2', style: 'necklace', color: '#d3ab5c', second: '#efe9df', name: 'Pearl necklace', home: 'rye', safe: true },
  { id: 'j3', style: 'watch', color: '#d3ab5c', second: '#a99384', name: 'Gold watch', home: 'rye', safe: false },
  { id: 'j4', style: 'earrings', color: '#d3ab5c', second: '#85a2c0', name: 'Sapphire earrings', home: 'rye', safe: true },
  { id: 'j5', style: 'bracelet', color: '#c3c8cf', second: '#d6e6f2', name: 'Tennis bracelet', home: 'rye', safe: false },
  { id: 'j6', style: 'cuff', color: '#c3c8cf', second: '#84cdcd', name: 'Turquoise cuff', home: 'palm', safe: true },
  { id: 'j7', style: 'watch', color: '#c3c8cf', second: '#c0c6ce', name: 'Steel dive watch', home: 'palm', safe: true },
  { id: 'j8', style: 'pendant', color: '#d3ab5c', second: '#83b59d', name: 'Emerald pendant', home: 'city', safe: true },
  { id: 'j9', style: 'hoops', color: '#d3ab5c', second: '', name: 'Gold hoops', home: 'city', safe: false },
];
const ART = [
  { id: 'boating', src: 'art/boating.jpg', name: "Boating", by: "Edouard Manet, 1874", home: 'rye', room: 'Living room', w: 272, h: 202, frame: 'gold', mat: false, worth: 4200, condition: 'Good, checked in September' },
  { id: 'dragonjar', src: 'art/dragonjar.png', name: 'Jar with dragon', by: 'China, early 1400s', home: 'rye', room: 'Living room', w: 150, h: 160, stand: true, kind: 'Porcelain replica', worth: 1900, condition: 'Good, checked in September' },
  { id: 'madame', src: 'art/madame.jpg', name: "Madame X", by: "John Singer Sargent, 1883–84", home: 'rye', room: 'Stair hall', w: 134, h: 260, frame: 'black', mat: false, worth: 3900, condition: 'Good, checked in September' },
  { id: 'irises', src: 'art/irises.jpg', name: "Irises", by: "Vincent van Gogh, 1890", home: 'rye', room: 'Dining room', w: 267, h: 211, frame: 'oak', mat: true, worth: 2600, condition: 'Good, checked in September' },
  { id: 'sabine', src: 'art/sabine.png', name: 'Sabine Houdon', by: 'Jean Antoine Houdon, 1788', home: 'rye', room: 'Library', w: 111, h: 176, stand: true, kind: 'Marble replica', worth: 2300, condition: 'Good, checked in September' },
  { id: 'oxbow', src: 'art/oxbow.jpg', name: "The Oxbow", by: "Thomas Cole, 1836", home: 'rye', room: 'Library', w: 290, h: 195, frame: 'gold', mat: false, worth: 5100, condition: 'Good, checked in September' },
  { id: 'wave', src: 'art/wave.jpg', name: "The Great Wave", by: "Katsushika Hokusai, about 1830–32", home: 'palm', room: 'Entry hall', w: 242, h: 162, frame: 'black', mat: true, worth: 3400, condition: 'Good, checked in September' },
  { id: 'hippo', src: 'art/hippo.png', name: 'Hippopotamus “William”', by: 'Egypt, about 1900 BC', home: 'palm', room: 'Entry hall', w: 144, h: 104, stand: true, kind: 'Glazed pottery replica', worth: 850, condition: 'Good, checked in September' },
  { id: 'peony', src: 'art/peony.png', name: 'Bottle with birds and peonies', by: 'Vietnam, 1400s', home: 'palm', room: 'Sunroom', w: 113, h: 182, stand: true, kind: 'Stoneware replica', worth: 1400, condition: 'Good, checked in September' },
  { id: 'gulf', src: 'art/gulf.jpg', name: "The Gulf Stream", by: "Winslow Homer, 1899", home: 'palm', room: 'Dining room', w: 290, h: 174, frame: 'walnut', mat: false, worth: 4700, condition: 'Good, checked in September' },
  { id: 'rocky', src: 'art/rocky.jpg', name: "Rocky Mountains, Lander’s Peak", by: "Albert Bierstadt, 1863", home: 'aspen', room: 'Great room', w: 304, h: 180, frame: 'gold', mat: false, worth: 6800, condition: 'Good, checked in September' },
  { id: 'amphora', src: 'art/amphora.png', name: 'Amphora', by: 'Attributed to the Berlin Painter, about 490 BC', home: 'aspen', room: 'Great room', w: 119, h: 184, stand: true, kind: 'Terracotta replica', worth: 1700, condition: 'Good, checked in September' },
  { id: 'cypress', src: 'art/cypress.jpg', name: "Cypresses", by: "Vincent van Gogh, 1889", home: 'aspen', room: 'Main bedroom', w: 204, h: 258, frame: 'white', mat: true, worth: 2900, condition: 'Good, checked in September' },
  { id: 'dance', src: 'art/dance.jpg', name: "The Dance Class", by: "Edgar Degas, 1874", home: 'city', room: 'Living room', w: 226, h: 246, frame: 'silver', mat: false, worth: 4400, condition: 'Good, checked in September' },
  { id: 'harpist', src: 'art/harpist.png', name: 'Seated harp player', by: 'Cycladic, 2800–2700 BC', home: 'city', room: 'Living room', w: 116, h: 176, stand: true, kind: 'Marble replica', worth: 1600, condition: 'Good, checked in September' },
  { id: 'pitcher', src: 'art/pitcher.jpg', name: "Young Woman with a Water Pitcher", by: "Johannes Vermeer, about 1662", home: 'city', room: 'Study', w: 168, h: 190, frame: 'walnut', mat: true, worth: 2200, condition: 'Good, checked in September' },
  { id: 'wheat', src: 'art/wheat.jpg', name: "Wheat Field with Cypresses", by: "Vincent van Gogh, 1889", home: 'city', room: 'Main bedroom', w: 250, h: 196, frame: 'float', mat: false, worth: 3100, condition: 'Good, checked in September', stored: true },
];
const WINES = [
  { id: 'w1', type: 'Nebbiolo', style: 'burgundy', color: '#a07882', name: 'Barolo', year: '2016', maker: 'Cascina del Colle, Piedmont', home: 'rye', n: 6, from: 2024, by: 2036, rate: 5, notes: 'Open two hours ahead. Best with the short ribs.', paid: 88, bought: 'March 2023' },
  { id: 'w2', type: 'Bordeaux blend', style: 'bordeaux', color: '#a07882', name: 'Bordeaux', year: '2010', maker: 'Château Valmore, Left Bank', home: 'rye', n: 4, from: 2020, by: 2032, rate: 4, notes: '', paid: 120, bought: 'A gift, 2019' },
  { id: 'w3', type: 'Cabernet Sauvignon', style: 'bordeaux', color: '#937f92', name: 'Napa Cabernet', year: '2018', maker: 'Stone Gate, Oakville', home: 'rye', n: 9, from: 2023, by: 2034, rate: 4, notes: 'Crowd pleaser.', paid: 95, bought: 'October 2024' },
  { id: 'w4', type: 'Chardonnay', style: 'burgundy', color: '#cdcf9d', name: 'Chablis', year: '2021', maker: 'Domaine Perrin-Roche, Burgundy', home: 'rye', n: 5, from: 2023, by: 2026, rate: 3, notes: 'Sharp on its own, great with oysters.', paid: 42, bought: 'May 2024' },
  { id: 'w5', type: 'Sparkling', style: 'champagne', color: '#86958f', name: 'Brut Champagne', year: '', maker: 'Maison Levaux, Reims', home: 'rye', n: 8, from: 2025, by: 2028, rate: 4, notes: '', paid: 58, bought: 'November 2026' },
  { id: 'w6', type: 'Rosé', style: 'riesling', color: '#efbeb9', name: 'Provence Rosé', year: '2025', maker: 'Mas des Pins, Provence', home: 'palm', n: 11, from: 2026, by: 2027, rate: 4, notes: 'Pool wine. Keep three cold.', paid: 24, bought: 'April 2026' },
  { id: 'w7', type: 'Sauvignon Blanc', style: 'burgundy', color: '#cdcf9d', name: 'Sancerre', year: '2023', maker: 'Domaine du Clos Vert, Loire', home: 'palm', n: 6, from: 2025, by: 2029, rate: 0, notes: '', paid: 36, bought: 'April 2026' },
  { id: 'w8', type: 'Syrah', style: 'burgundy', color: '#937f92', name: 'Northern Rhône Syrah', year: '2019', maker: 'Cave Saint-Aubert', home: 'aspen', n: 7, from: 2025, by: 2033, rate: 5, notes: 'Smoky. The one for a snow day.', paid: 64, bought: 'January 2025' },
  { id: 'w9', type: 'Tempranillo', style: 'bordeaux', color: '#a07882', name: 'Rioja Reserva', year: '2014', maker: 'Bodega Torrealta', home: 'aspen', n: 0, from: 2022, by: 2030, rate: 4, notes: 'Buy again if we see it.', paid: 38, bought: 'December 2023' },
  { id: 'w10', type: 'Pinot Noir', style: 'burgundy', color: '#b48c96', name: 'Pinot Noir', year: '2020', maker: 'Alder Creek, Oregon', home: 'city', n: 4, from: 2023, by: 2030, rate: 4, notes: '', paid: 48, bought: 'June 2025' },
  { id: 'w11', type: 'Sparkling', style: 'champagne', color: '#86958f', name: 'Brut Champagne', year: '', maker: 'Maison Levaux, Reims', home: 'city', n: 3, from: 2025, by: 2028, rate: 4, notes: '', paid: 58, bought: 'November 2026' },
  { id: 'w12', type: 'Cabernet Sauvignon', style: 'bordeaux', color: '#937f92', name: 'Reserve Cabernet', year: '2016', maker: 'Halden Ridge, Napa', home: 'rye', n: 4, from: 2024, by: 2035, rate: 5, notes: '', paid: 140, bought: 'October 2025' },
  { id: 'w13', type: 'Cabernet Sauvignon', style: 'bordeaux', color: '#937f92', name: 'Columbia Cabernet', year: '2020', maker: 'Coyote Bluff, Washington', home: 'rye', n: 6, from: 2024, by: 2031, rate: 3, notes: '', paid: 38, bought: 'October 2025' },
  { id: 'w14', type: 'Cabernet Sauvignon', style: 'bordeaux', color: '#937f92', name: 'Coonawarra Cabernet', year: '2019', maker: 'Red Gum Lane, Australia', home: 'aspen', n: 5, from: 2024, by: 2033, rate: 4, notes: '', paid: 46, bought: 'October 2025' },
  { id: 'w15', type: 'Pinot Noir', style: 'burgundy', color: '#b48c96', name: 'Volnay', year: '2018', maker: 'Domaine Lessard, Burgundy', home: 'rye', n: 3, from: 2024, by: 2032, rate: 4, notes: '', paid: 92, bought: 'October 2025' },
  { id: 'w16', type: 'Chardonnay', style: 'burgundy', color: '#cdcf9d', name: 'Sonoma Chardonnay', year: '2022', maker: 'Fogline, Sonoma', home: 'rye', n: 4, from: 2024, by: 2028, rate: 4, notes: '', paid: 44, bought: 'October 2025' },
  { id: 'w17', type: 'Sauvignon Blanc', style: 'burgundy', color: '#cdcf9d', name: 'Marlborough Sauvignon', year: '2025', maker: 'Tern Bay, New Zealand', home: 'rye', n: 3, from: 2024, by: 2027, rate: 0, notes: '', paid: 22, bought: 'October 2025' },
  { id: 's1', spirit: true, type: 'Single malt Scotch', style: 'malt', color: '#d3a572', name: 'Glen Arrow', year: '18 year', maker: 'Glen Arrow, Speyside', home: 'rye', n: 2, level: 0.5, from: 0, by: 0, rate: 5, notes: 'Dried fruit and honey. A few drops of water opens it up.', paid: 165, bought: 'A gift, 2024' },
  { id: 's2', spirit: true, type: 'Islay Scotch', style: 'flask', color: '#e4c283', name: 'Skerry Bay', year: '10 year', maker: 'Skerry Bay, Islay', home: 'rye', n: 1, level: 0.75, from: 0, by: 0, rate: 4, notes: 'Very smoky. For after dinner.', paid: 72, bought: 'May 2025' },
  { id: 's3', spirit: true, type: 'Japanese whisky', style: 'tallmalt', color: '#ecd9a4', name: 'Kazehara', year: '12 year', maker: 'Kazehara, Hokkaido', home: 'rye', n: 1, level: 1, from: 0, by: 0, rate: 0, notes: '', paid: 140, bought: 'November 2026' },
  { id: 's4', spirit: true, type: 'Bourbon', style: 'bourbon', color: '#c08862', name: 'Quarry Lane', year: '8 year', maker: 'Quarry Lane, Kentucky', home: 'aspen', n: 2, level: 0.25, from: 0, by: 0, rate: 4, notes: 'The one for old fashioneds.', paid: 58, bought: 'December 2025' },
  { id: 's5', spirit: true, type: 'Rye', style: 'bourbon', color: '#a3705c', name: 'Millrace', year: '6 year', maker: 'Millrace, Pennsylvania', home: 'city', n: 1, level: 0.75, from: 0, by: 0, rate: 3, notes: '', paid: 49, bought: 'June 2026' },
  { id: 's6', spirit: true, type: 'Irish whiskey', style: 'tallmalt', color: '#d9ad72', name: 'Ballydoon', year: '', maker: 'Ballydoon, County Cork', home: 'palm', n: 1, level: 0.5, from: 0, by: 0, rate: 4, notes: 'Easy, good over ice.', paid: 44, bought: 'April 2026' },
];
const LOG = [
  { wine: 's1', home: 'rye', date: '2026-12-25', rate: 5, notes: 'By the fire after dinner. Opened up with two drops of water.', people: 'James' },
  { wine: 'w1', home: 'rye', date: '2026-12-24', rate: 5, notes: 'Christmas Eve. Silky after two hours, everyone asked about it.', people: 'The whole family' },
  { wine: 'w4', home: 'rye', date: '2026-11-26', rate: 3, notes: 'Fine with the oysters, thin by the turkey.', people: 'The Hales' },
  { wine: 'w6', home: 'palm', date: '2026-12-06', rate: 4, notes: 'Lunch by the pool. Cold and easy.', people: '' },
  { wine: 'w9', home: 'aspen', date: '2026-03-14', rate: 4, notes: 'Last bottle. Leather and cherries, even better the second night.', people: 'Erik and Paula' },
];
const HAVE = { rye: [9, 20, 31, 2, 1, 5, 10, 36, 1, 12], palm: [2, 6, 22, 1, 2, 4, 9, 40, 3, 14], aspen: [4, 5, 36, 3, 0, 6, 3, 12, 2, 16], city: [6, 14, 28, 2, 1, 3, 8, 24, 2, 9] };
const PEOPLE = [
  { id: 'marisol', name: 'Marisol Vega', trade: 'Cleaning', role: 'Housekeeper', homes: ['rye', 'city'], phone: '(914) 555-0142', task: 'Full clean', access: 'Has her own key', pay: '$45 an hour, paid Fridays', ins: 'Covered by household policy', note: 'Prefers texts. Off the first week of August.' },
  { id: 'ines', name: 'Ines Duarte', trade: 'Cleaning', role: 'Cleaner and house manager', homes: ['palm'], phone: '(561) 555-0118', task: 'Clean and air out', access: 'Has her own key', pay: '$260 a visit', ins: 'Good through May 2027', note: 'Changes the linens the day before guests arrive.' },
  { id: 'paula', name: 'Paula Kemp', trade: 'Cleaning', role: 'Cleaner', homes: ['aspen'], phone: '(970) 555-0165', task: 'Check the house and dust', access: 'Lockbox at the mudroom door', pay: '$180 a visit', ins: 'Good through September 2027', note: 'Sends photos after every visit when the house is empty.' },
  { id: 'greenline', name: 'Tom Reyes', trade: 'Landscaping', role: 'Greenline Landscaping', homes: ['rye'], phone: '(914) 555-0177', task: 'Winter cleanup and hedges', access: 'Side gate, call on arrival', pay: '$1,150 a month', ins: 'Expired November 30', bad: true, note: 'Crew of three. Keep the dog inside while they work.' },
  { id: 'palmcourt', name: 'Dana Ortiz', trade: 'Landscaping', role: 'Palm Court Gardens', homes: ['palm'], phone: '(561) 555-0131', task: 'Mow, trim and check sprinklers', access: 'Service gate', pay: '$900 a month', ins: 'Good through April 2027', note: 'Trims the palms every November.' },
  { id: 'pool', name: 'Chris Hall', trade: 'Pool and snow', role: 'Blue Tile Pools', homes: ['palm'], phone: '(561) 555-0109', task: 'Pool service', access: 'Service gate', pay: '$220 a month', ins: 'Good through February 2027', note: 'Text him the day before a party.' },
  { id: 'snow', name: 'Erik Lund', trade: 'Pool and snow', role: 'Summit Snow Clearing', homes: ['aspen'], phone: '(970) 555-0193', task: 'Clear the drive and roof', access: 'No access needed', pay: '$140 a visit', ins: 'Good through October 2027', note: 'Comes by himself after 3 inches.' },
  { id: 'frank', name: 'Frank Doyle', trade: 'Repairs', role: 'Plumber and handyman', homes: ['rye', 'city'], phone: '(914) 555-0126', task: 'Boiler check', access: 'Meets Marisol at the house', pay: '$120 an hour', ins: 'Good through June 2027', note: 'Knows the old boiler in Rye.' },
];
export const TEMPLATES = [
  { id: 'open', group: 'Arrivals and departures', name: 'Open the house', parts: [['Before anyone arrives', ['Turn the heat or air to the family’s setting', 'Run every tap for two minutes', 'Check for leaks under sinks', 'Test lights, locks and the alarm']], ['Bedrooms and baths', ['Make the beds with fresh linens', 'Put out towels and robes', 'Stock toiletries']], ['Kitchen', ['Clear out the refrigerator', 'Stock groceries from the family’s favorites', 'Chill water, wine and mixers']], ['Finishing touches', ['Fresh flowers in the hall and kitchen', 'Wash and fuel the cars']]] },
  { id: 'close', group: 'Arrivals and departures', name: 'Close the house', parts: [['Kitchen', ['Empty the refrigerator and take out trash', 'Run and empty the dishwasher', 'Shut off the ice maker']], ['Whole house', ['Strip beds and start laundry', 'Set the heat or air to away', 'Shut off the main water', 'Close shades on the sunny side']], ['Valuables', ['Put jewelry in the safe and check it off', 'Put cars on battery chargers']], ['On the way out', ['Hold mail and deliveries', 'Set the alarm and lock up', 'Text the family that it’s done']]] },
  { id: 'guests', group: 'Arrivals and departures', name: 'Guests to stay', parts: [['Ahead of time', ['Ask about allergies and arrival time', 'Book a clean for the day before']], ['Guest rooms', ['Fresh linens and extra blankets', 'Wi-Fi card, water and chargers', 'Empty drawers and hangers']], ['When they leave', ['Check for things left behind', 'Strip the beds']]] },
  { id: 'weekly', group: 'Cleaning', name: 'Weekly housekeeping', parts: [['Kitchen', ['Wipe counters and appliances', 'Clean inside the microwave', 'Mop the floor']], ['Living areas', ['Dust from top to bottom', 'Vacuum rugs and upholstery', 'Water the plants']], ['Bedrooms and baths', ['Change the linens', 'Scrub showers and tubs', 'Restock paper goods']]] },
  { id: 'deep', group: 'Cleaning', name: 'Deep clean', parts: [['Every room', ['Move furniture and vacuum beneath', 'Wash baseboards and doors', 'Clean light fixtures']], ['Kitchen', ['Clean the oven and hood filter', 'Pull out and clean behind the refrigerator']], ['Fabrics', ['Send curtains out', 'Rotate the mattresses']]] },
  { id: 'monthly', group: 'Upkeep', name: 'Monthly house check', parts: [['Safety', ['Test smoke and carbon monoxide alarms', 'Check fire extinguishers', 'Test the generator']], ['Systems', ['Change air filters', 'Look for leaks around the water heater', 'Pour water down unused drains']], ['Garage', ['Start and drive each car', 'Check tire pressure']]] },
  { id: 'winter', group: 'Upkeep', name: 'Get ready for winter', parts: [['Outside', ['Drain and shut off outdoor taps', 'Clear the gutters', 'Cover the patio furniture']], ['Inside', ['Service the boiler', 'Check weather stripping', 'Hold empty rooms at 55 degrees']], ['Snow', ['Confirm the snow crew', 'Stock ice melt and shovels']]] },
  { id: 'storm', group: 'Upkeep', name: 'Storm coming', parts: [['Outside', ['Close the storm shutters', 'Bring in furniture and plants']], ['Inside', ['Move art away from windows', 'Charge flashlights and radios', 'Fill the generator']], ['After', ['Photograph any damage', 'Call the insurer if needed']]] },
];
export const fromTemplate = (t, ticks) => { let n = 0; return t.parts.flatMap(([g, l]) => l.map(x => ({ g, t: x, done: n++ < ticks }))); };
const T_ = id => TEMPLATES.find(t => t.id === id);
const BLANK = {
  family: [['Food', ['Loves', 'Avoids', 'Allergies']], ['Comfort', ['Room temperature', 'Bedding', 'Morning drink']], ['Sizes', ['Clothing', 'Shoes']], ['Travel', ['Seat', 'Frequent flyer', 'Passport']], ['Contact', ['Phone', 'Emergency contact', 'Notes']]],
  staff: [['Job', ['Status', 'Started', 'Hours', 'Pay', 'Time off']], ['Access', ['Getting in', 'Alarm code']], ['Documents', ['Contract', 'Confidentiality', 'Insurance']], ['Good to know', ['Phone', 'Emergency contact', 'Birthday', 'Allergies', 'Notes']]],
  vendor: [['Details', ['Phone', 'Getting in', 'Pay', 'Insurance', 'Notes']]],
};
export const profile = (group, d) => BLANK[group].map(([name, keys]) => [name, keys.map(k => [k, d[k] || ''])]);
const MORE = {
  marisol: { Status: 'Full-time', Started: 'March 2019', Hours: 'Monday, Wednesday and Saturday', 'Time off': '9 days left this year', 'Alarm code': 'Her own, in your vault', Contract: 'Signed, renews March 2027', Confidentiality: 'Signed March 2019', 'Emergency contact': 'Luis Vega, husband, (914) 555-0143', Birthday: 'June 4', Allergies: 'Bleach-based cleaners' },
  ines: { Status: 'Part-time, year-round', Started: 'October 2021', Hours: 'Thursdays, and before every arrival', 'Time off': '4 days left this year', 'Alarm code': 'Her own, in your vault', Contract: 'Signed, renews October 2027', Confidentiality: 'Signed October 2021', 'Emergency contact': 'Rosa Duarte, sister, (561) 555-0119', Birthday: 'February 17' },
  paula: { Status: 'Part-time, winter and summer', Started: 'December 2022', Hours: 'Mondays while the house is empty', 'Time off': 'Away April 1 to 15', 'Alarm code': 'Shared with the snow crew', Contract: 'Signed, renews December 2027', Confidentiality: 'Not signed yet', 'Emergency contact': 'Ben Kemp, brother, (970) 555-0166', Birthday: 'September 30' },
};
const old = p => ({ Phone: p.phone, 'Getting in': p.access, Pay: p.pay, Insurance: p.ins, Notes: p.note });
const FOLKS = [
  { id: 'claire', group: 'family', name: 'Claire Whitman', role: 'Owner', at: 'rye', homes: [], sections: profile('family', { Loves: 'Grilled fish, bitter greens, dark chocolate', Avoids: 'Red meat', Allergies: 'Shellfish', 'Room temperature': '67 degrees at night', Bedding: 'Linen sheets, two firm pillows', 'Morning drink': 'Oat milk cortado at 6:30', Clothing: 'US 6, medium tops', Shoes: '8', Seat: 'Aisle, near the front', 'Frequent flyer': 'Number in your vault', Passport: 'Expires August 2029, copy in your vault', Phone: '(914) 555-0101', 'Emergency contact': 'James Whitman', Notes: 'Flowers: white only, no lilies because of the dog.' }) },
  { id: 'james', group: 'family', name: 'James Whitman', role: 'Owner', at: 'rye', homes: [], sections: profile('family', { Loves: 'Short ribs, Barolo, anything spicy', Avoids: 'Mushrooms', 'Room temperature': '66 degrees', Bedding: 'Down duvet, one soft pillow', 'Morning drink': 'Black coffee, large', Clothing: '42 regular, 34 by 32', Shoes: '11', Seat: 'Window', 'Frequent flyer': 'Number in your vault', Passport: 'Expires March 2027, renew soon', Phone: '(914) 555-0102', 'Emergency contact': 'Claire Whitman', Notes: 'Likes the newspaper on the kitchen table.' }) },
  { id: 'sophie', group: 'family', name: 'Sophie Whitman', role: 'Daughter', at: 'rye', homes: [], sections: profile('family', { Loves: 'Pasta, berries, ramen', Avoids: 'Olives', Allergies: 'Tree nuts', 'Room temperature': '68 degrees', Bedding: 'Weighted blanket', 'Morning drink': 'Orange juice', Seat: 'With family', 'Emergency contact': 'Claire Whitman', Notes: 'Allergy medicine is in the kitchen drawer at every home.' }) },
  { id: 'leo', group: 'family', name: 'Leo Whitman', role: 'Son', at: 'rye', homes: [], sections: profile('family', { Loves: 'Tacos, apples, pancakes', Avoids: 'Fish', 'Room temperature': '68 degrees', Bedding: 'Night light on', 'Morning drink': 'Milk', Seat: 'With family', 'Emergency contact': 'Claire Whitman' }) },
  { id: 'biscuit', group: 'family', name: 'Biscuit', role: 'Family dog', pet: true, at: 'rye', homes: [], sections: [['Care', [['Food', 'One cup, morning and evening'], ['Never', 'Lilies, grapes or chocolate'], ['Walks', '7 am, noon and 6 pm'], ['Vet', 'Rye Animal Clinic, (914) 555-0188'], ['Travel', 'Crate and blanket in the mudroom'], ['Notes', 'Nervous around the landscapers.']]]] },
  ...PEOPLE.map(p => ({ ...p, group: MORE[p.id] ? 'staff' : 'vendor', sections: profile(MORE[p.id] ? 'staff' : 'vendor', { ...old(p), ...MORE[p.id] }) })),
];
/* A fresh copy of all of it. day('2026-12-29') means "three days from the day the samples were made". */
export function samples() {
  const day = iso => plus(TODAY(), gap('2026-12-26', iso));
  const LISTS = [
    { id: 'l1', name: 'Weekly housekeeping', home: 'rye', who: 'marisol', helpers: [], coming: [], due: day('2026-12-26'), rep: 'Weekly', items: fromTemplate(T_('weekly'), 6) },
    { id: 't1', name: 'Renew the cart’s registration', home: 'palm', who: 'ines', helpers: [], coming: [], due: day('2026-12-22'), rep: 'Once', high: true, thing: ['cars', 'c4'], note: 'It ran out December 1. The form is in the glove box.', items: [], talk: [{ who: 'ines', on: day('2026-12-22'), text: 'The office is closed until the 28th. I’ll go first thing.' }] },
    { id: 't2', name: 'Get Greenline’s new insurance certificate', home: 'rye', who: 'marisol', helpers: ['greenline'], coming: [], due: day('2026-12-28'), rep: 'Once', high: true, note: 'No work on the property until it’s in.', items: [] },
    { id: 't3', name: 'Look at the boiler pressure', home: 'rye', who: 'frank', helpers: ['marisol'], coming: [], due: day('2026-12-29'), rep: 'Once', note: 'It drops overnight.', items: [{ g: 'Steps', t: 'Bleed the radiators upstairs', done: false, who: 'frank' }, { g: 'Steps', t: 'Clear boxes away from the boiler', done: true, who: 'marisol' }, { g: 'Steps', t: 'Write the reading on the tag', done: false, who: 'frank' }] },
    { id: 'l2', name: 'Get ready for winter', home: 'aspen', who: 'paula', helpers: ['snow'], coming: [], due: day('2026-12-29'), rep: 'Yearly', items: fromTemplate(T_('winter'), 5).map(x => x.g === 'Snow' ? { ...x, who: 'snow' } : x) },
    { id: 't4', name: 'Dust the frames and check the lights', home: 'rye', who: 'marisol', helpers: [], coming: [], due: day('2026-12-31'), rep: 'Monthly', thing: ['art', 'boating'], items: [] },
    { id: 'l4', name: 'Open the house', home: 'city', who: 'marisol', helpers: ['frank'], coming: ['claire', 'james'], due: day('2027-01-03'), rep: 'Once', remind: 'Day before', items: fromTemplate(T_('open'), 0).map((x, i) => i === 1 || i === 2 ? { ...x, who: 'frank' } : x), talk: [{ who: 'claire', on: day('2026-12-25'), text: 'White flowers in the hall, please. No lilies.' }] },
    { id: 'l3', name: 'Close the house', home: 'rye', who: 'marisol', helpers: ['paula'], coming: [], due: day('2027-01-03'), rep: 'Once', items: fromTemplate(T_('close'), 0) },
    { id: 'l5', name: 'Guests to stay', home: 'palm', who: 'ines', helpers: ['pool'], coming: [], due: day('2027-01-07'), rep: 'Once', items: fromTemplate(T_('guests'), 2) },
    { id: 't5', name: 'Take down the outdoor lights', home: 'rye', who: 'greenline', helpers: [], coming: [], due: day('2026-12-21'), rep: 'Once', items: [], done: true, doneOn: day('2026-12-21') },
  ];
  const week = (d, at, end, who, home, rep) => ({ id: `v${d}${who}`, date: plus(TODAY(), d), at, end, who, home, rep });
  return structuredClone({
    homes: HOMES, cars: CARS, jewels: JEWELS, art: ART, wines: WINES, log: LOG, people: FOLKS, templates: TEMPLATES, lists: LISTS, prefs: {},
    stock: Object.fromEntries(Object.entries(HAVE).map(([h, l]) => [h, USUAL.map(([name, keep], i) => ({ name, keep, have: l[i] }))])),
    trips: [['2027-01-03', 'rye', 'out', 'Family'], ['2027-01-04', 'city', 'in', 'Claire and James'], ['2027-01-08', 'palm', 'in', 'Guests'], ['2027-02-12', 'aspen', 'in', 'Family']].map(([d, home, way, who], i) => ({ id: 'trip' + i, date: day(d), home, way, who })),
    visits: [week(0, '08:00', '12:00', 'palmcourt', 'palm', 'Weekly'), week(0, '09:00', '13:00', 'marisol', 'rye', 'Weekly'), week(0, '10:30', '11:30', 'snow', 'aspen', 'Once'), week(2, '08:00', '11:00', 'greenline', 'rye', 'Weekly'), week(2, '10:00', '14:00', 'marisol', 'city', 'Weekly'), week(3, '09:30', '10:30', 'pool', 'palm', 'Weekly'), week(3, '13:00', '14:30', 'frank', 'rye', 'Once'), week(4, '09:00', '13:00', 'marisol', 'rye', 'Weekly'), week(4, '11:00', '13:00', 'paula', 'aspen', '2 weeks'), week(5, '09:00', '14:00', 'ines', 'palm', 'Weekly')],
  });
}
