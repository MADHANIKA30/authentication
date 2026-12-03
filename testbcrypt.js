import bcrypt from "bcryptjs";

/*const password = "myPassword123";
const hashedPassword = await bcrypt.hash(password, 12);
console.log("original password:", password);
console.log("hashed password:", hashedPassword);*/

const password = "myPassword123";
const hashedPassword = await bcrypt.hash(password, 12);

const isMatch = await bcrypt.compare(
    "myPassword123",
    hashedPassword
);
console.log("is match:", isMatch);
