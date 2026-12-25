<?php defined( 'ABSPATH' ) || exit; ?>
<?php if ( ! is_front_page() ) : ?>
<footer class="foot">
	<span>© <?php echo esc_html( wp_date( 'Y' ) . ' ' . gl_get( 'hero_title' ) ); ?></span>
	<?php gl_contact_links(); ?>
</footer>
<?php endif; ?>
<?php wp_footer(); ?>
</body>
</html>
