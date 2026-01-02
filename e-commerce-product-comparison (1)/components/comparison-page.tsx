"use client"

import { useEffect, useState } from "react"
import type { SupabaseClient } from "@supabase/supabase-js"
import ProductSelector from "./product-selector"
import ComparisonTable from "./comparison-table"
import CategoryFilter from "./category-filter"

interface Product {
  id: number
  name: string
  category: string
  price: number
  description: string
  image_url: string
}

interface Specification {
  id: number
  product_id: number
  spec_name: string
  spec_value: string
}

export default function ComparisonPage({
  supabase,
}: {
  supabase: SupabaseClient
}) {
  const [products, setProducts] = useState<Product[]>([])
  const [specifications, setSpecifications] = useState<Specification[]>([])
  const [selectedProducts, setSelectedProducts] = useState<number[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>("Electronics")
  const [loading, setLoading] = useState(true)
  const [categories, setCategories] = useState<string[]>([])

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)

      // Fetch all products
      const { data: productsData } = await supabase.from("products").select("*").order("name")

      if (productsData) {
        setProducts(productsData)
        // Extract unique categories
        const uniqueCategories = Array.from(new Set(productsData.map((p) => p.category)))
        setCategories(uniqueCategories)
      }

      // Fetch all specifications
      const { data: specsData } = await supabase.from("product_specifications").select("*")

      if (specsData) {
        setSpecifications(specsData)
      }

      setLoading(false)
    }

    fetchData()
  }, [supabase])

  const filteredProducts = products.filter((p) => p.category === selectedCategory)

  const addProduct = (productId: number) => {
    if (!selectedProducts.includes(productId)) {
      setSelectedProducts([...selectedProducts, productId])
    }
  }

  const removeProduct = (productId: number) => {
    setSelectedProducts(selectedProducts.filter((id) => id !== productId))
  }

  const selectedProductData = selectedProducts
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean) as Product[]

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-foreground">Loading products...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Product Comparison</h1>
          <p className="text-muted-foreground">Compare features and prices across products</p>
        </div>

        {/* Category Filter */}
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {/* Product Selection */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Select Products to Compare</h2>
          <ProductSelector
            products={filteredProducts}
            selectedProductIds={selectedProducts}
            onAddProduct={addProduct}
            onRemoveProduct={removeProduct}
          />
        </div>

        {/* Comparison Table */}
        {selectedProductData.length > 0 && (
          <div className="mt-12">
            <ComparisonTable products={selectedProductData} specifications={specifications} />
          </div>
        )}

        {selectedProductData.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">Select products to see comparison details</p>
          </div>
        )}
      </div>
    </main>
  )
}
