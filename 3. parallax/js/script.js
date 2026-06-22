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
	$('.kanan').addClass('kanan-go');
});

// BOLT PERFORMANCE OPTIMIZATION: Cache jQuery selectors outside of the scroll event handler
// This prevents expensive DOM queries on every scroll event
var $jumbotronImg = $('.jumbotron img');
var $jumbotronH1 = $('.jumbotron h1');
var $jumbotronP = $('.jumbotron p');
var $portfolio = $('.portfolio');
var $portfolioThumbnails = $('.portfolio .thumbnail');

// BOLT PERFORMANCE OPTIMIZATION: Add state tracking flag to prevent repeated setTimeout queueing
var isPortfolioAppeared = false;

$(window).scroll(function(){
	var wScroll = $(this).scrollTop();

	$jumbotronImg.css({
		'transform': 'translate(0px, '+ wScroll / 4 +'%)'
	});

	$jumbotronH1.css({
		'transform': 'translate(0px, '+ wScroll / 2 +'%)'
	});

	$jumbotronP.css({
		'transform': 'translate(0px, '+ wScroll / 1.2 +'%)'
	});

	// portfolio
	if( wScroll > $portfolio.offset().top - 600 ) {
		// BOLT PERFORMANCE OPTIMIZATION: Check state flag
		if (!isPortfolioAppeared) {
			isPortfolioAppeared = true; // Set flag to true so this only runs once

			$portfolioThumbnails.each(function(i) {
				setTimeout(function() {
					$portfolioThumbnails.eq(i).addClass('muncul');
				}, 180 * (i+1));
			});
		}
	}
});
