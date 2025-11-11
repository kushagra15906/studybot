// Put this script in a JS file that's loaded on that page
document.addEventListener('DOMContentLoaded', function() {
  const howSection = document.getElementById('how-it-works');
  if (howSection) {
    const link = document.createElement('a');
    link.href = 'https://your-website-link.com';  // your target link
    link.textContent = 'Get Started';
    link.className = 'get-started-btn';
    howSection.appendChild(link);
  }
});
