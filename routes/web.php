<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\ProductController;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// Route::get('/', [ProductController::class, 'home'])->name('home');
Route::get('/products', [ProductController::class, 'index'])->name('products.index');
Route::get('/products/{product:slug}', [ProductController::class, 'show'])->name('products.show');
// About Page
Route::get('/about', function () {
    return Inertia::render('About');
})->name('about');

// Contact Page
Route::get('/contact', function () {
    return Inertia::render('Contact');
})->name('contact');

//Test routes
// routes/api.php or routes/web.php

Route::get('/debug-json', function (Illuminate\Http\Request $request) {
    $products = \App\Models\Product::latest()->paginate(12);

    // This is exactly what we are sending to Inertia
    return response()->json([
        'products' => [
            'data'         => \App\Http\Resources\ProductResource::collection($products->items())->resolve(),
            'links'        => $products->linkCollection()->toArray(),
            'current_page' => $products->currentPage(),
            'last_page'    => $products->lastPage(),
            'total'        => $products->total(),
        ],
        'filters' => $request->only(['category'])
    ]);
});

require __DIR__ . '/auth.php';
