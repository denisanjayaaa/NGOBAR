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

// ⚡ Bolt: Cache selectors outside scroll event to prevent redundant DOM lookups
var $jumbotronImg = $('.jumbotron img');
var $jumbotronH1 = $('.jumbotron h1');
var $jumbotronP = $('.jumbotron p');
var $portfolio = $('.portfolio');
var $thumbnails = $('.portfolio .thumbnail');

// ⚡ Bolt: Track if portfolio animation has loaded to avoid event loop flooding
var isPortfolioLoaded = false;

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
	// ⚡ Bolt: Check flag before queuing more setTimeouts
	if( !isPortfolioLoaded && wScroll > $portfolio.offset().top - 600 ) {
		isPortfolioLoaded = true;
		
		$thumbnails.each(function(i) {
			setTimeout(function() {
				$thumbnails.eq(i).addClass('muncul');
			}, 180 * (i+1))

		});

	}

});










