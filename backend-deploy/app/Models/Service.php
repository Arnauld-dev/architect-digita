<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    protected $fillable = [
        'slug',
        'titre',
        'description',
        'details',
        'icone',
        'a_la_une',
        'ordre',
        'publie',
    ];

    protected $casts = ['a_la_une' => 'boolean', 'publie' => 'boolean'];
}
