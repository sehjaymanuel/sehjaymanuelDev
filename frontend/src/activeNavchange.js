   export const updateActiveNav = () => {
    const currentHash = document.location.hash;
    const links = document.querySelectorAll('#navbar a');
  
    links.forEach(link => {
      if (link.getAttribute('href') === currentHash) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  };
  