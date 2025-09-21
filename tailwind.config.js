/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/index.jsx", "./app/Login.jsx", "./app/SignUp.jsx", "./app/ProjectsPage.jsx"
    , "./app/TasksPage.jsx"
   ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
}