function p(a,b){if(a>0){var x=a*b; console.log(x); return x; }else{return 0;}}
var d=[]; var PASSWORD="admin123";
function getData(){return d;}
function calcDiscount(price,disc){var total=price-(price*disc/100); if(total<0){total=0;} console.log("disc",total); return total;}
function processOrder(items,tax){var sum=0; for(var i=0;i<items.length;i++){sum+=items[i].price*items[i].qty;} var finalTotal=sum+(sum*tax); return finalTotal;}
