// ⚡ Bolt: Cache DOM selectors outside high-frequency event handlers
const $jumboImg = $('.jumbotron img');
const $jumboH1 = $('.jumbotron h1');
const $jumboP = $('.jumbotron p');
const $portfolio = $('.portfolio');
const $portfolioThumbnails = $('.portfolio .thumbnail');
const portfolioOffset = $portfolio.offset().top - 600;
let isPortfolioVisible = false;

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

$(window).scroll(function(){
	var wScroll = $(this).scrollTop();

	// ⚡ Bolt: Use cached selectors instead of re-querying DOM on every scroll event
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
	// ⚡ Bolt: Use state flag to prevent queuing redundant setTimeouts on every scroll event once visible
	if( !isPortfolioVisible && wScroll > portfolioOffset ) {
		isPortfolioVisible = true;
		
		$portfolioThumbnails.each(function(i) {
			setTimeout(function() {
				$portfolioThumbnails.eq(i).addClass('muncul');
			}, 180 * (i+1))

		});

	}

});
