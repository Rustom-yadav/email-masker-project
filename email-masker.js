function maskEmail(email) {
  const atIndex = email.indexOf("@");
  const userName = email.slice(0, atIndex);
  const domainName = email.slice(atIndex);
  const maskedEmail = userName[0] + "*".repeat(userName.length - 2) + userName[userName.length - 1] + domainName;
  return maskedEmail;
}
const email = "companyname@email.com";
console.log(maskEmail(email));
console.log(maskEmail("myemail@gmail.com"));
console.log(maskEmail("apple.pie@example.com"));
console.log(maskEmail("freecodecamp@example.com"));
console.log(maskEmail("info@example.com"));
console.log(maskEmail("user@domain.org"));

