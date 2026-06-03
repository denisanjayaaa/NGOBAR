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

// ⚡ Bolt: Cache DOM selectors outside high-frequency event listeners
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
	if( wScroll > $portfolio.offset().top - 600 ) {
		
		$thumbnails.each(function(i) {
			var $thumb = $(this);
			// ⚡ Bolt: Prevent redundant timeouts using a state flag class
			if (!$thumb.hasClass('muncul') && !$thumb.hasClass('pending')) {
				$thumb.addClass('pending');
				setTimeout(function() {
					$thumb.addClass('muncul').removeClass('pending');
				}, 180 * (i+1))
			}
		});

	}

});










