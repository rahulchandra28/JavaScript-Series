 // const normalUser = new Object()
 const normalUser = {}
 normalUser.id = "123abc"
 normalUser.name = "Prince"
 normalUser.isLoggedIn = false

 console.log(normalUser);

 const regularUser = {
    email: "princepal@gmail.com",
    fullname: {
        userfullname: {
            firstname: "Prince",
            lastname: "Pal"
        }
    }
 }
 console.log(regularUser.fullname.userfullname.firstname);

 
 
 

 

 const obj1 = {1: "a", 2: "b"}
 const obj2 = {3: "a", 4: "b"}
//  const obj3 ={obj1, obj2}
//  const obj3 = Object.assign({}, obj1, obj2)
 const obj3 = {...obj1, ...obj2}
 console.log(obj3);
 

 const users = [
    {
        id:1,
        email: "princepal@gmail.com"
    },
    {
        id:1,
        email: "princepal@gmail.com"
    }
 ]

 users[1].email
 console.log(normalUser);
 console.log(Object.keys(normalUser));
 console.log(Object.values(normalUser));
 console.log(Object.entries(normalUser));

 console.log(normalUser.hasOwnProperty());

 
 
 
 
 
 

 
 
 
