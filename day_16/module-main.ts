//Approach 1: 

/*import {appname} from "./module"
import {add} from "./module"
import {Formatter} from "./module"
*/

/*
import {appname,add,Formatter} from "./module";  


console.log(appname);
console.log(add(10,20));
console.log(Formatter.toUpper("welcome"));

*/

//Approach 2: 
//Import Everything (Namespace Import)
//This is useful when you want to group everything from a module or avoid listing individual exports.

import * as utils from "./module";

console.log(utils.appname);
console.log(utils.add(10,20));
console.log(utils.Formatter.toUpper("welcome"));