// Tailwind se priključuje preko PostCSS-a (dodatak @astrojs/tailwind više se ne održava).
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
