$(document).ready(function(){
   console.log("jQuery is ready!");
    $("#readyStatus").text("jQuery is ready!");
    $("#changeText").click(function() {
        $(".desc").html("<b>New HTML content!</b>");
        $(".desc").css({
            "color": "blue",
            "font-weight": "bold",
            "background": "#fff5fb",
            "padding": "5px 8px",
            "border-radius": "6px"
        });
    });
  $('#hide-btn').on('click', function(){ $('#vis-para').hide(); });
  $('#show-btn').on('click', function(){ $('#vis-para').show(); });
  $('#toggle-btn').on('click', function(){ $('#vis-para').toggle(300); });

  $('#fade-in').on('click', function(){ $('#fade-img').fadeIn(600); });
  $('#fade-out').on('click', function(){ $('#fade-img').fadeOut(600); });
  $('#fade-toggle').on('click', function(){ $('#fade-img').fadeToggle(600); });

  $('#slide-up').on('click', function(){ $('#collapsible').slideUp(400); });
  $('#slide-down').on('click', function(){ $('#collapsible').slideDown(400); });
  $('#slide-toggle').on('click', function(){ $('#collapsible').slideToggle(400); });

  let counter = 3;
  $('#add-item').on('click', function(){
    $('#list').append(`<li class="todo-item">Item ${counter}</li>`);
    counter++;
  });
  $('#remove-item').on('click', function(){
    $('#list li').last().remove();
  });

  const originalSrc = $('#attr-img').attr('src');
  $('#change-src').on('click', function(){ $('#attr-img').attr('src','images/Smoke.jpg'); });
  $('#restore-src').on('click', function(){ $('#attr-img').attr('src', originalSrc); });

  $('#change-href').on('click', function(){
    $('#dyn-link').attr('href','https://wikipedia.org').text('Visit wikipedia.org');
  });
  $('#name').on('input', function(){ $('#live-name').text($(this).val()); });
  $('#email').on('input', function(){ $('#live-email').text($(this).val()); });

  $('#start-animate').on('click', function(){
    $('#box').animate({ width: '140px', height: '140px', left: '120px' }, 800);
  });

  $('#seq-animate').on('click', function(){
    const $b = $('#box');
    const original = { width: $b.width(), height: $b.height(), left: parseInt($b.css('left'))||0, top: parseInt($b.css('top'))||0 };
    $b.animate({ left: '200px' }, 500)
      .animate({ top: '60px' }, 500)
      .animate({ width: '40px', height: '40px' }, 500)
      .animate({ left: original.left+'px', top: original.top+'px', width: original.width+'px', height: original.height+'px' }, 600);
  });

  $('#combined-animate').on('click', function(){
    $('#box').animate({ left: '150px', top: '20px', width: '200px', height: '200px', opacity: 0.4 }, 900, function(){
      $(this).animate({ left: '0px', top: '0px', width: '200px', height: '120px', opacity: 1 }, 600);
    });
  });

  $('.accordion .header').on('click', function(){
    const $content = $(this).next('.content');
    $('.accordion .content').not($content).slideUp(300);
    $content.slideToggle(300);
  }).attr('tabindex', 0);

  $('.accordion .header').on('keydown', function(e){
    if(e.key === 'Enter' || e.key === ' ') $(this).trigger('click');
  });

});
