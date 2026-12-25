<?php
/** Blog list, also used for categories, tags and search. */

defined( 'ABSPATH' ) || exit;

get_header();
?>
<main id="content" class="wrap">
	<h1><?php
	if ( is_search() ) {
		/* translators: %s: search words */
		printf( esc_html__( 'Search: %s', 'ganesh-letters' ), esc_html( get_search_query() ) );
	} elseif ( is_archive() ) {
		echo esc_html( wp_strip_all_tags( get_the_archive_title() ) );
	} else {
		esc_html_e( 'Blog', 'ganesh-letters' );
	}
	?></h1>
	<?php if ( is_home() && gl_get( 'blog_intro' ) ) : ?>
	<p class="intro"><?php echo esc_html( gl_get( 'blog_intro' ) ); ?></p>
	<?php endif; ?>

	<?php if ( have_posts() ) : ?>
	<ul class="posts">
		<?php while ( have_posts() ) : the_post(); ?>
		<li><a href="<?php the_permalink(); ?>">
			<h2><?php the_title(); ?></h2>
			<time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date() ); ?></time>
			<p><?php echo esc_html( wp_trim_words( get_the_excerpt(), 26 ) ); ?></p>
		</a></li>
		<?php endwhile; ?>
	</ul>
	<div class="pager"><?php previous_posts_link( esc_html__( 'Newer posts', 'ganesh-letters' ) ); next_posts_link( esc_html__( 'Older posts', 'ganesh-letters' ) ); ?></div>
	<?php else : ?>
	<p class="intro"><?php esc_html_e( 'Nothing here yet.', 'ganesh-letters' ); ?></p>
	<?php endif; ?>
</main>
<?php
get_footer();
