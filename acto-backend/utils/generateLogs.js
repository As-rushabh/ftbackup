const fs = require("fs");

function getCurrentDate() {
  const today = new Date();
  const day = String(today.getDate()).padStart(2, '0');
  const month = String(today.getMonth() + 1).padStart(2, '0'); // Months are zero-indexed
  const year = today.getFullYear();

  return `${day}-${month}-${year}`;
}

console.log(getCurrentDate());
function create_log(file_name, data) {
  try {
   data = `\n\n\n-----\n ${JSON.stringify(data, null, 2)}`;
    let log_path = `${process.cwd()}/logs`;
    file_name = `${log_path}/${getCurrentDate()}-${file_name}.log`;
    fs.opendir(log_path, (err, dir) => {
      if (err) {
        fs.mkdir(log_path, (err1) => {
          if (err1) {
            console.log("\nerr", err1);
            return 1;
          }
          fs.appendFile(file_name, data, (ee1) => {
            if (ee1) {
              console.log(ee1);
            }
          });
        });
      } else {
        fs.appendFile(file_name, data, (err22) => {
          if (err22) {
            console.log(err22);
          }
        });
        dir.closeSync();
      }
    });
  } catch (e) {
    console.error(e);
  }
}

module.exports = create_log;

