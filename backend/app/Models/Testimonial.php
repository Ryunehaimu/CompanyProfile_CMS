<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Testimonial extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'role',
        'rating',
        'content',
        'badge',
        'service_id',
    ];

    /**
     * Get the service associated with this testimonial review.
     */
    public function service()
    {
        return $this->belongsTo(Service::class);
    }
}
