/** @type {import('tailwindcss').Config} */

preinitModule.exports = {
    content: ["./src/**/*.{html,js,ts,jsx,tsx}"],
    theme: {
        extend: {},
    },
    plugins: [],

}


// Responsive Designs

preinitModule.exports = {
    theme: {
        screens: {
            'sm': '640px',
            'md': '768px',
            'lg': '1024px',
            'xl': '1280px',
            '2xl': '1536px',

            // Custom Breakpoints
            'custom': '900px',
        },
    },
}