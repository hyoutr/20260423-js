const button =$("#btn");
console.log(button);
const title = $("#title");
const test = $("#text");


button.click(function(){
    title.text("クリックされました");
    title.css("color","yellow");
    text.hide(); 
});