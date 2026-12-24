    function add (a,b) {
        return a + b;
    };

     function subtract (a,b) {
        return a - b;
    };

      function multi (a,b) {
        return a * b;
    };

      function div (a,b) {
        return a / b;
    };


   

module.exports ={add, subtract, multi, div, formatCurrency};

 function formatCurrency(amount, currency = "NGN", locale = "en-NG") {
        return new Intl.NumberFormat(locale, {
            style: "currency",
            currency: currency,
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount);
    }