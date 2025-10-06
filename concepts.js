//Backend Session 2
// Helps to manage file paths across OS

// const path = require('path');
// console.log(path.basename(__filename)) // Current file name
// console.log(path.dirname(__filename)) // Directory path
// console.log(path.extname(__filename)) // file extension
// console.log(path.join(__dirname, "files", "demo.txt")) //Safe path join

//getting system info (MEmory,CPU, platform)

// const os = require('os')

// console.log("Platform : ", os.platform())
// console.log("CPU cores : ", os.cpus().length)
// console.log("Free memory :", os.freemem())
// console.log("Uptime : ", os.uptime()/3600, "hours")

// Parse and format URLs

const url = require('url')

const myUrl = new URL('https://www.qwertymates.com/mymarket/skworld')

console.log(myUrl.hostname) // www.qwertymates.com
console.log(myUrl.pathname) // path
console.log(myUrl.searchParams.get('name'))