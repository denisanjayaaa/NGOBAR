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

// Cache jQuery selectors outside the scroll event to prevent redundant DOM traversals (Bolt optimization)
var $jumbotronImg = $('.jumbotron img');
var $jumbotronH1 = $('.jumbotron h1');
var $jumbotronP = $('.jumbotron p');
var $portfolio = $('.portfolio');
var $portfolioThumbnails = $('.portfolio .thumbnail');
// State tracking to prevent redundant setTimeout queuing
var portfolioAnimated = false;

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
	if( !portfolioAnimated && wScroll > $portfolio.offset().top - 600 ) {
		portfolioAnimated = true; // Mark as animated to prevent re-triggering

		$portfolioThumbnails.each(function(i) {
			setTimeout(function() {
				$portfolioThumbnails.eq(i).addClass('muncul');
			}, 180 * (i+1));
		});

	}

});
