<?php
/**
 * The content of the portfolio: every default text, and helpers to read them.
 * Anything typed in Appearance > Customize > Portfolio replaces the default here.
 */

defined( 'ABSPATH' ) || exit;

/**
 * The screens between the opening and Contact, in scroll order.
 * photo   = a picture in assets/, made of letters like the portrait. art names its framing in PHOTO in assets/js/letters.js.
 *           Screens without a photo use art = a drawing in ART (browser, phone, chat, wave, type, tools, glasses, hand, hands, word).
 * layout  = where text and picture sit: side, left, big, wall, statement, centre or voice (see assets/css/front.css)
 * heading = optional longer heading on the screen; the menu keeps the short title
 * labels  = optional short captions pointing at the picture, one per line (where they point is set in PHOTO)
 * The About screen also shows the CV link, when a CV file is chosen.
 * dark = true keeps the screen on the night side; the sun rises before the first screen without it.
 * list = 'items' (one per line), 'tags' (one per line, shown as /tags), 'pairs' (one "Label: text" per line),
 *        'note' (each line a small sentence) or 'motto' (the first line large, later lines as normal text)
 * A screen with an empty title is not shown.
 */
function gl_screens() {
	return array(
		'ai'       => array(
			'art'     => 'call',
			'photo'   => 'ai.webp',
			'layout'  => 'voice',
			'dark'    => true,
			'title'   => 'AI',
			'heading' => 'I build AI that picks up the phone.',
			'text'    => 'In Indian languages, and English.',
			'list'    => 'tags',
			'lines'   => "answers calls\nbooks appointments\nfollows up\nspeaks your customer's language",
			'labels'  => "Speaks Indian languages and English\nPicks up day and night",
		),
		'apps'     => array(
			'art'     => 'apps',
			'photo'   => 'apps.webp',
			'layout'  => 'side',
			'title'   => 'Apps',
			'heading' => 'Your idea, in their pocket.',
			'text'    => 'Bring me the idea, even if it is one line. I turn it into screens you can tap, then into a working app.',
			'list'    => 'tags',
			'lines'   => "Android apps\nWeb apps\nAdmin dashboards\nBackends and APIs",
		),
		'websites' => array(
			'art'    => 'laptop',
			'photo'  => 'websites.webp',
			'layout' => 'big',
			'title'  => 'Websites',
			'text'   => 'I design it, write it, build it and put it online. You talk to one person from the first call to launch day.',
			'list'   => 'tags',
			'lines'  => "Business websites\nLanding pages\nOnline shops\nRedesigns\nCopy and SEO included",
		),
		'skills'   => array(
			'art'    => 'code',
			'photo'  => 'skills.webp',
			'layout' => 'wall',
			'title'  => 'Skills',
			'text'   => '',
			'list'   => 'pairs',
			'lines'  => "AI: LLM apps, multi-step AI workflows, prompt design\nVoice: Real-time voice agents and automated calls\nFrontend: React, TypeScript, WordPress\nBackend: Python, FastAPI, Django, Node.js\nDesign: UI and UX, SEO, writing\nTools: Docker, Git, Linux, testing",
		),
		'about'    => array(
			'art'    => 'desk',
			'photo'  => 'about.webp',
			'layout' => 'left',
			'title'  => 'About',
			'text'   => 'I started building websites for real clients in college. Today I build AI products: real-time voice agents, LLM workflows and the apps around them. I care how things look as much as how they work, and I use AI every day, which is how one person can handle the whole job.',
			'list'   => 'note',
			'lines'  => 'Selected work: coming soon.',
			'labels' => "Where it all gets built\nUsually after dark",
		),
	);
}

/** Every setting and its default, as name => value. */
function gl_defaults() {
	static $all = null;
	if ( null !== $all ) {
		return $all;
	}
	$all = array(
		'photo'         => 0,
		'photo_alt'     => 'Illustrated portrait of Ganesh: curly dark hair, glasses, striped polo shirt',
		'night'         => '#000000',
		'orange'        => '#ff5c00',
		'yellow'        => '#ffd900',
		'hero_title'    => 'Ganesh Pattanshetti',
		'hero_text'     => 'I build AI agents, apps and websites. One person, from India, for clients anywhere.',
		'hero_button'   => 'Regenerate me',
		'hero_link'     => 'Work with me',
		'hero_hint'     => 'or move the light',
		'hero_touch'    => 'or drag the light',
		'contact_title' => 'Tell me what you want made.',
		'contact_text'  => 'No nonsense. A few lines are enough: what it is, who it is for and when you need it.',
		'contact_word'  => 'नमस्ते',
		'email'         => 'ganesh@pattanshetti.com',
		'cv'            => 0,
		'cv_label'      => 'Recruiters: my CV',
		'linkedin'      => 'https://linkedin.com/in/ganesh-pattanshetti',
		'github'        => 'https://github.com/Ganesh6660',
		'show_blog'     => false,
		'blog_intro'    => '',
		'seo_title'     => 'AI agents, apps and websites',
		'seo_text'      => 'Ganesh Pattanshetti builds AI agents, voice agents, apps and websites for clients anywhere. From India.',
	);
	foreach ( gl_screens() as $id => $screen ) {
		foreach ( array( 'title', 'heading', 'text', 'lines', 'labels' ) as $part ) {
			if ( isset( $screen[ $part ] ) ) {
				$all[ "{$id}_{$part}" ] = $screen[ $part ];
			}
		}
	}
	return $all;
}

function gl_get( $name ) {
	return get_theme_mod( "gl_$name", gl_defaults()[ $name ] );
}

/** A colour that is always a full #rrggbb, which the letters script needs. */
function gl_color( $name ) {
	$hex = sanitize_hex_color( gl_get( $name ) );
	if ( $hex && 4 === strlen( $hex ) ) {
		$hex = '#' . $hex[1] . $hex[1] . $hex[2] . $hex[2] . $hex[3] . $hex[3];
	}
	return $hex ? $hex : gl_defaults()[ $name ];
}

/** Non-empty lines of a setting. */
function gl_lines( $name ) {
	return array_values( array_filter( array_map( 'trim', preg_split( '/\R/u', (string) gl_get( $name ) ) ), 'strlen' ) );
}

function gl_photo_url() {
	$url = gl_get( 'photo' ) ? wp_get_attachment_image_url( (int) gl_get( 'photo' ), 'large' ) : '';
	return $url ? $url : get_template_directory_uri() . '/assets/portrait.webp';
}

/** The CV file chosen in the Customizer, or an empty string. */
function gl_cv_url() {
	$id = (int) gl_get( 'cv' );
	return $id ? (string) wp_get_attachment_url( $id ) : '';
}

function gl_blog_url() {
	$id = (int) get_option( 'page_for_posts' );
	return $id ? get_permalink( $id ) : '';
}

/** Screens that have a title, ready to print. */
function gl_visible_screens() {
	$out = array();
	foreach ( gl_screens() as $id => $screen ) {
		$title = trim( gl_get( "{$id}_title" ) );
		if ( '' !== $title ) {
			$out[ $id ] = array_merge( $screen, array( 'title' => $title, 'heading' => isset( $screen['heading'] ) ? trim( gl_get( "{$id}_heading" ) ) : '', 'labels' => isset( $screen['labels'] ) ? gl_lines( "{$id}_labels" ) : array(), 'text' => gl_get( "{$id}_text" ), 'lines' => gl_lines( "{$id}_lines" ) ) );
		}
	}
	return $out;
}

/** Email, LinkedIn and GitHub links. Used on the Contact screen and in the blog footer. */
function gl_contact_links() {
	$email = gl_get( 'email' );
	if ( $email ) {
		printf( '<a class="mail" href="%s">%s</a>', esc_url( 'mailto:' . antispambot( $email ) ), esc_html( antispambot( $email ) ) );
	}
	if ( gl_get( 'linkedin' ) ) {
		printf( '<a href="%s" target="_blank" rel="me noopener">%s</a>', esc_url( gl_get( 'linkedin' ) ), esc_html( $email ? __( 'LinkedIn', 'ganesh-letters' ) : __( 'Message me on LinkedIn', 'ganesh-letters' ) ) );
	}
	if ( gl_get( 'github' ) ) {
		printf( '<a href="%s" target="_blank" rel="me noopener">%s</a>', esc_url( gl_get( 'github' ) ), esc_html__( 'GitHub', 'ganesh-letters' ) );
	}
}
