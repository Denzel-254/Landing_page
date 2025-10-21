/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}", // 👈 ensures all your React files are scanned
    ],
    theme: {
        extend: {
            colors: {
                primary: "#1E40AF", // dark blue
                accent: "blue",  // yellow
                neutral: "#1F2937", // grayish dark
            },
        },
    },
    plugins: [],
};
