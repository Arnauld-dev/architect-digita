<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class Product extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'category_id',
        'nom',
        'slug',
        'description',
        'prix',
        'devise',
        'stock',
        'disponible',
        'image',
        'statut',
    ];

    protected $casts = ['prix' => 'integer', 'stock' => 'integer', 'disponible' => 'boolean'];

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }
}
