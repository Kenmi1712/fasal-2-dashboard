// format date to yyyy-mm-dd
function dateToYYYYMMDDString(date) {
  var d = new Date();

  // check if date is a string or a date object
  if (typeof date === "string") {
    d = new Date(parseInt(date) * 1000);
  } else if (typeof date === "number") {
    d = new Date(date * 1000);
  }

  month = "" + (d.getMonth() + 1);
  day = "" + d.getDate();
  year = d.getFullYear();

  if (month.length < 2) month = "0" + month;
  if (day.length < 2) day = "0" + day;

  return [year, month, day].join("-");
}

//format date from yyyy-mm-dd to unixtimestamp
function dateToUnit(date) {

  return String(new Date(date).getTime()).substr(0, 10);
}

function capitalizeFirstLetterOfEachWord(str) {
  return str
    .split(" ") // Split the string into an array of words
    .map(
      (
        word // Map over each word
      ) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() // Capitalize the first letter and convert the rest to lowercase
    )
    .join(" "); // Join the words back into a single string
}

