const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

function isNatural(value) {
  return /^[1-9]\d*$/.test(value);
}

function gcd(a, b) {
  while (b !== 0n) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

app.get("/pplaksin16_gmail_com", (req, res) => {
  const { x, y } = req.query;

  res.type("text/plain");

  if (!isNatural(x) || !isNatural(y)) {
    return res.send("NaN");
  }

  const a = BigInt(x);
  const b = BigInt(y);

  const lcm = (a / gcd(a, b)) * b;

  return res.send(lcm.toString());
});

app.listen(PORT, () => {
  console.log(`Server started  ${PORT}`);
});
