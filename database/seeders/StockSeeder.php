<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\Stock;
use Illuminate\Database\Seeder;

class StockSeeder extends Seeder
{
    public function run(): void
    {
        $products = Product::all();

        foreach ($products as $product) {
            Stock::updateOrCreate(
                ['product_id' => $product->id],
                ['quantity'   => rand(0, 50)] // Seeds some items as "Out of Stock" (0)
            );
        }
    }
}
