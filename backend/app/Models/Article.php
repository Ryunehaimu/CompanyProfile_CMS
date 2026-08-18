<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Article extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'category',
        'read_time',
        'excerpt',
        'content',
        'image_url',
        'is_published',
        'published_date',
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'published_date' => 'date:Y-m-d',
    ];

    public function getRouteKeyName()
    {
        return 'slug';
    }
}
