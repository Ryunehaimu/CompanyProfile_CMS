<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('services', function (Blueprint $table) {
            $table->string('service_type')->nullable()->after('equipments');
            $table->string('location')->nullable()->after('service_type');
            $table->text('operational_guide')->nullable()->after('location');
            $table->string('booking_title')->nullable()->after('operational_guide');
            $table->text('booking_note')->nullable()->after('booking_title');
            $table->string('booking_status_slot')->nullable()->after('booking_note');
            $table->string('booking_estimation')->nullable()->after('booking_status_slot');
            $table->string('booking_cta_text')->nullable()->after('booking_estimation');
            $table->string('whatsapp_number')->nullable()->after('booking_cta_text');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('services', function (Blueprint $table) {
            $table->dropColumn([
                'service_type',
                'location',
                'operational_guide',
                'booking_title',
                'booking_note',
                'booking_status_slot',
                'booking_estimation',
                'booking_cta_text',
                'whatsapp_number',
            ]);
        });
    }
};
