"use client"

import type React from "react"
import { Suspense, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import SearchResults from "@/components/search-results"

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

function PageContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [results, setResults] = useState<ProductListing[]>([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchQuery.trim()) return

    setLoading(true)
    setSearched(true)

    try {
      const response = await fetch("/api/compare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productName: searchQuery }),
      })

      const data = await response.json()
      setResults(data)
    } catch (error) {
      console.error("Error fetching comparison:", error)
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-slate-900">Price Comparison</h1>
          <p className="text-slate-600 mt-1">Compare product prices across India's top e-commerce platforms</p>
        </div>
      </header>

      {/* Search Section */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <Card className="p-6 mb-8">
          <form onSubmit={handleSearch} className="flex gap-3">
            <Input
              type="text"
              placeholder="Search for a product (e.g., iPhone 15, Blue jeans, Laptop)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" disabled={loading} className="px-8">
              {loading ? "Searching..." : "Search"}
            </Button>
          </form>
        </Card>

        {/* Results */}
        {searched && (
          <div>
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
                <p className="text-slate-600 mt-4">Searching across platforms...</p>
              </div>
            ) : results.length > 0 ? (
              <SearchResults results={results} />
            ) : (
              <Card className="p-8 text-center">
                <p className="text-slate-600">No results found. Try a different search term.</p>
              </Card>
            )}
          </div>
        )}

        {!searched && (
          <div className="text-center py-12">
            <p className="text-slate-500 text-lg">Enter a product name to start comparing prices</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <PageContent />
    </Suspense>
  )
}
