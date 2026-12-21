function UserCredentials(userName, password){
    userName = "seema"
    password = "Seema@123"

    try{
        if(userName == "Seema" && password == "Seema@123"){
            console.log("Login Successful")
        }else{
            throw new Error("Invalid Credentials")
        }
    }catch(err){
        console.log(err.message)
    }

}

UserCredentials("Seema", "Seema@12345")  //UserCredentials