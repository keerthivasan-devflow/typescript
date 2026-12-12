type Status = "success" | "error" | "pending";

function statusMessage(status: Status) {
  switch (status) {
    case "success":
      return "Your request fetched data successfully";
    case "error":
      return "Your API request failed due to technical glitch!";
    case "pending":
      return "Please hand-on! Lot of requests are pending!";
    default:
      return "Invalid API request made";
  }
}

console.log(statusMessage("error"));
console.log(statusMessage("pending"));
console.log(statusMessage("success"));
