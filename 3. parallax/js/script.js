// event pada saat link di klik
$('.page-scroll').on('click', function(e){

	// ambil isi href
	var tujuan = $(this).attr('href');
	// tangkap elemen ybs
	var elemenTujuan = $(tujuan);

	// pindahkan scroll
	$('body').animate({
		scrollTop: elemenTujuan.offset().top - 50
	}, 1250, 'easeInOutExpo');

	e.preventDefault();

});

// parallax
$(window).on('load', function(){
	$('.kiri').addClass('kiri-go');
	$('.kanan').addClass('kanan-go')
});

// ⚡ Bolt: Cache DOM selectors outside scroll handler to prevent redundant DOM traversal
var $jumboImg = $('.jumbotron img');
var $jumboH1 = $('.jumbotron h1');
var $jumboP = $('.jumbotron p');
var $portfolio = $('.portfolio');
var $thumbnails = $('.portfolio .thumbnail');

$(window).scroll(function(){
	var wScroll = $(this).scrollTop();

	// ⚡ Bolt: Use cached selectors
	$jumboImg.css({
		'transform': 'translate(0px, '+ wScroll / 4 +'%)'
	});

	$jumboH1.css({
		'transform': 'translate(0px, '+ wScroll / 2 +'%)'
	});

	$jumboP.css({
		'transform': 'translate(0px, '+ wScroll / 1.2 +'%)'
	});


	// portfolio
	// ⚡ Bolt: Check if portfolio section is initialized to prevent duplicate setTimeout loops on every scroll event
	if( !$portfolio.hasClass('is-animating') && wScroll > $portfolio.offset().top - 600 ) {
		// ⚡ Bolt: Add state class
		$portfolio.addClass('is-animating');
		
		$thumbnails.each(function(i) {
			setTimeout(function() {
				$thumbnails.eq(i).addClass('muncul');
			}, 180 * (i+1))

		});

	}

});










