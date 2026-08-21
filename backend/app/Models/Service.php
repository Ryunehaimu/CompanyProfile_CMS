<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'slug',
        'description',
        'icon',
        'is_wide',
        'image_url',
        'equipments',
        'packages',
        'gallery_images',
        'service_type',
        'location',
        'operational_guide',
        'booking_title',
        'booking_note',
        'booking_status_slot',
        'booking_estimation',
        'booking_cta_text',
        'whatsapp_number',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'packages' => 'array',
        'is_wide' => 'boolean',
        'gallery_images' => 'array',
    ];

    /**
     * Get the testimonials for the service.
     */
    public function testimonials()
    {
        return $this->hasMany(Testimonial::class);
    }

    /**
     * Get the route key for the model.
     *
     * @return string
     */
    public function getRouteKeyName()
    {
        return 'slug';
    }
}
