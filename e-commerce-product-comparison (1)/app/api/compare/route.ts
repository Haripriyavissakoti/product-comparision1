import { type NextRequest, NextResponse } from "next/server"

// Mock data - in production, you'd scrape or integrate with actual APIs
const mockComparisons: { [key: string]: any[] } = {
  "iphone 15": [
    {
      appName: "Amazon",
      productName: "Apple iPhone 15 (128GB, Black)",
      price: "₹79,999",
      discount: "10%",
      rating: 4.6,
      reviews: 2548,
      url: "https://amazon.in/s?k=iphone+15",
      features: ["A17 Pro Chip", "48MP Main Camera", "120Hz Display"],
    },
    {
      appName: "Flipkart",
      productName: "Apple iPhone 15 (128GB)",
      price: "₹78,999",
      discount: "₹5000 Off",
      rating: 4.5,
      reviews: 1892,
      url: "https://flipkart.com/s?q=iphone+15",
      features: ["A17 Pro Chip", "48MP Main Camera", "USB-C"],
    },
    {
      appName: "Meesho",
      productName: null,
      price: null,
      discount: null,
      rating: null,
      reviews: null,
      url: null,
      features: null,
    },
    {
      appName: "Myntra",
      productName: null,
      price: null,
      discount: null,
      rating: null,
      reviews: null,
      url: null,
      features: null,
    },
    {
      appName: "Smitten",
      productName: null,
      price: null,
      discount: null,
      rating: null,
      reviews: null,
      url: null,
      features: null,
    },
  ],
  "blue jeans": [
    {
      appName: "Amazon",
      productName: "Blue Denim Jeans - Slim Fit",
      price: "₹899",
      discount: "40%",
      rating: 4.3,
      reviews: 3421,
      url: "https://amazon.in/s?k=blue+jeans",
      features: ["100% Cotton", "Slim Fit", "Machine Washable"],
    },
    {
      appName: "Flipkart",
      productName: "Blue Jeans - Regular Fit",
      price: "₹799",
      discount: "50%",
      rating: 4.2,
      reviews: 2156,
      url: "https://flipkart.com/s?q=blue+jeans",
      features: ["Durable", "Comfortable", "Multiple Sizes"],
    },
    {
      appName: "Meesho",
      productName: "Blue Denim Jeans",
      price: "₹499",
      discount: "60%",
      rating: 4.0,
      reviews: 1834,
      url: "https://meesho.com/search?q=blue+jeans",
      features: ["Affordable", "Trendy", "Direct from Seller"],
    },
    {
      appName: "Myntra",
      productName: "Blue Jeans - Premium Collection",
      price: "₹1,299",
      discount: "30%",
      rating: 4.4,
      reviews: 4521,
      url: "https://myntra.com/jeans/blue",
      features: ["Premium Fabric", "Latest Designs", "Fast Shipping"],
    },
    {
      appName: "Smitten",
      productName: null,
      price: null,
      discount: null,
      rating: null,
      reviews: null,
      url: null,
      features: null,
    },
  ],
}

export async function POST(request: NextRequest) {
  try {
    const { productName } = await request.json()

    if (!productName || typeof productName !== "string") {
      return NextResponse.json({ error: "Invalid product name" }, { status: 400 })
    }

    const searchKey = productName.toLowerCase().trim()

    // Look for exact match or partial match in mock data
    let results =
      mockComparisons[searchKey] ||
      Object.entries(mockComparisons)
        .find(([key]) => key.includes(searchKey) || searchKey.includes(key))
        ?.at(1)

    // If no match, return empty results for all platforms
    if (!results) {
      results = [
        {
          appName: "Amazon",
          productName: null,
          price: null,
          discount: null,
          rating: null,
          reviews: null,
          url: null,
          features: null,
        },
        {
          appName: "Flipkart",
          productName: null,
          price: null,
          discount: null,
          rating: null,
          reviews: null,
          url: null,
          features: null,
        },
        {
          appName: "Meesho",
          productName: null,
          price: null,
          discount: null,
          rating: null,
          reviews: null,
          url: null,
          features: null,
        },
        {
          appName: "Myntra",
          productName: null,
          price: null,
          discount: null,
          rating: null,
          reviews: null,
          url: null,
          features: null,
        },
        {
          appName: "Smitten",
          productName: null,
          price: null,
          discount: null,
          rating: null,
          reviews: null,
          url: null,
          features: null,
        },
      ]
    }

    return NextResponse.json(results)
  } catch (error) {
    console.error("Error in compare API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
