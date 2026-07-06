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

// Cache DOM selectors to prevent redundant traversals on every scroll event
var $jumbotronImg = $('.jumbotron img');
var $jumbotronH1 = $('.jumbotron h1');
var $jumbotronP = $('.jumbotron p');
var $portfolio = $('.portfolio');
var $portfolioThumbnails = $('.portfolio .thumbnail');

// Calculate portfolio offset once, assuming static layout
var portfolioOffset = $portfolio.length ? $portfolio.offset().top - 600 : 0;
var isPortfolioAnimated = false; // Flag to prevent multiple queued timeouts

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
	if( !isPortfolioAnimated && $portfolio.length && wScroll > portfolioOffset ) {
		isPortfolioAnimated = true; // Mark as animated to prevent re-queuing
		
		$portfolioThumbnails.each(function(i) {
			setTimeout(function() {
				$portfolioThumbnails.eq(i).addClass('muncul');
			}, 180 * (i+1))

		});

	}

});
