<?php
/**
 * Plugin Name: Notices Showcase
 * Description: Simple command that launches a notice message on all admin pages
 * Version: 1.0.0
 */

namespace NoticesShowcase;

// Prevent direct access
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Enqueue assets for the notice functionality
 */
function enqueue_assets() {
	// Enqueue on all admin pages
	wp_enqueue_style( 'wp-components' );

	$asset_file = include plugin_dir_path( __FILE__ ) . 'build/index.asset.php';

	wp_enqueue_script(
		'notices-showcase',
		plugin_dir_url( __FILE__ ) . 'build/index.js',
		$asset_file['dependencies'],
		$asset_file['version'],
		true
	);
	wp_enqueue_style(
		'notices-showcase',
		plugin_dir_url( __FILE__ ) . 'build/index.css',
		array(),
		$asset_file['version']
	);
}
add_action( 'admin_init', __NAMESPACE__ . '\enqueue_assets', 9999 );
