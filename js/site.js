// JavaScript Document

// NAV SLIDER -----
$("#nav-logo").click(function () {
  $("#nav-container").toggle("slide");
});
$("#nav-container").click(function () {
  $("#nav-container").toggle("slide");
});

// FILTER PROJECTS -----
function displayFilter(){
  $("#filter").toggle("slide");
}


$("#filter :checkbox").click(function () {
  var _showAll = $(".project").css('opacity', '1');
  if ($('#filter input:checkbox:checked').length > 0) {
    $(".project").css('opacity', '.2');
    $("#filter :checkbox:checked").each(function () {
      $("." + $(this).val()).css('opacity', '1');
    });
  } else {
    _showAll;
  }
});


$('.project a').click(function() { 
		$(".project-highlight").hide(); 
		$("#" + $(this).attr("name")).show();
    });

//$(window).on('scroll', function() {var x = $(window).scrollTop();
//    $('.card-bg').css('background-position', 100 + parseInt(x / 30, 0) + '% ');
//});


$('.project').on({
    mouseenter: function() {
	    $(this).find('.card-bg').css('background-size', '-=5%'); 

    },
    mouseleave: function() {
	    $(this).find('.card-bg').css('background-size', '+=5%');
    }
});