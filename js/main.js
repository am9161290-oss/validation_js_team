function ValidateData() {
    var user = document.getElementById("user").value;
    var email = document.getElementById("email").value;
    var pass = document.getElementById("pass").value;
    var confirm = document.getElementById("confirm").value;
    var result = document.getElementById("result");

    result.setAttribute("class", "alert alert-danger text-center");
    if (user == "" && email == "" && pass == "" && confirm == "") {


        result.innerHTML = "Enter Date in Form";
        return false;

    } else if (user.length < 5 || user.length > 15) {
        result.innerHTML = "Enter 5-15 in name";
        return false;
    } else if (email.indexof("@", 1) == -1 || email.indexof(".com") == -1) {
        result.innerHTML = "Enter valid Email ";
        return false;

    } else if (pass.length < 8) {
        result.innerHTML = " week password";
        return false;
    } else if (pass != confirm) {
        result.innerHTML = " Matched password";
        return false;
    }




}