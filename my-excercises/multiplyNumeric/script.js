function multiplyNumeric (obj) {
   for (key in obj) {
      if (typeof(obj[key]) === "number") {
         obj[key] = Number(obj[key]) * 2;
      }
   }
} 


// before the call
let menu = {
  width: 200,
  height: 300,
  title: "My menu"
};

multiplyNumeric(menu);

for (key in menu) {
   alert(menu[key]);
}