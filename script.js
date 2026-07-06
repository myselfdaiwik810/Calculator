function age() {
    let birthdate = new Date(document.getElementById("result").value);
    let today = new Date();
    let age = today.getFullYear() - birthdate.getFullYear();
    let month = today.getMonth() - birthdate.getMonth();
    if (month < 0 || (month === 0 && today.getDate() < birthdate.getDate())) {
        age--;
    }
    document.getElementById("output").innerHTML =
        "Your age is: " + age + " years.";
}