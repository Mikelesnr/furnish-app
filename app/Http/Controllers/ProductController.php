<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Http\Resources\ProductResource;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $products = Product::query()
            // Eager load category and stock to keep it fast
            ->with(['category', 'stock'])
            ->when($request->category, function ($query, $slug) {
                // Filter by category slug in the related table
                $query->whereHas('category', fn($q) => $q->where('slug', $slug));
            })
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('Products/Index', [
            'products' => [
                'data'         => ProductResource::collection($products->items())->resolve(),
                'links'        => $products->linkCollection()->toArray(),
                'current_page' => $products->currentPage(),
                'last_page'    => $products->lastPage(),
                'total'        => $products->total(),
            ],
            // Pass all categories so we can build a dynamic sidebar later
            'categories' => \App\Models\Category::all(['id', 'name', 'slug']),
            'filters'    => $request->only(['category'])
        ]);
    }

    public function show(Product $product)
    {
        // Eager load the relationships for the single instance
        $product->load(['category', 'stock']);

        return Inertia::render('Products/Show', [
            'product' => new ProductResource($product)
        ]);
    }
}
