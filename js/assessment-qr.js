/**
 * assessment-qr.js
 * Converts the assessment SVG QR code to a PNG data URL for jsPDF embedding.
 * Sets the global ASSESSMENT_QR_DATA_URL once the render is complete.
 */

var ASSESSMENT_QR_DATA_URL = null;

(function () {
  var img = new Image();

  img.onload = function () {
    try {
      var canvas = document.createElement('canvas');
      canvas.width  = 200;
      canvas.height = 200;
      var ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, 200, 200);
      ASSESSMENT_QR_DATA_URL = canvas.toDataURL('image/png');
    } catch (e) {
      ASSESSMENT_QR_DATA_URL = null;
    }
  };

  img.onerror = function () {
    ASSESSMENT_QR_DATA_URL = null;
  };

  img.src = 'images/assessment-qr.svg';
})();
