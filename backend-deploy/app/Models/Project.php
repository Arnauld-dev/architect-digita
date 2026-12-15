<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Project extends Model
{
    protected $fillable = [
        'category_id',
        'titre',
        'description',
        'technologies',
        'date_realisation',
        'image',
        'publie',
    ];

    protected $casts = [
        'technologies' => 'array',
        'date_realisation' => 'date',
        'publie' => 'boolean',
    ];

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }
}
