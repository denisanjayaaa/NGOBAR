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

// ⚡ Bolt: Cache jQuery selectors to improve scroll performance by minimizing redundant DOM traversals
var $jumbotronImg = $('.jumbotron img');
var $jumbotronH1 = $('.jumbotron h1');
var $jumbotronP = $('.jumbotron p');
var $portfolio = $('.portfolio');
var $portfolioThumbnails = $('.portfolio .thumbnail');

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
		
		$portfolioThumbnails.each(function(i) {
			var $thumbnail = $(this);
			// ⚡ Bolt: Prevent event loop flooding by checking 'muncul' and using 'pending' state
			if (!$thumbnail.hasClass('muncul') && !$thumbnail.hasClass('pending')) {
				$thumbnail.addClass('pending');
				setTimeout(function() {
					$thumbnail.removeClass('pending').addClass('muncul');
				}, 180 * (i+1));
			}
		});

	}

});
