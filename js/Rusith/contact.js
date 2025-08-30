var qbox = document.getElementsByClassName("qbox");
var form = document.getElementById("form");
var details = document.getElementById("details");
var editButton = document.getElementById("editBtn");
var sendButton = document.getElementById("sendBtn");
var editButton = document.getElementById("okBtn");
var text;


function validation(){

	var name = document.getElementById("name").value;
	var email = document.getElementById("email").value;
	var subject = document.getElementById("subject").value;
	var message = document.getElementById("message").value;
	var errMessage = document.getElementsByClassName("error");
	var mailformat = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;


	var isNameValid;

	if (name == '' || name.length < 3) {
		text = "*Please enter Your Name";
		errordisplay(0, errMessage, text);
		isNameValid = false;
	} else {
		errorOut(0, errMessage);
		isNameValid = true;
	}



	var isEmailValid;

	if (!email.match(mailformat)) {
		text = "*Please enter a valid email address";
		errordisplay(1, errMessage, text);
		isEmailValid = false;
	} else {
		errorOut(1, errMessage);
		isEmailValid = true;
	}



	var isSubjectValid;

	if (subject == 'default') {
		text = "*Please select a subject.";
		errordisplay(2, errMessage, text);
		isubjectValid = false;
	} else {
		errorOut(2, errMessage);
		isSubjectValid = true;
	}



	var isMessageValid;

	if (message == '' || message.length < 5) {
		text = "*Address required.";
		errordisplay(3, errMessage, text);
		isMessageValid = false;
	} else {
		errorOut(3, errMessage);
		isMessageValid = true;
	}



	if (isNameValid == true && isEmailValid == true && isSubjectValid == true && isMessageValid == true) {

		form.classList.add("form-hide");
		qbox[0].classList.add("qbox-show", "popup");


		details.innerHTML = "Name &emsp; : &nbsp;" + name + "<br><br>Email &emsp;&nbsp; : &nbsp;" + email + "<br><br>Subject &nbsp; : &nbsp;" + subject + "<br><br>Message : <br>&emsp;" + message;

		return false;

	}
	return false;

}

function errordisplay(i, errMessage, text) {
	errMessage[i].style.paddingBottom = "2px";
	errMessage[i].innerHTML = text;
	document.getElementsByClassName("field")[i].style.marginBottom = "5px";
	alert(text);

}

function errorOut(i, errMessage) {
	errMessage[i].style.paddingBottom = "0px";
	errMessage[i].innerHTML = '';
	document.getElementsByClassName("field")[i].style.marginBottom = "15px";
}

function editIt() {
	form.classList.remove("form-hide");
	qbox[0].classList.remove("qbox-show", "popup");
}

function sendIt() {
	qbox[0].classList.remove("qbox-show", "popup");
	qbox[1].classList.add("qbox-show", "popup");
}

function okButton() {
	qbox[1].classList.remove("qbox-show", "popup");
	form.classList.remove("form-hide");
	document.getElementById("name").value = "";
	document.getElementById("email").value = "";
	document.getElementById("subject").value = "default";
	document.getElementById("message").value = "";

}