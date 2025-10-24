//Create Folder 
//npm init -y
// npm i express
//Create instance express
//Provide Port: 
//basic Route /


//create instance of this expressjs , this will allow us to create a server 


//http methods : 
//GET => retrive data;
//POST => Create / insert data ;
// PUT => completly update data;
//PATCH=> Partially update Data;
//DELETE => Delete data;


//basic Routing
// app.get('/',(req,res) => {
//     res.send("<h1>WELCOME TO HOME </h1>");
// });

// app.get("/about", (req, res) => {
//     res.send("<h1>About </h1>")
// });

// app.get("/contact", (req, res) => {
//     res.send("<h1>Contact Page </h1>");
// })


//String Pattern Path

// app.get(/^ab?cd$/,(req,res) => {
//     res.send("If the user will hit (acd) or (abcd) then this will run !");
// });


//Regex
// app.get(/^\/users\/[0-9]{4}$/,(req,res) => {
//     res.send("WORKING");
// })

//nested routes

// app.get('/products/product/product-details',(req,res) => {
//     res.send("this code will only run if you provide /products/product/product-details")
// });

//

// app.get('/double-cb', (req,res,next) => {
//     // res.send("single call back")
//     console.log("first callback")
//     next();//help us to jump from one arrow funcvtion to next one 
// },(req,res) => {
//     res.send("Second callback")
// })


//array of callback function
// const cb1 = (req,res,next) => {
//     console.log('first callback');
//     next();
// }

// const cb2 = (req,res,next) => {
//     console.log('second callback');
    
//     next();
// }
// const cb3 = (req,res,next) => {
//     console.log('third callback');
//     // res.send("Array of callbacks ")
//     next();
// }


// app.get('/array-cb', [cb1,cb2,cb3],(req,res,next) => {
//     console.log('fourth callback');
//     next();
// }, (req,res) => {
//     console.log("fifth call back ");
//     res.send("Crazyness");

// });


//ugly code 
// app.get('/student',(req,res) =>{
//     res.send("all student");
// })

// app.post('/student',(req,res) =>{
//     res.send("add new student");
// })


// app.put('/student',(req,res) =>{
//     res.send("Update students");
// })

// app.delete('/student',(req,res) =>{
//     res.send("Delete students");
// })


//Refactor

// app.route() us it to avoid dublicate code

// app.route('/student')
// .get((req,res) => {res.send("all the student")})
// .post((req,res) => res.send("add the students"))
// .put((req,res) => res.send("Update students"))
// .delete((req,res) => res.send("Delete the students"));


//1.Creates routes folder and put your routes in a seperate file 
//2.Create instance of express.router()
//3. instead of app. method change that to router.method;
//4. Export Router
//5. Import router
//6.use the (app.use) built-in middleware & provide your routes.



// import express from 'express';
// import students from "./routes/student.js";
// import teachers from "./routes/teacher.js";


// const app = express();

// // app.use() this will lets us run our middleware for every route

// app.use('/students',students);
// app.use('/teachers',teachers);







//ROute Params:use to capture the value specified at thier position in the url //ecomerce/products/iphone/:iphoneID

// app.get('/ecom/products/iphones/:model', (req,res) => {
//     //destructing 
//     const {model} = req.params;

//     res.send(`Iphone ${model} Pro Max`);

    // res.send("Iphone",req.params.model,"Pro max");
// })


//we can also provide multiple routes

// app.get("/product/:catogary/:id",(req,res) => {
//     const {catogary, id} = req.params;
//     res.send(`Product Catogary (${catogary}) & product id (${id})`);
// })

// app.get("/product/order/:day/:month/:year",(req,res) => {
//     const {day,month,year} = req.params;
//     res.send(`Product ordered on (${day}/${month}/${year})`);
// })


//app.params functtion is use to add the callback trigger to raw parameters and its is commanly use to  check the existence of the data requested related to the same route param


// app.param("id", (req,res,next, id) => {
//     console.log(`id : ${id}`);
//     next()
// })

// app.get('/user/:id', (req,res) => {
//     console.log('this is User ID path');
//     res.send("Response OK")
// })


// import student from "./route/student.js";
// const app = express();

// app.use('/student',student)



//Query Strings: it si the part of the url that follows question mark



// app.get('/product',(req,res) => {
//     // res.send(`Response Ok ${req.query.category}`);\

//     const {category,id} = req.query;

//     res.send(`product category : ${category} & product id: ${id}`);
// })




//sending data from backend to frontend


// import userCredentials from "./middlewares/logs.js";


/*
-request
-middleware
-response

*/

// app.use(userCredentials);//allow us to use middleware for everyrequest here

// app.get("/",(req,res) => {
//     res.send("<h2> Hello Admin </h2>");
// });


// app.get("/about",(req,res) => {
//     res.send("<h2> About Section </h2>");
// });



// app.get("/contact",(req,res) => {
//     res.send("<h2> Contact page</h2>");
// });



//how to render html , css file 



// import express from "express";
// import path from 'path';


// app.use(express.static('./public'))//this is a builtin middleware function it allow us to serve our static files
// app.get('/',(req,res) => {
//     res.sendFile(path.join(process.cwd(), "./public/index.html"));

// })





import express from "express";
import {join} from "path";
import routes from "./Router/routes.js"
const app = express();


app.set("view engine", "ejs");//this will the expressjs that we are using ejs

// app.use(express.static(join(process.cwd(),"public")))

app.use('/', routes);

app.listen(3000,() => console.log("server up baby!"));
