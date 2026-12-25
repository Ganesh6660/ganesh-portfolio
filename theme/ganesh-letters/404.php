<?php
defined( 'ABSPATH' ) || exit;

get_header();
?>
<main id="content" class="wrap">
	<h1><?php esc_html_e( 'This page is not here.', 'ganesh-letters' ); ?></h1>
	<p class="meta"><?php esc_html_e( 'The link may be old or mistyped.', 'ganesh-letters' ); ?></p>
	<p class="next"><a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Go to the portfolio', 'ganesh-letters' ); ?></a></p>
</main>
<?php
get_footer();
