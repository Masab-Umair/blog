import fs from "fs";
import path from "path";

// 1️⃣ Ye line batayegi ke abhi hum kis folder mai hain
console.log("Current working directory:", process.cwd());

// 2️⃣ Ab hum aik path bana rahe hain
const filePath = path.join(process.cwd(), "src", "data", "blogs", "post1.json");
console.log("Joined file path:", filePath);

// 3️⃣ Check karo file exist karti hai ya nahi
if (fs.existsSync(filePath)) {
  console.log("✅ File mil gayi!");
} else {
  console.log("❌ File nahi mili!");
}

// 4️⃣ Agar file mil gayi to usko read karo aur print karo
if (fs.existsSync(filePath)) {
  const data = fs.readFileSync(filePath, "utf-8");
  const json = JSON.parse(data);
  console.log("File content:", json);
}
