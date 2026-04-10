<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'             => $this->id,
            'name'           => $this->name,
            'slug'           => $this->slug,
            'brand'          => $this->brand,
            // Accessing the relationship: Category table -> name
            'category'       => $this->category->name,
            'purchase_price' => $this->price,
            'sale_price'     => $this->sale_price,
            'image_url'      => asset($this->image_path),
            // Accessing the relationship: Stock table -> quantity
            'stock'          => $this->stock->quantity ?? 0,
            'is_featured'    => (bool) $this->is_featured,
            'in_stock'       => ($this->stock->quantity ?? 0) > 0,
        ];
    }
}
