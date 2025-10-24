function required()
{
var empt = document.forms["form"]["name"].value;
var empt2 = document.forms["form"]["email"].value;
var empt3 = document.forms["form"]["message"].value;
if (empt == "")
{
alert("Please fill your name out");
return false;
}
else if (empt2 == ""){
alert("Please type in your email");
return false;
}
else if(empt3 == ""){
return false;
}
else
{
alert('Thank you!');
return true; 
}
}
