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

// ⚡ Bolt: Cache jQuery selectors to prevent redundant DOM queries on every scroll event
var $jumbotronImg = $('.jumbotron img');
var $jumbotronH1 = $('.jumbotron h1');
var $jumbotronP = $('.jumbotron p');
var $portfolio = $('.portfolio');
var $thumbnails = $('.portfolio .thumbnail');

$(window).on('load', function(){
	$('.kiri').addClass('kiri-go');
	$('.kanan').addClass('kanan-go')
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
	// ⚡ Bolt: Add state check (!hasClass('muncul-pending')) to prevent queuing redundant
	// setTimeout calls on every scroll event once the threshold is met
	if( wScroll > $portfolio.offset().top - 600 ) {
		if (!$portfolio.hasClass('muncul-pending')) {
			$portfolio.addClass('muncul-pending');
			$thumbnails.each(function(i) {
				setTimeout(function() {
					$thumbnails.eq(i).addClass('muncul');
				}, 180 * (i+1))
			});
		}
	}

});










