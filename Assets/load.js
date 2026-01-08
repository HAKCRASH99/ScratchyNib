document.addEventListener("DOMContentLoaded", function() {
    const links = document.querySelectorAll('a');
    
    links.forEach(link => {
      link.addEventListener('click', function(event) {
        if (this.getAttribute("href").startsWith("#")) return;
  
        event.preventDefault();
        document.querySelector("#loader").style.display = "flex";
        setTimeout(() => {
          window.location.href = this.href;
        }, 500); // Adjust as needed
      });
    });
  });
  
  window.addEventListener("load", function() {
    document.querySelector("#loader").style.display = "none";
  });