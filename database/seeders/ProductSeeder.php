<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\Category;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $categories = Category::all();

        if ($categories->isEmpty()) {
            $this->command->error("Categories table is empty. Run CategorySeeder first!");
            return;
        }

        for ($i = 1; $i <= 24; $i++) {
            Product::create([
                'name'        => "Furniture Piece {$i}",
                'slug'        => Str::slug("furniture-piece-{$i}-" . Str::random(5)),
                'category_id' => $categories->random()->id,
                'brand'       => 'Furnish Template',
                'description' => 'A high-quality minimalist piece of furniture.',
                'price'       => rand(200, 1500),
                'sale_price'  => rand(0, 1) ? rand(100, 199) : null,
                'image_path'  => "images/product-img-" . (($i % 8) + 1) . ".jpg",
                'is_featured' => $i <= 4,
            ]);
        }
    }
}
