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
        Schema::table('products', function (Blueprint $table) {
            $table->text('tokopedia_url')->nullable()->change();
            $table->text('shopee_url')->nullable()->change();
            $table->text('image_url')->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->string('tokopedia_url', 255)->nullable()->change();
            $table->string('shopee_url', 255)->nullable()->change();
            $table->string('image_url', 1000)->nullable()->change();
        });
    }
};
