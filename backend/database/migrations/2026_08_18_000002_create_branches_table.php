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
        Schema::create('branches', function (Blueprint $table) {
            $table->id();
            $table->string('city_id')->unique(); // e.g. "jakarta", "medan"
            $table->string('name'); // e.g. "HQ Jakarta Selatan"
            $table->string('island'); // e.g. "Jawa", "Sumatera"
            $table->string('address');
            $table->string('phone');
            $table->string('hours');
            $table->integer('active_staff')->default(0);
            $table->float('coord_x')->default(50); // SVG coordinate percent X
            $table->float('coord_y')->default(50); // SVG coordinate percent Y
            $table->integer('order')->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('branches');
    }
};
