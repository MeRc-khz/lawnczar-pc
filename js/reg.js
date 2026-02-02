//window.onload();
async function login() {
  var e = document.querySelector("#lemail").value;
  var p = document.querySelector("#lpassword").value;
  var stats = document.querySelector("#stats");
  if (e === "" || p === "") {
    stats.innerHTML = "Please try entering your login information";
  } else {
    document.querySelector("#loginbtn").style.display = "none";
    stats.innerHTML = "Please wait while we verify you credentials....";

    try {
      const responseText = await apiRequest("POST", "/auth/login", {
        e: e,
        p: p,
      });
      if (responseText != "checks_out") {
        stats.innerHTML = "username or password is incorrect! " + responseText;
        document.querySelector("#loginbtn").style.display = "block";
      } else {
        document.querySelector("#lucidlay").style.display = "none";
        document.querySelector("#signlog").style.display = "none";
        document.querySelector("#showdial").style.display = "block";
        document.querySelector("#itinerary").style.display = "block";
        document.querySelector("#loginbtn").style.display = "block";
        member_is_ok = true;
        //use a settimeout or setinterval call here to display dial ui for a moment before
      }
    } catch (error) {
      stats.innerHTML = "Error during login request.";
      document.querySelector("#loginbtn").style.display = "block";
    }
  }
}

//lens um and clense im out then send registeration info to signup.php
async function signup() {
  var u = document.querySelector("#uname").value;
  var e = document.querySelector("#email").value;
  var p1 = document.querySelector("#pass1").value;
  var p2 = document.querySelector("#pass2").value;
  var status = document.querySelector("#status");
  if (u === "" || e === "" || p1 === "" || p2 === "") {
    status.innerHTML = "Please, complete the form with your information";
  } else if (p1 != p2) {
    status.innerHTML = "your Passwords do not match";
  } else if (document.querySelector("#terms").style.display == "none") {
    status.innerHTML = "Please review the terms and conditions for the site";
  } else {
    document.querySelector("#createbtn").style.display = "none";
    status.innerHTML = "Please Wait...";

    try {
      const responseText = await apiRequest("POST", "/auth/signup", {
        u: u,
        e: e,
        p: p1,
      });
      if (responseText != "signup_success") {
        status.innerHTML =
          "There was a problem creating your account" + responseText;
        document.querySelector("#createbtn").style.display = "block";
      } else {
        //alert("response success");
        //window.scrollTo(0,0);
        //getById("signupform").innerHTML = "OK "+u+", check your email inbox and junk mail box at <u>"+e+"</u> in a moment to complete the sign up process by activating your account. You will not be able to do anything on the site until you successfully activate your account.";
        document.querySelector("#lucidlay").style.display = "block";
        document.querySelector("#logreg").style.display = "none";
        document.querySelector("#signlog").style.display = "block";
      }
    } catch (error) {
      status.innerHTML = "Error during signup request.";
      document.querySelector("#createbtn").style.display = "block";
    }
  }
}

// check new username against users in the lawnczar database
async function checkuser() {
  var user = document.querySelector("#uname").value;

  if (user !== "") {
    document.querySelector("#ustatus").innerHTML = "checking...";
    try {
      const responseText = await apiRequest("POST", "/auth/check-username", {
        username: user,
      });
      document.querySelector("#ustatus").innerHTML = responseText;
    } catch (error) {
      document.querySelector("#ustatus").innerHTML = "Error checking username";
    }
  }
}

//restricts the character allowed in the username and email fields
function restrict(arg) {
  var field = document.querySelector("#" + arg);
  var regX = new RegExp();
  if (arg == "email") {
    rx = /[' "]/gi;
  } else if (arg == "uname") {
    rx = /[^a-z0-9]/gi;
  }
  field.value = field.value.replace(rx, "");
}
//removes html from the status div or any other tag that calls it
//will be moved to main function js file
function emptyspan(arg) {
  document.querySelector("#" + arg).innerHTML = "";
}
//displays terms and conditions when link is clicked
function openterms() {
  //this shuld call the message popup div to be created later
  document.querySelector("#terms").style.display = "block";
}
