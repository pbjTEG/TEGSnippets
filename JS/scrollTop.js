// jQuery
jQuery("html, body").animate({scrollTop: jQuery('#myObject').offset().top}, 500);

// Vanilla
document.querySelector('html').scrollTo({top: document.querySelector('#myObject').offsetTop, behavior: 'smooth'});
