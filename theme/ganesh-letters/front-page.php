<?php
/**
 * The portfolio. Text comes from inc/content.php; assets/js/letters.js animates it.
 * Panel order here is scroll order, and data-i on a menu link is the index of its panel.
 */

defined( 'ABSPATH' ) || exit;

get_header();

$screens = gl_visible_screens();
$total   = count( $screens ) + 2; // Opening and Contact.
$blog    = gl_get( 'show_blog' ) ? gl_blog_url() : '';
$cv      = gl_cv_url();
?>
<main id="screens" style="--n:<?php echo (int) $total; ?>">
	<i id="top" style="top:0"></i>
	<?php $i = 0; foreach ( $screens as $id => $screen ) : $i++; ?>
	<i id="<?php echo esc_attr( $id ); ?>" style="top:<?php echo esc_attr( number_format( 100 * $i / $total, 4, '.', '' ) ); ?>%"></i>
	<?php endforeach; ?>
	<i id="contact" style="bottom:0"></i>

	<div id="stage" data-night="<?php echo esc_attr( gl_color( 'night' ) ); ?>" data-orange="<?php echo esc_attr( gl_color( 'orange' ) ); ?>" data-yellow="<?php echo esc_attr( gl_color( 'yellow' ) ); ?>" data-word="<?php echo esc_attr( gl_get( 'contact_word' ) ); ?>">
		<div id="sun" aria-hidden="true"></div>
		<img id="face" class="skip-lazy no-lazy" data-no-lazy="1" loading="eager" decoding="async" src="<?php echo esc_url( gl_photo_url() ); ?>" alt="<?php echo esc_attr( gl_get( 'photo_alt' ) ); ?>">
		<canvas id="gl" aria-hidden="true"></canvas>

		<?php
		ob_start();
		$i = 0;
		foreach ( $screens as $id => $screen ) :
			$i++;
			?>
			<a href="#<?php echo esc_attr( $id ); ?>" data-i="<?php echo (int) $i; ?>"><?php echo esc_html( $screen['title'] ); ?></a>
		<?php endforeach; ?>
		<?php if ( $blog ) : ?>
			<a href="<?php echo esc_url( $blog ); ?>"><?php esc_html_e( 'Blog', 'ganesh-letters' ); ?></a>
		<?php endif; ?>
			<a href="#contact" data-i="<?php echo (int) $total - 1; ?>"><?php esc_html_e( 'Contact', 'ganesh-letters' ); ?></a>
		<?php $menu_links = ob_get_clean(); // Printed twice: the desktop row and the phone sheet. Every part is escaped above. ?>
		<nav aria-label="<?php esc_attr_e( 'Sections', 'ganesh-letters' ); ?>"<?php echo $blog ? ' class="more"' : ''; ?>>
			<?php $first = strtok( trim( gl_get( 'hero_title' ) ), ' ' ); if ( $first ) : ?>
			<a href="#top" class="me"><?php echo esc_html( $first ); ?></a>
			<?php endif; ?>
			<?php echo $menu_links; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		</nav>
		<i id="bar" aria-hidden="true"></i>
		<button id="menu" type="button" aria-expanded="false" aria-controls="sheet" data-open="<?php esc_attr_e( 'Menu', 'ganesh-letters' ); ?>" data-close="<?php esc_attr_e( 'Close', 'ganesh-letters' ); ?>"><?php esc_html_e( 'Menu', 'ganesh-letters' ); ?></button>
		<div id="sheet" role="dialog" aria-modal="true" aria-label="<?php esc_attr_e( 'Sections', 'ganesh-letters' ); ?>" hidden>
			<?php echo $menu_links; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		</div>

		<section class="p on" id="content" data-art="portrait" data-dark>
			<h1><?php echo esc_html( gl_get( 'hero_title' ) ); ?></h1>
			<p><?php echo esc_html( gl_get( 'hero_text' ) ); ?></p>
			<div class="act">
				<button id="re" type="button"><?php echo esc_html( gl_get( 'hero_button' ) ); ?></button>
				<span class="hint" id="hint" data-touch="<?php echo esc_attr( gl_get( 'hero_touch' ) ); ?>"><?php echo esc_html( gl_get( 'hero_hint' ) ); ?></span>
				<?php if ( gl_get( 'hero_link' ) ) : ?>
				<a href="#contact"><?php echo esc_html( gl_get( 'hero_link' ) ); ?> &rarr;</a>
				<?php endif; ?>
			</div>
		</section>

		<?php foreach ( $screens as $id => $screen ) : ?>
		<?php $layout = empty( $screen['layout'] ) ? 'side' : $screen['layout']; ?>
		<section class="p l-<?php echo esc_attr( $layout ); ?>" data-layout="<?php echo esc_attr( $layout ); ?>" data-art="<?php echo esc_attr( $screen['art'] ); ?>"<?php echo empty( $screen['photo'] ) ? '' : ' data-photo="' . esc_url( get_template_directory_uri() . '/assets/' . $screen['photo'] ) . '"'; ?><?php echo empty( $screen['dark'] ) ? '' : ' data-dark'; ?>>
			<h2><?php echo esc_html( $screen['heading'] ? $screen['heading'] : $screen['title'] ); ?></h2>
			<?php if ( $screen['text'] ) : ?>
			<p><?php echo esc_html( $screen['text'] ); ?></p>
			<?php endif; ?>
			<?php if ( $screen['lines'] && 'pairs' === $screen['list'] ) : ?>
			<dl>
				<?php foreach ( $screen['lines'] as $line ) : $pair = array_pad( explode( ':', $line, 2 ), 2, '' ); ?>
				<div><dt><?php echo esc_html( trim( $pair[0] ) ); ?></dt><dd><?php echo esc_html( trim( $pair[1] ) ); ?></dd></div>
				<?php endforeach; ?>
			</dl>
			<?php elseif ( $screen['lines'] && 'motto' === $screen['list'] ) : ?>
				<?php foreach ( $screen['lines'] as $n => $line ) : ?>
			<p<?php echo 0 === $n ? ' class="motto"' : ''; ?>><?php echo esc_html( $line ); ?></p>
				<?php endforeach; ?>
			<?php elseif ( $screen['lines'] && 'note' === $screen['list'] ) : ?>
				<?php foreach ( $screen['lines'] as $line ) : ?>
			<p class="note"><?php echo esc_html( $line ); ?></p>
				<?php endforeach; ?>
			<?php elseif ( $screen['lines'] ) : ?>
			<ul<?php echo 'tags' === $screen['list'] ? ' class="tags"' : ''; ?>>
				<?php foreach ( $screen['lines'] as $line ) : ?>
				<li><?php echo esc_html( $line ); ?></li>
				<?php endforeach; ?>
			</ul>
			<?php endif; ?>
			<?php if ( ! empty( $screen['labels'] ) ) : ?>
			<ul class="marks">
				<?php foreach ( array_slice( $screen['labels'], 0, 2 ) as $label ) : ?>
				<li><?php echo esc_html( $label ); ?></li>
				<?php endforeach; ?>
			</ul>
			<?php endif; ?>
			<?php if ( 'about' === $id && $cv && gl_get( 'cv_label' ) ) : ?>
			<div class="act"><a href="<?php echo esc_url( $cv ); ?>" target="_blank" rel="noopener"><?php echo esc_html( gl_get( 'cv_label' ) ); ?></a></div>
			<?php endif; ?>
		</section>
		<?php endforeach; ?>

		<section class="p long l-side" data-layout="side" data-art="word">
			<h2><?php echo esc_html( gl_get( 'contact_title' ) ); ?></h2>
			<p><?php echo esc_html( gl_get( 'contact_text' ) ); ?></p>
			<div class="act"><?php gl_contact_links(); ?></div>
		</section>
	</div>
</main>
<noscript><style>#screens,#stage{height:auto;position:static}#face{opacity:1;position:static;max-width:100%}#stage nav,.p{position:static}.p{opacity:1;visibility:visible;width:auto;padding:40px var(--pad)}#gl,#re,#hint,#bar,#menu{display:none!important}#stage nav{display:flex!important}</style></noscript>
<?php
get_footer();
