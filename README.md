# 🖼️ Image Gallery (React + API)

A responsive Image Gallery application built using **React**, **Axios**, and **Tailwind CSS**.  
The app fetches images from a public API and displays them in a clean card-based layout with pagination support.

🔗 **Live Demo:** https://radiant-beijinho-fec09b.netlify.app/

---

## 🚀 Features

- Fetches images dynamically from an external API  
- Pagination with **Next** and **Previous** controls  
- Displays image author name  
- Clickable cards that open the original image source  
- Reusable card components  
- Loading indicator while fetching data  
- Fully responsive layout  
- Clean UI styled using Tailwind CSS  

---

## 🛠️ Tech Stack

- **React** (useState, useEffect)  
- **Axios** (API requests)  
- **Tailwind CSS**  
- **JavaScript (ES6+)**  
- **Vite**  


---

## 📦 Installation & Setup

```bash
# Clone the repository
git clone <your-repo-url>
cd <project-folder>

# Install dependencies
npm install

# Start the development server
npm run dev
```
---
# ✨ How It Works

- Images are fetched from the Picsum Photos API

- Pagination state is controlled using a page index

- Each page loads 15 images

- Cards component is reused to render individual images

- Clicking an image opens the original source in a new tab

- UI updates automatically when page changes
  
---
# 🔗 API Used

Picsum Photos API
https://picsum.photos/

---

# 📜 License

This project is free to use and modify.