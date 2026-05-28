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
// ⚡ Bolt: Cache DOM queries outside scroll handler to prevent redundant traversal on every scroll event
var $window = $(window);
var $jumbotronImg = $('.jumbotron img');
var $jumbotronH1 = $('.jumbotron h1');
var $jumbotronP = $('.jumbotron p');
var $portfolio = $('.portfolio');
var $portfolioThumbnails = $('.portfolio .thumbnail');

$window.on('load', function(){
	$('.kiri').addClass('kiri-go');
	$('.kanan').addClass('kanan-go')
});

$window.scroll(function(){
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
			var $this = $(this);
			// ⚡ Bolt: Check state to avoid queuing redundant setTimeouts which flood event loop on fast scroll
			if (!$this.hasClass('muncul') && !$this.hasClass('pending')) {
				$this.addClass('pending');
				setTimeout(function() {
					$this.addClass('muncul').removeClass('pending');
				}, 180 * (i+1))
			}
		});

	}

});










