<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Branch extends Model
{
    use HasFactory;

    protected $fillable = [
        'city_id',
        'name',
        'island',
        'address',
        'phone',
        'hours',
        'active_staff',
        'coord_x',
        'coord_y',
        'order',
    ];

    protected $casts = [
        'active_staff' => 'integer',
        'coord_x' => 'float',
        'coord_y' => 'float',
        'order' => 'integer',
    ];
}
