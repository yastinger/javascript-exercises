let user = {};
user["name"] = "John";
user["surname"] = "Smith";
alert(user.name);
user["name"] = "pete";
alert(user.name);
alert("name" in user);
delete user.name;
alert("name" in user);