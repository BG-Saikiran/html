// fullname = "Saikiran";
// age = 22;
// price = 10.0;
// x = null;
// y = undefined;
//isFollow = false; ->Boolean
// console.log(fullname)


        //js is a dynamically typed language 
        //js is a case sensitive
        //only a letter,underscore(_) or $ should be first character. not soace is allowed.


// let,const& var
// ---------------
        // var : variable can be re-declared & updated. Aglobal scope variable.

        // let : variable canot be re-declared but can be updated. A block scope variable.

        // const : variable cannot be re-declared or updated. a block of variable

        // let name = "saikiran";
        // let age = 22;
        // let totalPrice = 1000;
        // console.log(name)

        //var is the oldest method.we don't use.after 2015 let,const variables are released
        var age = 22;
        var age = 21;
        console.log(age);  // 21  ->variable can be re-declared & updated. 

        // let num = 232;
        // num = 239;
        //console.log(num); //error -> variable canot be re-declared but can be updated


        // const n = 1;
        // n = 3;
        //console.log(n);  //error ->variable cannot be re-declared or updated.


        // let a; -> undefined
        // const a; -> error

        {
            let a = 5;
            console.log(a);  //5
        }

        {
            let a = 10;
            console.log(a);  //10
        }

// DataTypes in JS
// ----------------
        //Number,Strings,Boolean,Undefined,Nill,BrgInt,synbol
        //primitive and non-primitive

//primitive
        //numbers -> int,float
        //string  -> 'js';
        //Boolean  -> True,False
        //undefined -> let x;
        //null  -> x = null;
        //bigint ->  let BigInt("123")  o/p -> 123n
        //symbol  -> let symbol("hello")  o/p -> symbol(hello)
//non-primitive        
        //Objects=>Collection of values -> (arrays,functions)

        const student = {
            fullName : "ahhul Kumar",
            age : 20,
            cgpa : 7.5,
            isPass : true
        };
//  To Access
        //console.log(student["age"]);
        //console.log(student.age);
        // we can modify -> we update the object keys only not object
/*
        const product = {
            productName : "pen",
            rating : 4,
            offer : 5,
            price : 270
        };
        console.log(product);


        const profile = {
            userName : "desentboy",
            posts : 195,
            followers : 587,
            isFollow : true
        };
        console.log(profile); */

// Operators
        //Artimetic Operators -> +,-,*,/,%,// ,**
        let a = 5;
        let b = 2;
        console.log("a+b = ",a+b);      
        //unary operator 
        // increment -> a++(post) or ++a(pre)
        // decrement -> a-- or --a

        //Assignment Operator -> +=,-+,=,**=,%=

        //Comparision Operator -> ==,!=,===(data),!==,>,>=,<,<=

        //Logical Operator -> &&,||,!
        let d = 6;
        let l = 2;
        console.log(d>=l && d===l) //false
        console.log(d<=l || d!==l)  //true
