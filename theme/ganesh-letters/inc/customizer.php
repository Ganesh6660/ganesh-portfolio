<?php
/**
 * Appearance > Customize > Portfolio. One section per screen, built from inc/content.php.
 */

defined( 'ABSPATH' ) || exit;

add_action( 'customize_register', function ( WP_Customize_Manager $wp ) {
	$wp->add_panel( 'gl', array( 'title' => __( 'Portfolio', 'ganesh-letters' ), 'priority' => 5 ) );

	$clean = array(
		'text'     => 'sanitize_text_field',
		'textarea' => 'sanitize_textarea_field',
		'url'      => 'esc_url_raw',
		'email'    => 'sanitize_email',
		'checkbox' => 'rest_sanitize_boolean',
		'color'    => 'sanitize_hex_color',
		'photo'    => 'absint',
		'file'     => 'absint',
	);

	$section = function ( $id, $title, $fields, $about = '' ) use ( $wp, $clean ) {
		$wp->add_section( "gl_$id", array( 'panel' => 'gl', 'title' => $title, 'description' => $about ) );
		foreach ( $fields as $name => $field ) {
			list( $type, $label ) = $field;
			$args                 = array( 'section' => "gl_$id", 'label' => $label, 'description' => $field[2] ?? '' );
			$wp->add_setting( "gl_$name", array( 'default' => gl_defaults()[ $name ], 'sanitize_callback' => $clean[ $type ] ) );
			if ( 'photo' === $type ) {
				$wp->add_control( new WP_Customize_Media_Control( $wp, "gl_$name", $args + array( 'mime_type' => 'image' ) ) );
			} elseif ( 'file' === $type ) {
				$wp->add_control( new WP_Customize_Media_Control( $wp, "gl_$name", $args + array( 'mime_type' => 'application/pdf' ) ) );
			} elseif ( 'color' === $type ) {
				$wp->add_control( new WP_Customize_Color_Control( $wp, "gl_$name", $args ) );
			} else {
				$wp->add_control( "gl_$name", $args + array( 'type' => $type ) );
			}
		}
	};

	$section( 'look', __( 'Photo and colours', 'ganesh-letters' ), array(
		'photo'     => array( 'photo', __( 'Your photo', 'ganesh-letters' ), __( 'Best result: a square PNG or WebP, head and shoulders, with the background removed. Leave empty for the original portrait.', 'ganesh-letters' ) ),
		'photo_alt' => array( 'text', __( 'Photo description', 'ganesh-letters' ), __( 'Read aloud to people who cannot see it.', 'ganesh-letters' ) ),
		'night'     => array( 'color', __( 'Night', 'ganesh-letters' ) ),
		'orange'    => array( 'color', __( 'First light', 'ganesh-letters' ) ),
		'yellow'    => array( 'color', __( 'Full sun', 'ganesh-letters' ), __( 'Text on the bright screens is black, so keep both light colours bright.', 'ganesh-letters' ) ),
	) );

	$section( 'hero', __( 'Opening', 'ganesh-letters' ), array(
		'hero_title'  => array( 'text', __( 'Name', 'ganesh-letters' ) ),
		'hero_text'   => array( 'textarea', __( 'Introduction', 'ganesh-letters' ) ),
		'hero_button' => array( 'text', __( 'Button', 'ganesh-letters' ) ),
		'hero_link'   => array( 'text', __( 'Link to Contact', 'ganesh-letters' ), __( 'Shown after the hint. Leave empty to hide it.', 'ganesh-letters' ) ),
		'hero_hint'   => array( 'text', __( 'Hint beside the button', 'ganesh-letters' ) ),
		'hero_touch'  => array( 'text', __( 'The same hint on phones', 'ganesh-letters' ) ),
	) );

	foreach ( gl_screens() as $id => $screen ) {
		$heading = isset( $screen['heading'] ) ? array( "{$id}_heading" => array( 'text', __( 'Heading on the screen', 'ganesh-letters' ), __( 'The menu keeps the short title. Leave empty to show the title here too.', 'ganesh-letters' ) ) ) : array();
		$section( $id, $screen['title'], array(
			"{$id}_title" => array( 'text', __( 'Title', 'ganesh-letters' ), __( 'Shown in the menu.', 'ganesh-letters' ) ),
		) + $heading + array(
			"{$id}_text"  => array( 'textarea', __( 'Text', 'ganesh-letters' ) ),
			"{$id}_lines" => array( 'textarea', __( 'List', 'ganesh-letters' ), gl_list_hint( $screen['list'] ) ),
		) + ( isset( $screen['labels'] ) ? array( "{$id}_labels" => array( 'textarea', __( 'Labels on the picture', 'ganesh-letters' ), __( 'One short caption per line, two at most. Hidden on phones.', 'ganesh-letters' ) ) ) : array() ), __( 'Empty the title to hide this screen.', 'ganesh-letters' ) );
	}

	$section( 'contact', __( 'Contact', 'ganesh-letters' ), array(
		'contact_title' => array( 'text', __( 'Title', 'ganesh-letters' ) ),
		'contact_text'  => array( 'textarea', __( 'Text', 'ganesh-letters' ) ),
		'email'         => array( 'email', __( 'Email', 'ganesh-letters' ), __( 'Shown as the first link. Leave empty to hide it.', 'ganesh-letters' ) ),
		'linkedin'      => array( 'url', __( 'LinkedIn address', 'ganesh-letters' ) ),
		'github'        => array( 'url', __( 'GitHub address', 'ganesh-letters' ) ),
		'contact_word'  => array( 'text', __( 'Word made of letters', 'ganesh-letters' ) ),
	) );

	$section( 'cv', __( 'CV', 'ganesh-letters' ), array(
		'cv'       => array( 'file', __( 'CV file (PDF)', 'ganesh-letters' ), __( 'Linked at the end of the About screen. Choose a new file any time to replace it. Anyone can open and search this file, so leave out your phone number and home address.', 'ganesh-letters' ) ),
		'cv_label' => array( 'text', __( 'Link text', 'ganesh-letters' ) ),
	) );

	$section( 'extra', __( 'Blog and search', 'ganesh-letters' ), array(
		'show_blog'  => array( 'checkbox', __( 'Show Blog in the menu', 'ganesh-letters' ), __( 'Turn on after your first real post.', 'ganesh-letters' ) ),
		'blog_intro' => array( 'textarea', __( 'Line under the Blog title', 'ganesh-letters' ) ),
		'seo_title'  => array( 'text', __( 'Browser tab, after your name', 'ganesh-letters' ) ),
		'seo_text'   => array( 'textarea', __( 'Description for Google and shared links', 'ganesh-letters' ), __( 'About 150 characters.', 'ganesh-letters' ) ),
	) );
} );

/** The help text under a screen's List field. */
function gl_list_hint( $list ) {
	$hints = array(
		'pairs' => __( 'One per line, written as Label: text', 'ganesh-letters' ),
		'motto' => __( 'The first line is shown large. Any more lines are shown as normal text below it.', 'ganesh-letters' ),
		'tags'  => __( 'One per line, shown as /tags. Four short ones fit best.', 'ganesh-letters' ),
		'note'  => __( 'Each line is a short sentence, shown small.', 'ganesh-letters' ),
	);
	return isset( $hints[ $list ] ) ? $hints[ $list ] : __( 'One per line. Four short ones fit best.', 'ganesh-letters' );
}
