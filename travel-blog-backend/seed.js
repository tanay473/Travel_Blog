require('dotenv').config();

const mongoose = require('mongoose');
const Post = require('./src/models/Post');

const samplePosts = [
  {
    title: "Exploring the Backwaters of Alleppey",
    author: "Arjun Mehta",
    destination: "Alleppey, Kerala",
    category: "Adventure",
    experienceType: "Nature",

    excerpt:
      "Experience the peaceful backwaters of Kerala through traditional houseboats and lush green landscapes.",

    content: `
      <p>Alleppey is one of the most beautiful destinations in Kerala.
      Its interconnected canals, coconut trees and peaceful villages
      make it an unforgettable travel experience.</p>

      <p>We spent two days exploring the backwaters, enjoying
      traditional Kerala cuisine and watching sunsets from our
      houseboat.</p>
    `,

    imageUrl:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",

    tags: ["Kerala", "Backwaters", "Houseboat", "Nature"],

    nlpTags: ["Eco Tourism", "Nature Travel", "Waterways"],

    seoKeywords: [
      "Alleppey travel guide",
      "Kerala backwaters",
      "Houseboat experience Kerala"
    ],

    metaDescription:
      "Explore the beautiful backwaters and traditional houseboats of Alleppey, Kerala.",

    readingTime: 5,
    views: 340,
    likes: 85,
    nlpProcessed: true,

    uniqueFeatures: [
      "Traditional Houseboat Stay",
      "Sunset Backwater Cruise"
    ],

    authorSpent: {
      amount: 12500,
      currency: "INR"
    },

    communityExpenses: [
      {
        amount: 11000,
        currency: "INR",
        categoryBreakdown: {
          stay: 5000,
          food: 2500,
          transport: 3500
        }
      },
      {
        amount: 14000,
        currency: "INR",
        categoryBreakdown: {
          stay: 6500,
          food: 3000,
          transport: 4500
        }
      }
    ],

    exifData: {
      verified: false,
      gpsLocation: "Alleppey, Kerala",
      lat: 9.4981,
      lng: 76.3388,
      cameraModel: "Demo Camera"
    }
  },

  {
    title: "A Weekend Escape to the Mountains of Manali",
    author: "Riya Sharma",
    destination: "Manali, Himachal Pradesh",
    category: "Adventure",
    experienceType: "Nature",

    excerpt:
      "Discover snow-covered mountains, scenic valleys and peaceful mountain villages in Manali.",

    content: `
      <p>Manali offers breathtaking mountain scenery and
      unforgettable experiences for adventure lovers.</p>

      <p>We explored Solang Valley, enjoyed the mountain views
      and spent our evenings exploring the local markets.</p>
    `,

    imageUrl:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",

    tags: ["Manali", "Himachal", "Mountains", "Snow"],

    nlpTags: ["Mountain Tourism", "Adventure Travel"],

    seoKeywords: [
      "Manali travel guide",
      "Himachal Pradesh tourism",
      "Manali mountain trip"
    ],

    metaDescription:
      "Experience the mountains, valleys and adventure activities of Manali.",

    readingTime: 4,
    views: 520,
    likes: 130,
    nlpProcessed: true,

    uniqueFeatures: [
      "Solang Valley",
      "Mountain Viewpoints"
    ],

    authorSpent: {
      amount: 18000,
      currency: "INR"
    },

    communityExpenses: [
      {
        amount: 16500,
        currency: "INR",
        categoryBreakdown: {
          stay: 7000,
          food: 3500,
          transport: 6000
        }
      }
    ],

    exifData: {
      verified: false,
      gpsLocation: "Manali, Himachal Pradesh",
      lat: 32.2432,
      lng: 77.1892,
      cameraModel: "Demo Camera"
    }
  },

  {
    title: "Discovering the Architecture of Jaipur",
    author: "Kabir Singh",
    destination: "Jaipur, Rajasthan",
    category: "Culture & Heritage",
    experienceType: "General",

    excerpt:
      "Explore magnificent palaces, historic forts and colorful streets in the Pink City.",

    content: `
      <p>Jaipur is famous for its royal architecture,
      vibrant markets and rich cultural heritage.</p>

      <p>Our journey included visits to Amer Fort,
      Hawa Mahal and the beautiful City Palace.</p>
    `,

    imageUrl:
      "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1200&q=80",

    tags: ["Jaipur", "Rajasthan", "Architecture", "Heritage"],

    nlpTags: ["Cultural Tourism", "Historical Architecture"],

    seoKeywords: [
      "Jaipur travel guide",
      "Pink City Rajasthan",
      "Jaipur historical places"
    ],

    metaDescription:
      "Explore Jaipur's royal palaces, forts and cultural heritage.",

    readingTime: 6,
    views: 290,
    likes: 74,
    nlpProcessed: true,

    uniqueFeatures: [
      "Amer Fort",
      "Hawa Mahal"
    ],

    authorSpent: {
      amount: 9500,
      currency: "INR"
    },

    communityExpenses: [
      {
        amount: 11500,
        currency: "INR",
        categoryBreakdown: {
          stay: 5500,
          food: 2500,
          transport: 3500
        }
      },
      {
        amount: 13000,
        currency: "INR",
        categoryBreakdown: {
          stay: 6500,
          food: 3000,
          transport: 3500
        }
      }
    ],

    exifData: {
      verified: false,
      gpsLocation: "Jaipur, Rajasthan",
      lat: 26.9124,
      lng: 75.7873,
      cameraModel: "Demo Camera"
    }
  },

  {
    title: "The Beautiful Beaches of Bali",
    author: "Ananya Rao",
    destination: "Bali, Indonesia",
    category: "Luxury & Wellness",
    experienceType: "Stay",

    excerpt:
      "Experience tropical beaches, beautiful resorts and unforgettable sunsets in Bali.",

    content: `
      <p>Bali offers a beautiful combination of tropical
      landscapes, traditional culture and coastal experiences.</p>

      <p>We explored the beaches of Uluwatu and enjoyed
      peaceful mornings surrounded by tropical greenery.</p>
    `,

    imageUrl:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",

    tags: ["Bali", "Indonesia", "Beaches", "Tropical"],

    nlpTags: ["Beach Tourism", "Luxury Travel", "Island Stay"],

    seoKeywords: [
      "Bali travel guide",
      "Bali beach resorts",
      "Indonesia tourism"
    ],

    metaDescription:
      "Discover Bali's tropical beaches, beautiful resorts and island experiences.",

    readingTime: 5,
    views: 610,
    likes: 190,
    nlpProcessed: true,

    uniqueFeatures: [
      "Uluwatu Beach",
      "Tropical Resort Experience"
    ],

    authorSpent: {
      amount: 45000,
      currency: "INR"
    },

    communityExpenses: [
      {
        amount: 42000,
        currency: "INR",
        categoryBreakdown: {
          stay: 22000,
          food: 8000,
          transport: 12000
        }
      }
    ],

    exifData: {
      verified: false,
      gpsLocation: "Bali, Indonesia",
      lat: -8.4095,
      lng: 115.1889,
      cameraModel: "Demo Camera"
    }
  },

  {
    title: "A Culinary Journey Through Tokyo",
    author: "Dev Patel",
    destination: "Tokyo, Japan",
    category: "Food & Culinary",
    experienceType: "Cuisine",

    excerpt:
      "Discover authentic Japanese food, traditional markets and hidden ramen restaurants.",

    content: `
      <p>Tokyo is a paradise for food enthusiasts.
      From traditional sushi restaurants to small ramen shops,
      every neighborhood offers something unique.</p>

      <p>We explored local food markets and experienced
      traditional Japanese dining.</p>
    `,

    imageUrl:
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80",

    tags: ["Tokyo", "Japan", "Food", "Ramen"],

    nlpTags: ["Japanese Cuisine", "Food Tourism"],

    seoKeywords: [
      "Tokyo food guide",
      "Japanese street food",
      "Tokyo culinary experience"
    ],

    metaDescription:
      "Explore Tokyo's traditional markets, ramen restaurants and Japanese cuisine.",

    readingTime: 5,
    views: 430,
    likes: 145,
    nlpProcessed: true,

    uniqueFeatures: [
      "Traditional Sushi Experience",
      "Local Ramen Restaurants"
    ],

    authorSpent: {
      amount: 22000,
      currency: "INR"
    },

    communityExpenses: [
      {
        amount: 20000,
        currency: "INR",
        categoryBreakdown: {
          stay: 9000,
          food: 7000,
          transport: 4000
        }
      }
    ],

    exifData: {
      verified: false,
      gpsLocation: "Tokyo, Japan",
      lat: 35.6762,
      lng: 139.6503,
      cameraModel: "Demo Camera"
    }
  },

  {
    title: "Alpine Trails Through Interlaken and Lauterbrunnen",
    author: "Elena Rostova",
    destination: "Interlaken, Switzerland",
    category: "Adventure",
    experienceType: "Nature",
    excerpt:
      "Hike past glacial waterfalls, turquoise alpine lakes, and classic timber chalets across the Bernese Oberland.",
    content: `
      <p>Interlaken is the ideal base for exploring the Lauterbrunnen Valley and its 72 waterfalls. Early morning trains climb cleanly into alpine meadows before day-trippers arrive.</p>
      <p>Packing your own picnic lunches from local bakeries keeps Swiss mountain travel surprisingly manageable on a mid-range budget.</p>
    `,
    imageUrl:
      "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80",
    tags: ["Switzerland", "Interlaken", "Alps", "Hiking"],
    nlpTags: ["Alpine Hiking", "Glacial Lakes", "Eco Tourism"],
    seoKeywords: [
      "Interlaken travel guide",
      "Lauterbrunnen waterfalls hike",
      "Switzerland budget tips"
    ],
    metaDescription:
      "Explore alpine trails, glacial lakes, and Lauterbrunnen waterfalls from Interlaken, Switzerland.",
    readingTime: 5,
    views: 380,
    likes: 112,
    nlpProcessed: true,
    uniqueFeatures: [
      "Lauterbrunnen 72 Waterfalls",
      "Harder Kulm Ridge Viewpoint"
    ],
    authorSpent: {
      amount: 62000,
      currency: "INR"
    },
    communityExpenses: [
      {
        amount: 54000,
        currency: "INR",
        categoryBreakdown: { stay: 26000, food: 14000, transport: 14000 }
      },
      {
        amount: 58000,
        currency: "INR",
        categoryBreakdown: { stay: 28000, food: 15000, transport: 15000 }
      }
    ],
    exifData: {
      verified: true,
      gpsLocation: "46.5935° N, 7.9091° E (Interlaken, Switzerland)",
      lat: 46.5935,
      lng: 7.9091,
      dateTaken: "2026-08-15",
      cameraModel: "Apple iPhone 15 Pro"
    }
  },

  {
    title: "Coastal Cliff Walks Along the Amalfi Coast",
    author: "Marco Rossi",
    destination: "Amalfi Coast, Italy",
    category: "Coastal & Islands",
    experienceType: "Nature",
    excerpt:
      "Walk the Path of the Gods above lemon groves and pastel cliffside towns overlooking the Tyrrhenian Sea.",
    content: `
      <p>Starting early from Bomerano along the Sentiero degli Dei rewards hikers with sweeping coastal vistas all the way toward Positano and Capri.</p>
      <p>Local SITA buses and staying one town inland cut accommodation expenses dramatically compared to beachfront hotels.</p>
    `,
    imageUrl:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80",
    tags: ["Italy", "Amalfi", "Coastal", "Hiking"],
    nlpTags: ["Coastal Villages", "Mediterranean", "Cliffside Hiking"],
    seoKeywords: [
      "Amalfi coast itinerary",
      "Path of the Gods hike",
      "Positano budget stay"
    ],
    metaDescription:
      "Hike the Path of the Gods and explore pastel cliffside towns along Italy's Amalfi Coast.",
    readingTime: 4,
    views: 495,
    likes: 158,
    nlpProcessed: true,
    uniqueFeatures: [
      "Sentiero degli Dei Trail",
      "Positano Sunset Overlook"
    ],
    authorSpent: {
      amount: 38000,
      currency: "INR"
    },
    communityExpenses: [
      {
        amount: 46000,
        currency: "INR",
        categoryBreakdown: { stay: 24000, food: 12000, transport: 10000 }
      },
      {
        amount: 43000,
        currency: "INR",
        categoryBreakdown: { stay: 22000, food: 11000, transport: 10000 }
      }
    ],
    exifData: {
      verified: true,
      gpsLocation: "40.6333° N, 14.6029° E (Amalfi Coast, Italy)",
      lat: 40.6333,
      lng: 14.6029,
      dateTaken: "2026-08-28",
      cameraModel: "Sony A7 IV"
    }
  },

  {
    title: "Hidden Tea Houses and Kaiseki Dining in Kyoto",
    author: "Kenji Sato",
    destination: "Kyoto, Japan",
    category: "Food & Culinary",
    experienceType: "Cuisine",
    excerpt:
      "Explore historic machiya lanes in Gion, Nishiki Market tasting stalls, and serene matcha tea rooms.",
    content: `
      <p>Kyoto rewards slow evening walks through Gion and Pontocho Alley, where family-run kitchens serve seasonal kaiseki and handmade soba.</p>
      <p>Booking lunch kaiseki menus rather than dinner tasting courses lets you experience Michelin-trained chefs at half the cost.</p>
    `,
    imageUrl:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
    tags: ["Kyoto", "Japan", "Cuisine", "Culture"],
    nlpTags: ["Culinary Tour", "Traditional Culture", "Historic Gion"],
    seoKeywords: [
      "Kyoto food guide",
      "Gion kaiseki dining",
      "Nishiki market food"
    ],
    metaDescription:
      "Discover traditional kaiseki dining, Nishiki Market snacks, and tea houses in Kyoto's Gion district.",
    readingTime: 5,
    views: 412,
    likes: 134,
    nlpProcessed: true,
    uniqueFeatures: [
      "300-Year-Old Gion Tea House",
      "Nishiki Market Food Stalls"
    ],
    authorSpent: {
      amount: 34000,
      currency: "INR"
    },
    communityExpenses: [
      {
        amount: 29000,
        currency: "INR",
        categoryBreakdown: { stay: 14000, food: 10000, transport: 5000 }
      },
      {
        amount: 31000,
        currency: "INR",
        categoryBreakdown: { stay: 15000, food: 11000, transport: 5000 }
      }
    ],
    exifData: {
      verified: true,
      gpsLocation: "35.0037° N, 135.7772° E (Kyoto, Japan)",
      lat: 35.0037,
      lng: 135.7772,
      dateTaken: "2026-08-20",
      cameraModel: "Fujifilm X-T5"
    }
  }
];

async function seedDatabase() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from .env");
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully!");

    let inserted = 0;
    let skipped = 0;

    for (const post of samplePosts) {

      const result = await Post.updateOne(
        {
          title: post.title,
          destination: post.destination
        },
        {
          $setOnInsert: post
        },
        {
          upsert: true,
          runValidators: true
        }
      );

      if (result.upsertedCount === 1) {
        inserted++;
      } else {
        skipped++;
        if (post.communityExpenses && post.communityExpenses.length > 0) {
          await Post.updateOne(
            {
              title: post.title,
              destination: post.destination,
              communityExpenses: { $size: 0 }
            },
            {
              $set: { communityExpenses: post.communityExpenses }
            }
          );
        }
      }
    }

    console.log("\nDatabase seeding completed!");
    console.log(`Inserted: ${inserted}`);
    console.log(`Already existed: ${skipped}`);

  } catch (error) {
    console.error("Seeding failed:", error);
    process.exitCode = 1;

  } finally {
    await mongoose.disconnect();
    console.log("MongoDB connection closed.");
  }
}

seedDatabase();