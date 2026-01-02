"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { X } from "lucide-react"
import Image from "next/image"

interface Product {
  id: number
  name: string
  price: number
  description: string
  image_url: string
}

interface ProductSelectorProps {
  products: Product[]
  selectedProductIds: number[]
  onAddProduct: (productId: number) => void
  onRemoveProduct: (productId: number) => void
}

export default function ProductSelector({
  products,
  selectedProductIds,
  onAddProduct,
  onRemoveProduct,
}: ProductSelectorProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {products.map((product) => {
        const isSelected = selectedProductIds.includes(product.id)
        return (
          <Card
            key={product.id}
            className={`p-4 cursor-pointer transition-all border-2 ${
              isSelected ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
            }`}
          >
            <div className="relative h-40 mb-4 bg-muted rounded-lg overflow-hidden">
              <Image src={product.image_url || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
            </div>
            <h3 className="font-semibold text-foreground mb-1">{product.name}</h3>
            <p className="text-sm text-muted-foreground mb-3">{product.description}</p>
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-bold text-primary">${product.price}</span>
              {isSelected && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-primary text-primary-foreground">
                  Selected
                </span>
              )}
            </div>
            <Button
              onClick={() => {
                if (isSelected) {
                  onRemoveProduct(product.id)
                } else {
                  onAddProduct(product.id)
                }
              }}
              variant={isSelected ? "default" : "outline"}
              className="w-full cursor-pointer"
            >
              {isSelected ? (
                <span className="flex items-center gap-2">
                  <X className="h-4 w-4" /> Remove
                </span>
              ) : (
                "Add to Compare"
              )}
            </Button>
          </Card>
        )
      })}
    </div>
  )
}
