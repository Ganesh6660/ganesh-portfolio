<?php
/**
 * Ganesh Letters: setup, assets, search data.
 * The words live in inc/content.php, their editing screen in inc/customizer.php.
 */

defined( 'ABSPATH' ) || exit;

define( 'GL_VERSION', wp_get_theme( get_template() )->get( 'Version' ) );

require get_template_directory() . '/inc/content.php';
require get_template_directory() . '/inc/customizer.php';

add_action( 'after_setup_theme', function () {
	load_theme_textdomain( 'ganesh-letters', get_template_directory() . '/languages' );
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'automatic-feed-links' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'html5', array( 'gallery', 'caption', 'style', 'script', 'navigation-widgets' ) );
} );

/**
 * First activation on a fresh site: make a Home and a Blog page and point WordPress at them.
 * A site that already has a static front page is left alone.
 */
add_action( 'after_switch_theme', function () {
	if ( 'posts' !== get_option( 'show_on_front' ) || get_option( 'page_for_posts' ) ) {
		return;
	}
	$ids = array();
	foreach ( array( 'home' => 'Home', 'blog' => 'Blog' ) as $slug => $title ) {
		$page         = get_page_by_path( $slug );
		$ids[ $slug ] = $page ? $page->ID : wp_insert_post(
			array(
				'post_type'   => 'page',
				'post_status' => 'publish',
				'post_name'   => $slug,
				'post_title'  => $title,
			)
		);
	}
	if ( $ids['home'] && $ids['blog'] ) {
		update_option( 'show_on_front', 'page' );
		update_option( 'page_on_front', $ids['home'] );
		update_option( 'page_for_posts', $ids['blog'] );
	}
} );

add_action( 'wp_enqueue_scripts', function () {
	$dir = get_template_directory_uri();
	wp_enqueue_style( 'gl-base', get_stylesheet_uri(), array(), GL_VERSION );
	wp_add_inline_style(
		'gl-base',
		sprintf( ':root{--night:%s;--orange:%s;--yellow:%s}', gl_color( 'night' ), gl_color( 'orange' ), gl_color( 'yellow' ) )
	);
	if ( is_front_page() ) {
		wp_enqueue_style( 'gl-front', $dir . '/assets/css/front.css', array( 'gl-base' ), GL_VERSION );
		wp_enqueue_script( 'gl-letters', $dir . '/assets/js/letters.js', array(), GL_VERSION, array( 'in_footer' => true, 'strategy' => 'defer' ) );
		// The portfolio is drawn by the theme, so block styles are dead weight here.
		wp_dequeue_style( 'wp-block-library' );
	} else {
		wp_enqueue_style( 'gl-blog', $dir . '/assets/css/blog.css', array( 'gl-base' ), GL_VERSION );
	}
}, 20 );

/** Cache plugins (LiteSpeed on Hostinger and others) must not delay or merge the letters script. */
add_filter( 'script_loader_tag', function ( $tag, $handle ) {
	return 'gl-letters' === $handle ? str_replace( '<script ', '<script data-no-optimize="1" data-no-defer="1" data-cfasync="false" ', $tag ) : $tag;
}, 10, 2 );

add_filter( 'wp_preload_resources', function ( $items ) {
	$items[] = array(
		'href'        => get_template_directory_uri() . '/assets/fonts/anek-latin.woff2',
		'as'          => 'font',
		'type'        => 'font/woff2',
		'crossorigin' => 'anonymous',
	);
	return $items;
} );

/** The portfolio is the home page: name first in the browser tab, no "Home". */
add_filter( 'document_title_parts', function ( $parts ) {
	if ( is_front_page() ) {
		$parts = array( 'title' => gl_get( 'hero_title' ), 'tagline' => gl_get( 'seo_title' ) );
	}
	return array_filter( $parts );
} );

/** Description, share card and Person data. Steps aside when an SEO plugin is active. */
add_action( 'wp_head', function () {
	if ( ! has_site_icon() ) {
		printf( '<link rel="icon" href="%s" type="image/png">' . "\n", esc_url( get_template_directory_uri() . '/assets/icon.png' ) );
	}
	if ( defined( 'WPSEO_VERSION' ) || defined( 'RANK_MATH_VERSION' ) || defined( 'AIOSEO_VERSION' ) || defined( 'SEOPRESS_VERSION' ) ) {
		return;
	}
	$front = is_front_page();
	if ( ! $front && ! is_singular() ) {
		return;
	}
	$title = $front ? wp_get_document_title() : get_the_title();
	$text  = $front ? gl_get( 'seo_text' ) : wp_strip_all_tags( get_the_excerpt( get_queried_object_id() ) );
	$url   = $front ? home_url( '/' ) : get_permalink();
	$image = ! $front && has_post_thumbnail() ? get_the_post_thumbnail_url( null, 'large' ) : get_template_directory_uri() . '/assets/share.jpg';
	if ( $text ) {
		printf( '<meta name="description" content="%s">' . "\n", esc_attr( $text ) );
	}
	if ( $front && ! is_singular() ) {
		printf( '<link rel="canonical" href="%s">' . "\n", esc_url( $url ) );
	}
	$tags = array(
		'og:type'        => $front ? 'website' : 'article',
		'og:title'       => $title,
		'og:description' => $text,
		'og:url'         => $url,
		'og:image'       => $image,
		'og:site_name'   => get_bloginfo( 'name' ),
	);
	if ( false !== strpos( $image, '/assets/share.jpg' ) ) {
		$tags['og:image:width']  = '1200';
		$tags['og:image:height'] = '630';
		$tags['og:image:alt']    = sprintf( /* translators: %s: name */ __( '%s, a portrait made of letters', 'ganesh-letters' ), gl_get( 'hero_title' ) );
	}
	foreach ( array_filter( $tags ) as $name => $value ) {
		printf( '<meta property="%s" content="%s">' . "\n", esc_attr( $name ), esc_attr( $value ) );
	}
	echo '<meta name="twitter:card" content="summary_large_image">' . "\n";
	if ( $front ) {
		echo '<script type="application/ld+json">' . wp_json_encode(
			array(
				'@context'    => 'https://schema.org',
				'@type'       => 'Person',
				'name'        => gl_get( 'hero_title' ),
				'jobTitle'    => 'AI Engineer',
				'url'         => home_url( '/' ),
				'description' => $text,
				'sameAs'      => array_values( array_filter( array( gl_get( 'linkedin' ), gl_get( 'github' ) ) ) ),
			),
			JSON_HEX_TAG | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES
		) . "</script>\n";
	}
}, 5 );
