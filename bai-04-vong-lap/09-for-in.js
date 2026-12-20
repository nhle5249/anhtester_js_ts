const testEmails = ["admin@example.com", "", "pm@example.com", "customer@example.com"];

for (const email of testEmails) {
  if (email === "") {
    console.log("Email is empty");
    continue;
  }
  if(email.includes("@")) {
    console.log("Valid email:", email);
  } else {
    console.log("Invalid email:", email);
  }
}