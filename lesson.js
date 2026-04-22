//npm install express
//npm init -y

const fs = require("fs");
const http = require("http");
const path = require("path");
const os = require("os");

console.log("Core modules");
console.log("fs, http, path, os");
console.log("---------------------------")

//Using OS
console.log("System Information");
console.log("Operating System", os.platform);
console.log("CPU architecture",os.arch);
console.log("Home Directory", os.homedir)
console.log("---------------------------") 

fs.readFile("grizzy.txt", "utf8", (err, data) => {
    if(err){
        console.error(err);
        return;
    }
    console.log("data")
});

const data = fs. readFileSync("")


//writing to file
fs.writeFile("grizzy2.txt","Roof2C to the moon", (err) => {
    if(err) throw err;
    console.log("File Written successfully")
});

const server = http.createServer(req, res) => {
    res.write("Roof2C server");
    res.end();
};

server.listen =(3000, () => {
    console.log("server is running on the https:localhost: 3000")
});