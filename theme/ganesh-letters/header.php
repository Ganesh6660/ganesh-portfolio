<?php defined( 'ABSPATH' ) || exit; ?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body <?php body_class( is_front_page() ? '' : ( is_singular() || is_404() ? 'read' : 'list' ) ); ?>>
<?php wp_body_open(); ?>
<a class="skip" href="#content"><?php esc_html_e( 'Skip to content', 'ganesh-letters' ); ?></a>
<?php if ( ! is_front_page() ) : ?>
<header class="bar">
	<a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php echo esc_html( gl_get( 'hero_title' ) ); ?></a>
	<nav aria-label="<?php esc_attr_e( 'Main', 'ganesh-letters' ); ?>">
		<?php if ( gl_blog_url() ) : ?>
		<a href="<?php echo esc_url( gl_blog_url() ); ?>"<?php echo is_home() ? ' aria-current="page"' : ''; ?>><?php esc_html_e( 'Blog', 'ganesh-letters' ); ?></a>
		<?php endif; ?>
		<a href="<?php echo esc_url( home_url( '/#contact' ) ); ?>"><?php esc_html_e( 'Contact', 'ganesh-letters' ); ?></a>
	</nav>
</header>
<?php endif; ?>
