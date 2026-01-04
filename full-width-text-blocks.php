<?php
/**
 * Plugin Name: Full Width Text Blocks
 * Description: Full-width, single-line text blocks with scaling and marquee effects.
 * Version: 1.0.0
 * Author: 
 * License: GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: full-width-text-blocks
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function fw_text_blocks_register_blocks() {
	$blocks = array(
		__DIR__ . '/build/blocks/headline-banner',
		__DIR__ . '/build/blocks/marquee-text',
		__DIR__ . '/build/blocks/accent-title',
		__DIR__ . '/build/blocks/quote-strip',
	);

	foreach ( $blocks as $block_path ) {
		if ( file_exists( $block_path . '/block.json' ) ) {
			register_block_type( $block_path );
		}
	}
}
add_action( 'init', 'fw_text_blocks_register_blocks' );
