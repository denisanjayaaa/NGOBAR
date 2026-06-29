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

// Cache jQuery selectors to prevent redundant DOM queries during high-frequency scroll events
var $jumboImg = $('.jumbotron img');
var $jumboH1 = $('.jumbotron h1');
var $jumboP = $('.jumbotron p');
var $portfolio = $('.portfolio');
var $portfolioThumbnails = $('.portfolio .thumbnail');

// Prevent queuing redundant setTimeouts in scroll handler
var isPortfolioMuncul = false;

$(window).scroll(function(){
	var wScroll = $(this).scrollTop();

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
	if( !isPortfolioMuncul && wScroll > $portfolio.offset().top - 600 ) {
		isPortfolioMuncul = true;
		
		$portfolioThumbnails.each(function(i) {
			setTimeout(function() {
				$portfolioThumbnails.eq(i).addClass('muncul');
			}, 180 * (i+1))

		});

	}

});
