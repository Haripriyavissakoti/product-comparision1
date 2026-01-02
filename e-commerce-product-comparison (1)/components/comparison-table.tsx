"use client"

import { Card } from "@/components/ui/card"
import Image from "next/image"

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

interface ComparisonTableProps {
  products: Product[]
  specifications: Specification[]
}

export default function ComparisonTable({ products, specifications }: ComparisonTableProps) {
  // Get all unique spec names from selected products
  const allSpecNames = Array.from(
    new Set(specifications.filter((s) => products.some((p) => p.id === s.product_id)).map((s) => s.spec_name)),
  ).sort()

  const getSpecValue = (productId: number, specName: string) => {
    return specifications.find((s) => s.product_id === productId && s.spec_name === specName)?.spec_value
  }

  return (
    <div className="w-full overflow-x-auto">
      <Card className="p-6">
        <h2 className="text-2xl font-semibold text-foreground mb-6">Comparison Details</h2>

        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-4 px-4 font-semibold text-foreground">Feature</th>
              {products.map((product) => (
                <th key={product.id} className="text-center py-4 px-4">
                  <div className="flex flex-col items-center gap-3">
                    <div className="relative h-20 w-24 bg-muted rounded-lg overflow-hidden">
                      <Image
                        src={product.image_url || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-foreground text-sm">{product.name}</p>
                      <p className="text-primary font-bold">${product.price}</p>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-border bg-muted/50">
              <td className="py-3 px-4 font-medium text-foreground">Category</td>
              {products.map((product) => (
                <td key={product.id} className="text-center py-3 px-4 text-foreground">
                  {product.category}
                </td>
              ))}
            </tr>
            {allSpecNames.map((specName) => (
              <tr key={specName} className="border-b border-border">
                <td className="py-3 px-4 font-medium text-foreground">{specName}</td>
                {products.map((product) => (
                  <td key={`${product.id}-${specName}`} className="text-center py-3 px-4 text-foreground">
                    {getSpecValue(product.id, specName) || "—"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
