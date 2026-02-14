<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8"/>
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>CANVAS</title>

    <style>
        body { margin: 10; overflow: hidden; background-color: 98
            #fdf2f2; }
        canvas { display: block; }
    </style>
</head>
<body>
    <h1 id="h">
        this is  a project to take user input and print hi user
    </h1>
    <form class="form">
        <p>Plese enter the form </p>
        First Name:<input type="text" id="firstName">
        <br><br>
        Last Name:<input type="text" id="lastName">
        <br><br>
        Email:<input type="text" id="email">
        <br><br>
        Phone number:<input type="text" id="phoneNumb">
        <br><br>
        <button id="submit"> SUBMIT </button>
    </form>
   <script>
    document.getElementById("submit").addEventListener("click", function() {
        event.preventDefault(); 
        let firstName = document.getElementById("firstName").value;
        let lastName = document.getElementById("lastName").value;
        let email = document.getElementById("email").value;
        let phoneNumb = document.getElementById("phoneNumb").value;
        
        document.getElementById("h").innerText = "fuck you "+ firstName+" "+ lastName;
    })

    
   </script>
</body>
</html>
