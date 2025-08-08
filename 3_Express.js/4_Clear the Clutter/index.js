// You have to write Node.js program to clear clutter inside of a directory and organize the content of that directory into diffrent folders

// for example, these file become:

// 1 name.jpg
// 2 name.
// 3 this.pdf
// 4 vishal.zip
// 5 Rohan.zip
// 6 catch.jpg
// vishal.pdf

// this:
// jpg/name.jpg, jpg/cat.jpg
// png/name.png
// zip/vishal.zip 
// pdf/this.pdf  pdf/vishal.pdf
// zop/rohan.zip 

const fs = require("fs");
const path = require("path");

const folderPath = "./clutterFolder"; // jaha cluttered files hain

fs.readdir(folderPath, (err, files) => {
  if (err) {
    console.log("Error reading folder:", err);
    return;
  }

  files.forEach((file) => {
    const fullPath = path.join(folderPath, file);

    fs.stat(fullPath, (err, stats) => {
      if (err) {
        console.log("Error:", err);
        return;
      }

      if (stats.isFile()) {
        const ext = path.extname(file).slice(1); // example: "jpg", "pdf"
        if (!ext) return;

        const extFolder = path.join(folderPath, ext);

        // Agar folder nahi bana to banao
        if (!fs.existsSync(extFolder)) {
          fs.mkdirSync(extFolder);
        }

        // Ab file ko folder me move karo
        const destPath = path.join(extFolder, file);
        fs.rename(fullPath, destPath, (err) => {
          if (err) {
            console.log("Move error:", err);
          } else {
            console.log(`Moved ${file} to ${ext}/`);
          }
        });
      }
    });
  });
});

