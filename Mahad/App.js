function add(){   
    var a1 = document.getElementById("FvalueA1").style.display="block"
    var a2 =  document.getElementById("SvalueA2").style.display="block"
    var Abutton =  document.getElementById("Abutton").style.display="block"
    var AButton = document.getElementById("AButton").style.display="none"
    var M1Button = document.getElementById("M1Button").style.display="none"
    var DButton = document.getElementById("DButton").style.display="none"
    var M2Button = document.getElementById("M2Button").style.display="none"
}
function minus(){
     var b1 = document.getElementById("FvalueB1").style.display="block"
    var b2 =  document.getElementById("SvalueB2").style.display="block"
    var M1button =  document.getElementById("Bbutton").style.display="block"
    var AButton = document.getElementById("AButton").style.display="none"
    var M1Button = document.getElementById("M1Button").style.display="none"
    var DButton = document.getElementById("DButton").style.display="none"
    var M2Button = document.getElementById("M2Button").style.display="none"
}
function divide(){
    var c1 = document.getElementById("FvalueC1").style.display="block"
    var c2 =  document.getElementById("SvalueC2").style.display="block"
    var M1button =  document.getElementById("Cbutton").style.display="block"
    var AButton = document.getElementById("AButton").style.display="none"
    var M1Button = document.getElementById("M1Button").style.display="none"
    var DButton = document.getElementById("DButton").style.display="none"
    var M2Button = document.getElementById("M2Button").style.display="none"
}
function multiply(){
    var d1 = document.getElementById("FvalueD1").style.display="block"
    var d2 =  document.getElementById("SvalueD2").style.display="block"
    var Dbutton =  document.getElementById("Dbutton").style.display="block"
    var AButton = document.getElementById("AButton").style.display="none"
    var M1Button = document.getElementById("M1Button").style.display="none"
    var DButton = document.getElementById("DButton").style.display="none"
    var M2Button = document.getElementById("M2Button").style.display="none"
}



function addVal(){
    var a1 = document.getElementById("FvalueA1").value;
    var a2 = document.getElementById("SvalueA2").value;

    if (a1 === "" || a2 === ""){
        alert("Fill Both Input");
    }else{
        var result = Number(a1) + Number(a2);
         document.getElementById("result").innerText="Addition result :" + result
    }
}
function minusVal() {
    var b1 = document.getElementById("FvalueB1").value;
    var b2 = document.getElementById("SvalueB2").value;

    if (b1 === "" || b2 === "") {
        alert("Fill both inputs");
    } else {
        var result = Number(b1) - Number(b2);
         document.getElementById("result").innerText="Subtraction result: " + result;
    }
}


function divideVal() {
    var c1 = document.getElementById("FvalueC1").value;
    var c2 = document.getElementById("SvalueC2").value;

    if (c1 === "" || c2 === "") {
        alert("Fill both inputs");
    } else if (Number(c2) === 0) {
        alert("Cannot divide by zero");
    } else {
        var result = Number(c1) / Number(c2);
         document.getElementById("result").innerText="Division result: " + result;
    }
}
function multiplyVal() {
    var d1 = document.getElementById("FvalueD1").value;
    var d2 = document.getElementById("SvalueD2").value;

    if (d1 === "" || d2 === "") {
        alert("Fill both inputs");
    } else {
        var result = Number(d1) * Number(d2);
         document.getElementById("result").innerText="Multiplication result: " + result;
    }
}