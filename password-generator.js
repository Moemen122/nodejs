const generator = require("generate-password");

function generateRandomPassword() {
  const password = generator.generate({
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true,
  });

  return password;
}

const password = generateRandomPassword();
console.log("Generated Password:", password);
