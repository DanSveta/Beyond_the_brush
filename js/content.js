/*
 * Beyond the Brush: site content
 * ---------------------------------------------------------------
 * Edit this file to change courses, lessons, videos and brands.
 * No other file needs to change.
 *
 * COURSES
 *   id            short unique name, used in links (#learn/<id>/0) and saved progress. Never rename once live.
 *   image         picture in /img used on the card and player
 *   imagePosition which part of the picture to keep in view ("50% 30%")
 *   category      free | brand | content | ai | makeup
 *   format        small label on the card
 *   title         course name
 *   description   one line under the title
 *   price         shown on locked courses inside the app
 *   status        free (first video open) | locked (Pro) | soon (filming)
 *   lessons       list of { title, minutes, video }
 *
 * VIDEOS
 *   Put the video link in "video". Leave "" until the video exists.
 *   Works with: a direct .mp4 link, a file in /videos (e.g. "videos/blueprint/01.mp4"),
 *   a Bunny Stream / Cloudflare Stream / Vimeo / YouTube link.
 *   See docs/VIDEOS.md.
 */
window.BTB_CONTENT = {

  courses: [
    {
      id: "free",
      image: "new-chin.jpg",
      imagePosition: "50% 30%",
      category: "free",
      format: "Free lessons",
      title: "Start Here: Free Lessons",
      description: "Three short lessons from Arafin on building a brand that books.",
      price: "Free",
      status: "free",
      lessons: [
        { title: "Why your brand matters more than your brush", minutes: 4, video: "" },
        { title: "Find your signature in 10 minutes", minutes: 9, video: "" },
        { title: "Price like a premium artist", minutes: 8, video: "" }
      ]
    },
    {
      id: "blueprint",
      image: "arafin-brushes.jpg",
      imagePosition: "40% 30%",
      category: "brand",
      format: "Flagship course · 7 modules",
      title: "The Personal Brand Blueprint",
      description: "Seven modules from \"just another MUA\" to the artist people ask for by name.",
      price: "AED 1,999",
      status: "free",
      lessons: [
        { title: "Find your signature", minutes: 2, video: "" },
        { title: "Build your brand identity", minutes: 2, video: "" },
        { title: "A profile and portfolio that books", minutes: 2, video: "" },
        { title: "Content that builds trust", minutes: 2, video: "" },
        { title: "Visibility and collaborations", minutes: 2, video: "" },
        { title: "Talk to clients with confidence", minutes: 2, video: "" },
        { title: "Price like a premium brand", minutes: 2, video: "" }
      ]
    },
    {
      id: "deals",
      image: "new-standing.jpg",
      imagePosition: "50% 30%",
      category: "brand",
      format: "Talking head",
      title: "Brand Deals & Collaborations",
      description: "Media kits, pitching brands and agencies, and when to say yes to unpaid collabs.",
      price: "Pro",
      status: "locked",
      lessons: [
        { title: "What brands look for", minutes: 2, video: "" },
        { title: "Your media kit", minutes: 2, video: "" },
        { title: "Pitching brands and agencies", minutes: 2, video: "" },
        { title: "Paid vs unpaid: when to say yes", minutes: 2, video: "" }
      ]
    },
    {
      id: "celebrity",
      image: "arafin-brushes2.jpg",
      imagePosition: "50% 30%",
      category: "brand",
      format: "Talking head + behind the scenes",
      title: "Booking Celebrity Clients",
      description: "Assisting senior artists, award shows, productions, agencies and stylists.",
      price: "Pro",
      status: "locked",
      lessons: [
        { title: "Assisting senior artists", minutes: 2, video: "" },
        { title: "Award shows and productions", minutes: 2, video: "" },
        { title: "Agencies and stylists", minutes: 2, video: "" },
        { title: "The portfolio that gets you called back", minutes: 2, video: "" }
      ]
    },
    {
      id: "scale",
      image: "arafin-portrait.jpg",
      imagePosition: "50% 22%",
      category: "brand",
      format: "Roadmap · 4 stages",
      title: "From Freelancer to Business Owner",
      description: "Get booked, go premium, build a team and multiply your income.",
      price: "Pro",
      status: "locked",
      lessons: [
        { title: "Get booked", minutes: 2, video: "" },
        { title: "Go premium", minutes: 2, video: "" },
        { title: "Build a team", minutes: 2, video: "" },
        { title: "Multiply your income", minutes: 2, video: "" }
      ]
    },
    {
      id: "instagram",
      image: "new-chin.jpg",
      imagePosition: "50% 40%",
      category: "content",
      format: "Talking head",
      title: "Grow Your Instagram as a Makeup Artist",
      description: "Bio and highlights, Reels that bring clients, posting rhythm and collabs.",
      price: "Pro",
      status: "locked",
      lessons: [
        { title: "Your bio and highlights", minutes: 2, video: "" },
        { title: "Reels that bring clients, not just likes", minutes: 2, video: "" },
        { title: "Posting rhythm and collabs", minutes: 2, video: "" },
        { title: "Turning followers into bookings", minutes: 2, video: "" }
      ]
    },
    {
      id: "hooks",
      image: "new-laptop-flip.jpg",
      imagePosition: "50% 42%",
      category: "content",
      format: "Talking head + tutorial",
      title: "Hooks, Scripts & Batching",
      description: "Hooks that stop the scroll, 30 content ideas and two weeks of content in one day.",
      price: "Pro",
      status: "locked",
      lessons: [
        { title: "Hooks that stop the scroll in 3 seconds", minutes: 2, video: "" },
        { title: "30 content ideas for makeup artists", minutes: 2, video: "" },
        { title: "Batch two weeks of content in one day", minutes: 2, video: "" }
      ]
    },
    {
      id: "studio",
      image: "new-laptop-flip.jpg",
      imagePosition: "50% 36%",
      category: "ai",
      format: "Course · 6 modules",
      title: "Beyond the Brush AI Studio",
      description: "Plan, script, film and edit faster with AI, using your real face and real results.",
      price: "AED 899",
      status: "free",
      lessons: [
        { title: "Your Claude brain", minutes: 2, video: "" },
        { title: "A month of content in one afternoon", minutes: 2, video: "" },
        { title: "Hooks and scripts that stop the scroll", minutes: 2, video: "" },
        { title: "Direct your own reel", minutes: 2, video: "" },
        { title: "Edit your Reels with Claude", minutes: 2, video: "" },
        { title: "Brand and UGC content with AI", minutes: 2, video: "" }
      ]
    },
    {
      id: "self",
      image: "pillar-makeup.jpg",
      imagePosition: "50% 30%",
      category: "makeup",
      format: "Course",
      title: "Self Makeup Course",
      description: "For everyday women: from skin prep to full glam, with the AI shade finder.",
      price: "AED 499",
      status: "free",
      lessons: [
        { title: "Know your skin, undertone and shade", minutes: 2, video: "" },
        { title: "Long wear prep for hot weather", minutes: 2, video: "" },
        { title: "Flawless base without looking cakey", minutes: 2, video: "" },
        { title: "Brows, eyes, cheeks and lips", minutes: 2, video: "" },
        { title: "Everyday, office, evening and guest looks", minutes: 2, video: "" },
        { title: "Build your kit on any budget", minutes: 2, video: "" }
      ]
    },
    {
      id: "masterclass",
      image: "",
      imagePosition: "50% 50%",
      category: "makeup",
      format: "Bridal · Editorial · SFX · TV",
      title: "Artistry Masterclass",
      description: "Bridal, editorial, SFX and TV techniques, taught step by step.",
      price: "",
      status: "soon",
      lessons: []
    }
  ],

  // Brands strip. Order here = order on the site.
  brands: [
    "Netflix's Desi Bling",
    "L'Oréal (L'Oréalistar)",
    "Medicube",
    "COSRX",
    "SKIN1004",
    "NYX",
    "Neutrogena",
    "Head & Shoulders",
    "Herbal Essences Arabia",
    "Axis-Y",
    "Secret Key",
    "Biodance",
    "Lagom",
    "Celimax",
    "TFIT",
    "Wosado",
    "Dewybie",
    "Agaskin",
    "wet n wild",
    "Lemon Derma",
    "Jessup Beauty",
    "Forever52",
    "Feel (Pro Collagen)",
    "Dubai Opera Fashion Show",
    "World Fashion Festival Awards",
    "Fashion Factor",
    "MMG Artists x Ounass",
    "Department of Health Abu Dhabi",
    "Koto Beauty",
    "Iconec",
    "Freelander",
    "Raha Rituals",
    "Warda Beauty",
    "Bakheet Perfumes",
    "Masala Perfume",
    "Attar De Astana",
    "Kora",
    "Sunny Herbals",
    "Beauty World",
    "1 Billion Summit"
  ],

  // Each brand opens its reel, post or highlight. Brands not listed open her Instagram.
  brandLinks: {
    "Netflix's Desi Bling": "https://www.instagram.com/reel/DY2ACJQKAAk/",
    "Medicube": "https://www.instagram.com/reel/DbdbdvEoghm/",
    "COSRX": "https://www.instagram.com/reel/DdyXptmqbkq/",
    "SKIN1004": "https://www.instagram.com/reel/DX_4StTIkgt/",
    "NYX": "https://www.instagram.com/p/DdJxsTZCnWX/",
    "Neutrogena": "https://www.instagram.com/reel/DcMbmBNqmS6/",
    "Head & Shoulders": "https://www.instagram.com/reel/DdbkpHcKGAT/",
    "Axis-Y": "https://www.instagram.com/reel/DbigE9rKyNx/",
    "Secret Key": "https://www.instagram.com/stories/highlights/18115917770039968/",
    "Biodance": "https://www.instagram.com/stories/highlights/17923533480431735/",
    "Celimax": "https://www.instagram.com/reel/Ded5gu5KMJj/",
    "Wosado": "https://www.instagram.com/reel/Db5yottqRYo/",
    "Agaskin": "https://www.instagram.com/reel/DfABfEhBvJx/",
    "Jessup Beauty": "https://www.instagram.com/reel/DZmKYcYqPmQ/",
    "Koto Beauty": "https://www.instagram.com/reel/Dc0AqJdIZRG/",
    "Iconec": "https://www.instagram.com/p/De1ohtzivaf/",
    "Freelander": "https://www.instagram.com/p/Dee5o87Chr0/",
    "Raha Rituals": "https://www.instagram.com/reel/Deb0yoeq4zv/",
    "Warda Beauty": "https://www.instagram.com/reel/DeN9QQwKL7i/",
    "Bakheet Perfumes": "https://www.instagram.com/reel/DeLkeg5qiMe/",
    "Masala Perfume": "https://www.instagram.com/reel/DeRnrIMhDAS/",
    "Attar De Astana": "https://www.instagram.com/reel/DeOuBO4KPrD/",
    "Kora": "https://www.instagram.com/reel/DeEuVunKyrJ/",
    "Sunny Herbals": "https://www.instagram.com/reel/DdokF9FqM9d/",
    "Beauty World": "https://www.instagram.com/stories/highlights/18176424721452839/",
    "1 Billion Summit": "https://www.instagram.com/stories/highlights/18246291631313167/"
  }
};
