import express from "express";
import nodemailer from "nodemailer";
import path from "path";
const app = express();
const port = 5000;
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // STARTTLS
  auth: {
    user: "umarfaisalumarfaisal447@gmail.com",
    pass: "yrnjcbhpwkzmjuda", // App Password
  },
});

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.set("view engine", "ejs");

app.post("/send-email", async (req, res) => {
  const { to, subject, text } = req.body;
  try {
    const info = await transporter.sendMail({
      from: '"Muhammad Umar" <umarfaisalumarfaisal447@gmail.com>',
      to: to,
      subject: subject,
      text: text,
      attachments: [
        {
          filename: "data.pdf",
          path: path.join(__dirname, "files", "data.pdf"),
          // path: path.resolve(__dirname, "files", "data.pdf"),
        },
      ],
    });
    res.json({ message: "Email sent successfully", info });
  } catch (error) {
    // res.status(500).json({ message: "Failed to send email ", error });
    console.error("Full error:", error); // Console pe full error dikhega
    res.status(500).json({
      message: "Failed to send email",
      error: error.message || "Unknown error",
    });
  }
});
app.get("/", (req, res) => {
  res.render("mailpage");
});

app.listen(port, () => {
  console.log(`Server Running on ${port}`);
});
