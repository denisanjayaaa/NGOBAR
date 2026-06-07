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

// Cache jQuery selectors outside of the scroll event handler
// This avoids redundant DOM traversals on every scroll event, improving performance.
var $jumbotronImg = $('.jumbotron img');
var $jumbotronH1 = $('.jumbotron h1');
var $jumbotronP = $('.jumbotron p');
var $portfolio = $('.portfolio');
var $thumbnails = $('.portfolio .thumbnail');
var isPortfolioShown = false;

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
	// Use flag to prevent redundant iterations and setTimeout calls
	if( !isPortfolioShown && wScroll > $portfolio.offset().top - 600 ) {
		isPortfolioShown = true;
		
		$thumbnails.each(function(i) {
			var $thumbnail = $(this);
			// Check state to avoid queuing multiple times
			if (!$thumbnail.hasClass('pending') && !$thumbnail.hasClass('muncul')) {
				$thumbnail.addClass('pending');
				setTimeout(function() {
					$thumbnail.addClass('muncul').removeClass('pending');
				}, 180 * (i+1));
			}
		});

	}

});
