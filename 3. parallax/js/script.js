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
// ⚡ Bolt: Cache DOM elements to prevent redundant querying on every scroll event
var $jumboImg = $('.jumbotron img');
var $jumboH1 = $('.jumbotron h1');
var $jumboP = $('.jumbotron p');
var $portfolio = $('.portfolio');
var $thumbnails = $('.portfolio .thumbnail');

var portfolioOffset = $portfolio.length ? $portfolio.offset().top - 600 : 0;
// ⚡ Bolt: State flag to prevent redundant setTimeouts from flooding event loop
var isPortfolioAnimated = false;

$(window).on('load', function(){
	$('.kiri').addClass('kiri-go');
	$('.kanan').addClass('kanan-go')
});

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
	// ⚡ Bolt: Only run animation loop once when threshold is met
	if( !isPortfolioAnimated && $portfolio.length && wScroll > portfolioOffset ) {
		isPortfolioAnimated = true;
		
		$thumbnails.each(function(i) {
			var $thumb = $(this); // ⚡ Bolt: Cache $(this) to avoid re-querying by index
			setTimeout(function() {
				$thumb.addClass('muncul');
			}, 180 * (i+1))

		});

	}

});










