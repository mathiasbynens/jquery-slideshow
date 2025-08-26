/*! http://mths.be/slideshow v1.1.0 updated */
;(function($) {
  $.fn.slideshow = function(options) {
    return this.each(function() {
      var $elem = $(this);

      // Merge defaults, options, and HTML data attributes
      var settings = $.extend({
        timeout: $elem.data("timeout") || 3000, // default 3s
        speed: $elem.data("speed") || 400       // default 400ms
      }, options);

      // Show the first slide
      $elem.children().eq(0).appendTo($elem).show();

      // Iterate through the slides
      setInterval(function() {
        $elem.children().eq(0)
          // Hide the current slide and append it to the end of the image stack
          .hide().appendTo($elem) // As of jQuery 1.3.2, .appendTo() returns the inserted element
          // Fade in the next slide
          .fadeIn(settings.speed);
      }, settings.timeout);
    });
  };
}(jQuery));