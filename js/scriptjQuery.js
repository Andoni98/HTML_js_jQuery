'use-strict'
$().ready(function(){
    console.log("jQuery cargado correctamente");

//Selector ID//
var parrafo = $("#parrafo1");
console.log(parrafo)
parrafo.css("background","red")
//Selector Clase//
var parrafoClass = $(".parrafo");
parrafoClass.css("border","5px dashed black");
//Selector Etiqueta//
var todosParrafos = $('p');
console.log(todosParrafos)
//Selector Atributo//
$('[title=Google]').css("background","blue")
$('[title=w3schools]').css("background","yellow")
//Eventos click y doble click
var parrafo1 = $("#parrafo")
parrafo1.click(function(){
    $(this).css("background","yellow")
});
var parrafo1 = $("#parrafo")
parrafo1.dblclick(function(){
    $(this).css("background","white")
    .css("color","blue")
});
//Eventos raton
var parrafo2 = $("#parrafo5")
/*parrafo2.mouseover(function(){
    $(this).css("background","green")
});
parrafo2.mouseout(function(){
    $(this).css("background","blue")
});*/
//Hover
parrafo2.hover(cambiarVerde,cambiarAzul);
function cambiarVerde(){
    $(this).css("background","green")
}
function cambiarAzul(){
    $(this).css("background","blue")
}
//Focus y Blur
var nombre = $("#nombre")
nombre.focus(function(){
    $(this).css("border","5px solid green")
});
nombre.blur(function(){
    $(this).css("border","5px solid green")
    let valor= $(this).val();
    alert(valor)
});
});