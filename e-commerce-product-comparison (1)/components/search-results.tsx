import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ProductListing {
  appName: string
  productName: string
  price: string
  discount: string | null
  rating: number | null
  reviews: number | null
  url: string
  features: string[] | null
}

interface SearchResultsProps {
  results: ProductListing[]
}

export default function SearchResults({ results }: SearchResultsProps) {
  const getPlatformColor = (appName: string) => {
    const colors: { [key: string]: string } = {
      Amazon: "bg-orange-50 border-orange-200",
      Flipkart: "bg-blue-50 border-blue-200",
      Meesho: "bg-pink-50 border-pink-200",
      Myntra: "bg-purple-50 border-purple-200",
      Smitten: "bg-red-50 border-red-200",
    }
    return colors[appName] || "bg-slate-50 border-slate-200"
  }

  const getPlatformBadgeColor = (appName: string) => {
    const colors: { [key: string]: string } = {
      Amazon: "bg-orange-100 text-orange-800",
      Flipkart: "bg-blue-100 text-blue-800",
      Meesho: "bg-pink-100 text-pink-800",
      Myntra: "bg-purple-100 text-purple-800",
      Smitten: "bg-red-100 text-red-800",
    }
    return colors[appName] || "bg-slate-100 text-slate-800"
  }

  const availableResults = results.filter((r) => r.price !== null)
  const unavailable = results.filter((r) => r.price === null)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">
          Found on {availableResults.length} platform{availableResults.length !== 1 ? "s" : ""}
        </h2>
        {availableResults.length > 1 && (
          <div className="text-sm text-slate-600">
            Cheapest: <span className="font-bold text-green-600">{findCheapest(availableResults)}</span>
          </div>
        )}
      </div>

      {/* Available Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {availableResults
          .sort((a, b) => parsePrice(a.price) - parsePrice(b.price))
          .map((result, index) => (
            <Card
              key={index}
              className={`p-4 border-2 ${getPlatformColor(result.appName)} transition-transform hover:shadow-lg`}
            >
              <div className="flex items-start justify-between mb-3">
                <Badge className={getPlatformBadgeColor(result.appName)}>{result.appName}</Badge>
                {result.rating && (
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-slate-900">{result.rating}</span>
                  </div>
                )}
              </div>

              <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2">{result.productName}</h3>

              <div className="mb-3">
                <div className="text-2xl font-bold text-slate-900">{result.price}</div>
                {result.discount && <div className="text-sm text-green-600 font-semibold">{result.discount}</div>}
              </div>

              {result.reviews && (
                <div className="text-xs text-slate-600 mb-3">{result.reviews.toLocaleString()} reviews</div>
              )}

              {result.features && result.features.length > 0 && (
                <div className="mb-4 space-y-1">
                  {result.features.slice(0, 2).map((feature, i) => (
                    <div key={i} className="text-xs text-slate-700 flex items-start gap-2">
                      <span className="text-green-600 mt-0.5">✓</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              )}

              <Button asChild className="w-full" variant="default">
                <a
                  href={result.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2"
                >
                  View on {result.appName}
                  <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            </Card>
          ))}
      </div>

      {/* Unavailable Products */}
      {unavailable.length > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-slate-700 mb-3">Not Available On</h3>
          <div className="flex flex-wrap gap-2">
            {unavailable.map((result, index) => (
              <Badge key={index} variant="outline" className="px-3 py-1">
                {result.appName}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function parsePrice(priceStr: string): number {
  const match = priceStr.match(/\d+/)
  return match ? Number.parseInt(match[0]) : 0
}

function findCheapest(results: any[]): string {
  const cheapest = results.reduce((min, curr) => (parsePrice(curr.price) < parsePrice(min.price) ? curr : min))
  return `${cheapest.appName} - ${cheapest.price}`
}
