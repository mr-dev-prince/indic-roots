export const StateData = [
  {
    state: {
      name: "Madhya Pradesh",
      overview: {
        description:
          "Madhya Pradesh — often called the “Heart of India” — is known for its rich history, cultural diversity, dense forests, ancient temples, medieval forts, tribal heritage and wildlife. It offers a unique blend of heritage monuments, natural beauty (hills, rivers, forests), tribal culture and modern cities.",
        bestTimeToVisit: "October to March",
        images: [
          "https://images.unsplash.com/photo-1606298855672-3efb63017be8?fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2hhanVyYWhvfGVufDB8fDB8fHww&ixlib=rb-4.1.0&q=60&w=3000",
          "https://www.pugdundeesafaris.com/assets/img/BANDHAVGARH-Home-Page.jpg",
          "https://upload.wikimedia.org/wikipedia/commons/1/15/Gwalior_Fort_front.jpg",
        ],
      },
      food: [
        {
          name: "Dal Bafla",
          type: "Traditional",
          description:
            "Wheat-dough dumplings boiled and baked, served with spicy lentil curry and a generous amount of ghee — a signature MP meal.",
          image:
            "https://www.pugdundeesafaris.com/blog/wp-content/uploads/2019/03/Daal-Bafla-Recipie.jpeg",
          region: "Malwa / Bhopal region",
        },
        {
          name: "Bhutte ka Kees",
          type: "Street Food / Snack",
          description:
            "Grated corn cooked with milk, spices and ghee — a favourite snack especially around Indore and Malwa.",
          image:
            "https://x9s2d6a3.delivery.rocketcdn.me/wp-content/uploads/2021/04/Bhutte-ka-kees-_1200x1200.jpg",
          region: "Indore / Malwa",
        },
        {
          name: "Poha + Jalebi",
          type: "Breakfast / Light Meal",
          description:
            "Flattened-rice poha (light savoury) paired with sweet jalebi — a classic breakfast in many MP cities (especially Indore).",
          image:
            "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcTKtTfxtE6fzjgwBV1rnlIfb6A5LSZVw-pargAUHHlNytG96P_uJBQQ2zQbghPS7mKfvCKyCVs6ai-21XQ9Gk7LdzFXDdw7ors1uHglaW8CXwsGbRM",
          region: "Indore / Malwa",
        },
      ],
      clothing: [
        {
          name: "Tribal Handloom Saree / Textile",
          type: "Traditional / Everyday / Cultural",
          description:
            "Handloom textiles and fabrics woven by tribal artisans — reflecting the tribal art traditions of MP’s forested and rural regions.",
          image:
            "https://b1663402.smushcdn.com/1663402/wp-content/uploads/2021/07/Tree-of-life.jpg?lossy=2&strip=1&webp=1",
        },
      ],
      dance: [
        {
          name: "Folk / Tribal Dance",
          type: "Folk / Tribal",
          description:
            "Various folk-and-tribal dances from MP’s diverse tribal & rural communities — often showcased during festivals and cultural events.",
          image:
            "https://www.namasteindiatrip.org/wp-content/uploads/2022/10/Karma-Dance.jpg",
        },
      ],
      music: [
        {
          name: "Folk Music & Tribal Songs",
          type: "Folk / Tribal",
          description:
            "Traditional folk and tribal music — often vocal, accompanied by local instruments, reflecting MP’s cultural variety.",
          image:
            "https://static.toiimg.com/thumb/msid-94014429,width-1280,height-720,resizemode-4/94014429.jpg",
        },
      ],
      festivals: [
        {
          name: "Khajuraho Dance Festival",
          month: "February",
          description:
            "A week-long festival of classical Indian dance, held in the backdrop of the UNESCO-heritage temples of Khajuraho.",
          image:
            "https://seekerinme.com/wp-content/uploads/2025/03/IMG-20250220-WA0044-1024x768.jpg",
          rituals:
            "Classical dance performances at night under the open sky; cultural gatherings, music and light shows.",
        },
        {
          name: "Lokrang Samaroh",
          month: "January",
          description:
            "A cultural-arts festival in Bhopal showcasing folk & tribal dances, music, art and handicrafts — celebrating the tribal heritage and folk traditions of MP.",
          image:
            "https://www.specialholidays.com/blog/wp-content/uploads/2021/05/Lokrang-Festival-Madhya-Pradesh.jpg",
          rituals:
            "Folk dance & music performances, handicraft exhibitions, traditional art displays.",
        },
        {
          name: "Tansen Music Festival",
          month: "December",
          description:
            "A classical music festival held in Gwalior, in honour of legendary musician Tansen — draws artists and music lovers from across India.",
          image:
            "https://upload.wikimedia.org/wikipedia/commons/9/9a/Tansen_Samaroha.jpeg",
          rituals:
            "Vocal and instrumental classical performances, tribute concerts.",
        },
      ],
      attractions: [
        {
          name: "Khajuraho Group of Monuments",
          type: "Historical / Heritage",
          location: "Chhatarpur district",
          description:
            "World-heritage temples famed for intricate medieval Hindu and Jain sculptural art and architecture.",
          image:
            "https://upload.wikimedia.org/wikipedia/commons/e/e7/1_Khajuraho.jpg",
          nearbyAirport: {
            name: "Khajuraho Airport",
            distanceKm: 5,
          },
          nearbyStation: {
            name: "Khajuraho Railway Station",
            distanceKm: 2,
          },
          entryFee: "Varies (temple fee for foreign/domestic visitors)",
          timings: "Sunrise to sunset",
          bestSeason: "October to March",
          activities: [
            "Guided tour",
            "Photography",
            "Attend Night-Light & Sound show",
          ],
        },
        {
          name: "Bandhavgarh National Park",
          type: "Nature / Wildlife",
          location: "Umaria district",
          description:
            "One of India’s premier tiger reserves — dense forests, wildlife safari, jungle-camp experience, rich flora & fauna.",
          image:
            "https://www.naturesafariindia.com/wp-content/uploads/2021/07/Kanha-Bandhavgarh.jpg",
          nearbyAirport: {
            name: "Jabalpur Airport",
            distanceKm: 140,
          },
          nearbyStation: {
            name: "Umaria Railway Station",
            distanceKm: 20,
          },
          entryFee: "Park-entry + safari fees (varies seasonally)",
          timings: "Morning & evening safari slots",
          bestSeason: "October to June",
          activities: [
            "Safari / Wildlife spotting",
            "Bird-watching",
            "Photography",
            "Nature walks",
          ],
        },
        {
          name: "Gwalior Fort",
          type: "Historical / Fort",
          location: "Gwalior city",
          description:
            "A massive hill-fort with palaces, monuments and panoramic city-views — iconic medieval architecture and historical significance.",
          image:
            "https://upload.wikimedia.org/wikipedia/commons/1/15/Gwalior_Fort_front.jpg",
          nearbyAirport: {
            name: "Gwalior Airport",
            distanceKm: 8,
          },
          nearbyStation: {
            name: "Gwalior Railway Station",
            distanceKm: 5,
          },
          entryFee: "Nominal heritage-site fee",
          timings: "9 AM to 6 PM",
          bestSeason: "October to March",
          activities: [
            "Guided visit",
            "City-view photography",
            "Explore palaces and temples inside fort",
          ],
        },
      ],
      adventure: [
        {
          type: "Wildlife Safari / Jungle Trekking",
          location: "Bandhavgarh / Satpura / Kanha regions",
          description:
            "Trekking and guided safari through forests and hills, wildlife spotting (tigers, deer, birds), nature experience.",
          image:
            "https://growbilliontrees.com/cdn/shop/files/Grow-billion-trees-home-slide-1_8a913242-e8b2-47fb-acab-e4a6c9beda8c.jpg?v=1688202042&width=1500",
        },
      ],
      shopping: [
        {
          name: "Tribal Handicrafts & Handloom Textiles",
          location: "Local markets across tribal belt / heritage towns",
          description:
            "Traditional handmade items, tribal art, fabrics, woodwork and crafts — unique souvenirs reflecting MP’s culture.",
          image:
            "https://static.india.com/wp-content/uploads/2024/09/Rajwada.jpg?h=800&impolicy=Medium_Widthonly&w=400",
        },
      ],
      accommodation: [
        {
          name: "Heritage- & Eco-Lodges / Forest Resorts",
          location: "Near National Parks or Heritage towns",
          type: "Heritage / Eco / Wildlife Resort",
          description:
            "Stay options ranging from heritage hotels, forest lodges, to eco-resorts — offering local food, cultural ambiance & easy access to tourist spots.",
          image:
            "https://www.denwabackwaterescape.com/resorts-in-satpura-lp/assets/img/Denwa-Home-Page.jpg",
        },
      ],
      travelTips: {
        transport:
          "MP has good rail, road and domestic-airport connectivity. For remote heritage or forest areas, use local taxis or guided tour-operators; internal travel by bus or train works too.",
        safety:
          "Carry ID; in forest/wildlife areas follow park rules, avoid littering, stay alert on safari. In cities avoid isolated areas at night.",
        cultureTips:
          "Respect local tribal and rural customs, dress modestly when visiting temples or rural areas, ask permission before photographing people/tribal art.",
      },
      "interesting facts": {
        fact1:
          "Madhya Pradesh is home to several UNESCO World-Heritage Sites including the Khajuraho Temples and the ancient Bhimbetka Rock Shelters.",
        fact2:
          "The forests of Madhya Pradesh — part of the Vindhya, Satpura and Maikal ranges — are home to tigers, deer and the rare swamp-deer (barasingha).",
        fact3:
          "Madhya Pradesh cuisine blends tribal, Malwa, Mughal and rural traditions — from street-food corn dishes to royal meat curries.",
      },
    },
  },
  {
    state: {
      name: "Rajasthan",
      backgroudndImage:
        "https://static.vecteezy.com/system/resources/thumbnails/040/519/151/small/rajasthan-fort-with-cultural-man-and-camel-collage-design-with-decorative-element-vector.jpg",
      overview: {
        description:
          "Rajasthan is known for its royal heritage, majestic forts and palaces, vibrant culture, desert landscapes, and centuries-old traditions. It features a mix of historical cities, golden sands, lakes, wildlife, and rich folk art.",
        bestTimeToVisit: "October to March",
        images: [
          "https://media1.thrillophilia.com/filestore/qv9fszz1znfc6b57tahgg661o763_shutterstock_1267359385.jpg",
          "https://s7ap1.scene7.com/is/image/incredibleindia/mehrangarh-fort-jodhpur-rajasthan-hero",
          "https://upload.wikimedia.org/wikipedia/commons/4/41/East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg",
        ],
      },

      food: [
        {
          name: "Dal Baati Churma",
          type: "Traditional",
          description:
            "A signature Rajasthani dish consisting of baked wheat balls served with lentils and sweet churma.",
          image:
            "https://www.mygingergarlickitchen.com/wp-content/rich-markup-images/1x1/1x1-dal-baati-churma.jpg",
          region: "Statewide",
        },
        {
          name: "Pyaaz Kachori",
          type: "Street Food",
          description:
            "A crispy, deep-fried pastry filled with a spicy onion mixture, usually served with tamarind and mint chutney.",
          image:
            "https://static.toiimg.com/thumb/59606392.cms?height=800&imgsize=319995&width=800",
          region: "Jodhpur / Jaipur",
        },
      ],

      clothing: [
        {
          name: "Traditional Rajasthani Attire",
          type: "Festive",
          description:
            "Includes colourful ghagras, odhnis, turbans, bandhani prints, mirror work fabrics, and intricate embroidery.",
          image: "https://example.com/images/rajasthani_attire.jpg",
        },
      ],

      dance: [
        {
          name: "Ghoomar",
          type: "Folk",
          description:
            "A graceful, traditional dance performed by women during festivals and special occasions.",
          image:
            "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Ghoomar_dancers_%28Rajasthan%2C_India%2C_2023%29.jpg/1200px-Ghoomar_dancers_%28Rajasthan%2C_India%2C_2023%29.jpg",
        },
        {
          name: "Kalbeliya",
          type: "Folk",
          description:
            "A fast-paced, energetic dance performed by the Kalbeliya tribe, known for its snake-like movements.",
          image: "https://imkiran.com/wp-content/uploads/2015/10/IMG_5805.jpg",
        },
      ],

      music: [
        {
          name: "Rajasthani Folk Music",
          type: "Folk",
          description:
            "Features traditional instruments like the sarangi, kamayacha, algoza, and dholak, often telling stories of valour and love.",
          image:
            "https://www.aramcoworld.com/-/media/aramco-world/articles/2023/rajasthan-s-folk-musicians-find-new-ways-to-play-images/image-20.jpg",
        },
      ],

      festivals: [
        {
          name: "Pushkar Camel Fair",
          month: "October–November",
          description:
            "A vibrant cultural fair featuring camel trading, folk performances, competitions, and religious rituals at Pushkar Lake.",
          image:
            "https://www.shikhar.com/blog/wp-content/uploads/2021/03/pushkar-fair.jpg",
          rituals: "Camel trading, holy dip in Pushkar Lake, folk shows",
        },
        {
          name: "Gangaur Festival",
          month: "March–April",
          description:
            "A festival dedicated to Goddess Gauri, celebrated by women for prosperity and marital bliss.",
          image:
            "https://upload.wikimedia.org/wikipedia/commons/c/c7/Gangore_Nritya_Malwa_India.jpg",
          rituals: "Processions, fasting, traditional songs",
        },
      ],

      attractions: [
        {
          name: "Amer Fort",
          type: "Historical",
          location: "Jaipur",
          description:
            "A majestic fort known for its artistic Hindu architecture, mirror work, and elephant rides.",
          image:
            "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcStCGGbPmnyxPx-07cvVt85XvjAsG9XfBBrq0UvM8JYawebWjqsOo2LYM1uuGQJzH3b222hkRhNPDFDl6PVdx_tivDbNYwK4ljL0Z-J3HIkiIIlGpo",
          nearbyAirport: {
            name: "Jaipur International Airport",
            distanceKm: 22,
          },
          nearbyStation: {
            name: "Jaipur Junction",
            distanceKm: 13,
          },
          entryFee: "₹100 (Indians), ₹500 (Foreigners)",
          timings: "8 AM to 5:30 PM",
          bestSeason: "Winter",
          activities: ["Light & Sound Show", "Elephant Ride", "Photography"],
        },

        {
          name: "Mehrangarh Fort",
          type: "Historical",
          location: "Jodhpur",
          description:
            "One of India’s largest and most spectacular forts, offering panoramic views of the Blue City.",
          image:
            "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRIfeoPItmgzLTWGSZVw6HDlB08ZhXkX5aAkwTPG62fsfUKOQ5gvNPOgaSuwOTpzBNkFDe6ERNxn1RJoqc9uqtevPUEChaEKvBFVth3w-JoMyVqbyE",
          nearbyAirport: {
            name: "Jodhpur Airport",
            distanceKm: 6,
          },
          nearbyStation: {
            name: "Jodhpur Junction",
            distanceKm: 3,
          },
          entryFee: "₹200 (Indians), ₹600 (Foreigners)",
          timings: "9 AM to 5 PM",
          bestSeason: "Winter",
          activities: ["Zipline", "Museum Tour", "Photography"],
        },

        {
          name: "City Palace Udaipur",
          type: "Historical / Cultural",
          location: "Udaipur",
          description:
            "A grand palace complex on Lake Pichola known for its architecture, museums, and scenic beauty.",
          image:
            "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQk8AmUrmHo-okXapbwadklUaPBatKVqgHTP3K4nWvmsYzj6YckDb-vnhe7LZaw1rS0ELjwIMzBwZ7_ommF_t_4vLmdb4tQmwc0H1UqhJ3k0fEru3I",
          nearbyAirport: {
            name: "Maharana Pratap Airport",
            distanceKm: 23,
          },
          nearbyStation: {
            name: "Udaipur City",
            distanceKm: 3,
          },
          entryFee: "₹300 (Indians), ₹700 (Foreigners)",
          timings: "9:30 AM to 5:30 PM",
          bestSeason: "Winter",
          activities: ["Boat Ride", "Museum Tour", "Photography"],
        },
      ],

      adventure: [
        {
          type: "Desert Safari",
          location: "Jaisalmer",
          description:
            "Camel and jeep safaris across the Thar Desert with options for dune camping and cultural shows.",
          image:
            "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTg4zbWwVhqSNQQ_9-rgHSZK5PcFElWNueygz4E9kmux2sp8nb1LPp0Sm03-9CuaBIhehGQYP0OQIR0eJk8Gs6dB4gTqGSn1EKWHhfsUy6xXrMdcOw",
        },
      ],

      shopping: [
        {
          name: "Handicrafts & Bandhani",
          location: "Jaipur, Jodhpur, Udaipur Markets",
          description:
            "Famous for bandhani textiles, pottery, jewellery, leather goods, and miniature paintings.",
          image:
            "https://www.agoda.com/wp-content/uploads/2024/01/Featured-image-Colorful-indian-textile-Jaipur-India.jpg",
        },
      ],

      accommodation: [
        {
          name: "Umaid Bhawan Palace",
          location: "Jodhpur",
          type: "Heritage Hotel",
          description:
            "One of the world’s largest private residences, offering a royal luxury stay.",
          image:
            "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcShtDcQ5gKukyelUXxjiVQmqAMLmQT2Q5bXuJ6X3ozFAO4lKHFN3_v_pa2kOhhADnAbXeyFkr3zRfMlS5vDEoqhXTsfv89TWiZurX1OdETUXuw3lqI",
        },
      ],

      travelTips: {
        transport:
          "Local buses, trains, taxis, and jeep services are widely available. Camel safaris and rentals available in desert regions.",
        safety:
          "Carry water in desert areas, avoid isolated dunes at night, dress modestly in rural and temple regions.",
        cultureTips:
          "Seek permission before photographing locals, respect religious customs, remove footwear in temples.",
      },

      "interesting facts": {
        fact1:
          "Rajasthan is home to the Thar Desert, the 17th-largest desert in the world.",
        fact2:
          "Mehrangarh Fort in Jodhpur is one of the largest forts in India.",
        fact3:
          "Rajasthan’s folk dances like Ghoomar and Kalbeliya are internationally recognized.",
      },
    },
  },
];
