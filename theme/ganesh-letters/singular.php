<?php
/** A blog post or a page. */

defined( 'ABSPATH' ) || exit;

get_header();
the_post();
?>
<main id="content" class="wrap">
	<article <?php post_class(); ?>>
		<h1><?php the_title(); ?></h1>
		<?php if ( is_single() ) : ?>
		<p class="meta"><time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date() ); ?></time></p>
		<?php endif; ?>
		<?php if ( has_post_thumbnail() ) : ?>
		<figure class="thumb"><?php the_post_thumbnail( 'large' ); ?></figure>
		<?php endif; ?>
		<div class="prose"><?php the_content(); wp_link_pages(); ?></div>
	</article>
	<?php if ( is_single() ) : ?>
	<nav class="next" aria-label="<?php esc_attr_e( 'More posts', 'ganesh-letters' ); ?>"><?php previous_post_link( '%link' ); next_post_link( '%link' ); ?></nav>
	<?php endif; ?>
</main>
<?php
get_footer();
