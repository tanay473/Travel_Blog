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

    communityExpenses: [],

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
