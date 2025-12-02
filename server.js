
import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(cors()); 
app.use(express.json());
app.use(express.static("public"));

const userList = [];



app.post("/create-account", (req, res) => {
  const { fname, lname, email, pwd } = req.body;
  

  const emailExists = userList.find(user => user.email === email);
  if (emailExists) {
    return res.json({ success: false, message: "Email already registered" });
  }

 
  userList.push({ fname, lname, email, pwd });
  res.json({ success: true, message: "Account created successfully" });
});


app.post("/check-login", (req, res) => {
  const { email, pwd } = req.body;
  const user = userList.find(u => u.email === email);

  if (!user) {
    return res.json({ success: false, message: "Account not found" });
  }
  
  if (user.pwd !== pwd) {
    return res.json({ success: false, message: "Incorrect password" });
  }

  res.json({ success: true, message: "Login successful" });
});

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});