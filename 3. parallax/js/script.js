// ⚡ Bolt: Cache jQuery selectors to optimize performance, avoiding redundant DOM queries in event handlers
var $body = $('body');
var $kiri = $('.kiri');
var $kanan = $('.kanan');
var $jumbotronImg = $('.jumbotron img');
var $jumbotronH1 = $('.jumbotron h1');
var $jumbotronP = $('.jumbotron p');
var $portfolio = $('.portfolio');
var $portfolioThumbnails = $('.portfolio .thumbnail');

// event pada saat link di klik
$('.page-scroll').on('click', function(e){

	// ambil isi href
	var tujuan = $(this).attr('href');
	// tangkap elemen ybs
	var elemenTujuan = $(tujuan);

	// pindahkan scroll
	$body.animate({
		scrollTop: elemenTujuan.offset().top - 50
	}, 1250, 'easeInOutExpo');

	e.preventDefault();

});

// parallax
$(window).on('load', function(){
	$kiri.addClass('kiri-go');
	$kanan.addClass('kanan-go')
});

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
			var $this = $(this);
			// ⚡ Bolt: Prevent redundant timeouts by checking if the class is already added or pending
			if (!$this.hasClass('muncul') && !$this.hasClass('muncul-pending')) {
				// Mark as initialized immediately to avoid adding multiple timeouts before the first one fires
				$this.addClass('muncul-pending');
				setTimeout(function() {
					$this.removeClass('muncul-pending').addClass('muncul');
				}, 180 * (i+1))
			}
		});

	}

});










