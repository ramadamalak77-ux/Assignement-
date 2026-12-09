 const { log, dir } = require("console");
const path = require("path");
 function logcurrentpath(){
console.log("file",__filename);
console.log("dir",__dirname);
    
 }
logcurrentpath();

const filePath = "/user/files/report.pdf"; 
console.log(path.basename(filePath));


function buildPath({ dir, name, ext }) {
    return path.format({
        dir,
        name,
        ext
    });
}

console.log(
    buildPath({
        dir: "/folder",
        name: "app",
        ext: ".js"
    })
);

function getExtension(filePath) {
    return filePath.slice(filePath.lastIndexOf("."));
}

console.log(getExtension("/docs/readme.md"));

function parsepath(filePath) {
    let parsedPath = path.parse(filePath);
    let filename = parsedPath.name;
    let ext = parsedPath.ext;

    return { Name:filename, Ext: ext };
}

console.log(parsepath("/home/app/main.js"));
function checkpath(filePath){
    return path.isAbsolute(filePath);
}
console.log( path.isAbsolute("c://home/user/file.txt"));

function joinpath(first, second,third)  { 
   return path.join(first,second,third);
}
console.log(path.join("src","commponents","App.js"));

function resolvePath(filePath){
    return path.resolve(filePath);
}
console.log(resolvePath("./index.js"));

const parts = {dir:"/folder1",name:"folder2",ext:"file.txt"};
console.log(path.join(parts.dir,parts.name,parts.ext));

const fs = require("node:fs");
function deletefile(filepath){
    fs.unlink(filePath, (err) => {
        if(err) {
            console.log(err.message);
            return;

        }
console.log("the file.txt is deleted");
    
    });

deletefile("./file.txt");
}
function createfolder(foldername){
    fs.mkdirSync(foldername);
console.log("success");

}

const EventEmitter = require("node:events");
const emitter = new EventEmitter();
emitter.on("start", () => {
   
    console.log("Welcome event triggered!");
});
emitter.emit("start");

const event = new EventEmitter();

event.on("login", (username) => {
   
    console.log("User logged in: " + username);
});
event.emit("login", "Ahmed");

const sourcePath = "./notes.txt";
const fileData = fs.readFileSync(sourcePath, {
    encoding: "utf-8",
    flag: "r"
});
console.log(fileData);


fs.writeFile('./async.txt', 'Async save', (err) => {
    if (err) {
        console.log(err);
    } else {
        console.log('Done');
    }
});


const result = fs.existsSync('./notes.txt');

console.log(result);

const os = require('os');

function getSystemInfo() {
    return {
        Platform: os.platform(),
        Arch: os.arch()
    };
}
console.log(getSystemInfo());

const stream = fs.createReadStream('./big.txt');

stream.on('data', (chunk) => {
    console.log(chunk);
});


const readable = fs.createReadStream("./source.txt");
const writable = fs.createWriteStream("./dest.txt");

readable.on("data", (chunk) => {
    writable.write(chunk);
});

readable.on("end", () => {
    writable.end();
    console.log("File copied using streams");
});
const zlib = require("node:zlib");
const readStream = fs.createReadStream("./data.txt");
const gzip = zlib.createGzip();
const writeStream = fs.createWriteStream("./data.txt.gz");
readStream.pipe(gzip).pipe(writeStream);

writeStream.on("finish", () => {
    console.log("File compressed successfully");
});


const http = require("http");

const server = http.createServer((req, res) => {

  // 1 - Add User
  if (req.method === "POST" && req.url === "/user") {

    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {

      const newUser = JSON.parse(body);

      const users = JSON.parse(
        fs.readFileSync("users.json", "utf8")
      );

      const emailExists = users.find(
        user => user.email === newUser.email
      );

      if (emailExists) {
        return res.end(
          JSON.stringify({
            message: "Email already exists."
          })
        );
      }

      users.push(newUser);

      fs.writeFileSync(
        "users.json",
        JSON.stringify(users, null, 2)
      );

      res.end(
        JSON.stringify({
          message: "User added successfully."
        })
      );
    });
  }

  // 2 - Update User
  else if (req.method === "PATCH" && req.url.startsWith("/user/")) {

    const id = parseInt(req.url.split("/")[2]);

    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {

      const updatedData = JSON.parse(body);

      const users = JSON.parse(
        fs.readFileSync("users.json", "utf8")
      );

      const user = users.find(
        user => user.id === id
      );

      if (!user) {
        return res.end(
          JSON.stringify({
            message: "User ID not found."
          })
        );
      }

      Object.assign(user, updatedData);

      fs.writeFileSync(
        "users.json",
        JSON.stringify(users, null, 2)
      );

      res.end(
        JSON.stringify({
          message: "User updated successfully."
        })
      );
    });
  }

  // 3 - Delete User
  else if (req.method === "DELETE" && req.url.startsWith("/user/")) {

    const id = parseInt(req.url.split("/")[2]);

    const users = JSON.parse(
      fs.readFileSync("users.json", "utf8")
    );

    const user = users.find(
      user => user.id === id
    );

    if (!user) {
      return res.end(
        JSON.stringify({
          message: "User ID not found."
        })
      );
    }

    const updatedUsers = users.filter(
      user => user.id !== id
    );

    fs.writeFileSync(
      "users.json",
      JSON.stringify(updatedUsers, null, 2)
    );

    res.end(
      JSON.stringify({
        message: "User deleted successfully."
      })
    );
  }

  // 4 - Get All Users
  else if (req.method === "GET" && req.url === "/user") {

    const users = JSON.parse(
      fs.readFileSync("users.json", "utf8")
    );

    res.end(
      JSON.stringify(users)
    );
  }

  // 5 - Get User By ID
  else if (req.method === "GET" && req.url.startsWith("/user/")) {

    const id = parseInt(req.url.split("/")[2]);

    const users = JSON.parse(
      fs.readFileSync("users.json", "utf8")
    );

    const user = users.find(
      user => user.id === id
    );

    if (!user) {
      return res.end(
        JSON.stringify({
          message: "User not found."
        })
      );
    }

    res.end(
      JSON.stringify(user)
    );
  }

});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});