<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PromoBanner extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'subtitle',
        'price',
        'original_price',
        'badge',
        'description',
        'benefits',
        'gradient',
        'icon',
        'button_text',
        'image_url',
    ];

    protected $casts = [
        'benefits' => 'array',
    ];
}
