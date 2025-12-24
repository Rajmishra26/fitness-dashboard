module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        brandOrange: '#ff7a18',
        brandPink: '#ff5a7a',
        cyanLight: '#06b6d4',
        purpleStart:'#8b5cf6',
        purpleEnd:'#7c3aed'
      },
      boxShadow: {
        'card': '0 14px 40px rgba(2,6,23,0.06), 0 4px 8px rgba(2,6,23,0.04)'
      }
    }
  },
  plugins: []
}
