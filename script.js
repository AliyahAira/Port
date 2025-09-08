// Dark Mode Toggle
const themeToggle = document.getElementById("themeToggle");

// Check for saved theme preference
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  
  if (document.body.classList.contains("dark-mode")) {
    themeToggle.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
});

// Navbar background on scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.style.background = "var(--card-bg)";
    header.style.boxShadow = "0 2px 10px var(--shadow)";
  } else {
    header.style.background = "var(--card-bg)";
    header.style.boxShadow = "none";
  }
});

// Animate elements on scroll
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      
      // Animate skill pills in about section
      if (entry.target.id === 'about') {
        const skillPills = document.querySelectorAll('.skill-pill');
        skillPills.forEach(pill => {
          pill.style.animationPlayState = 'running';
        });
      }
    }
  });
}, observerOptions);

// Observe project cards and about section
document.querySelectorAll('.project-card, #about').forEach(element => {
  observer.observe(element);
});

// Add hover effect to project cards
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-10px)';
  });
  
  card.addEventListener('mouseleave', () => {
    if (!card.classList.contains('visible')) return;
    card.style.transform = 'translateY(0)';
  });
});

// Add click effect to buttons
const buttons = document.querySelectorAll('.btn, .project-link, .contact-link');
buttons.forEach(button => {
  button.addEventListener('mousedown', () => {
    button.style.transform = 'scale(0.95)';
  });
  
  button.addEventListener('mouseup', () => {
    button.style.transform = '';
  });
  
  button.addEventListener('mouseleave', () => {
    button.style.transform = '';
  });
});

// Add animation to logo
const logo = document.querySelector('.logo');
logo.addEventListener('mouseover', () => {
  logo.style.transform = 'rotate(-5deg)';
});

logo.addEventListener('mouseout', () => {
  logo.style.transform = 'rotate(0)';
});

// Add typewriter effect to hero text
function initTypewriter() {
  const heroText = document.querySelector('.hero h1');
  const originalText = heroText.innerHTML;
  const nameSpan = heroText.querySelector('span');
  const name = nameSpan.textContent;
  
  // Reset text
  heroText.innerHTML = 'Hi, I\'m <span></span>';
  const newSpan = heroText.querySelector('span');
  
  let i = 0;
  const typeWriter = () => {
    if (i < name.length) {
      newSpan.innerHTML += name.charAt(i);
      i++;
      setTimeout(typeWriter, 150);
    }
  };
  
  setTimeout(typeWriter, 1000);
}

// Initialize typewriter effect when page loads
window.addEventListener('load', initTypewriter);

// Add confetti effect to button click
const heroButton = document.querySelector('.hero .btn');
heroButton.addEventListener('click', (e) => {
  e.preventDefault();
  
  // Scroll to projects section
  document.querySelector('#projects').scrollIntoView({ 
    behavior: 'smooth' 
  });
  
  // Create confetti effect
  for (let i = 0; i < 30; i++) {
    createConfetti();
  }
});

function createConfetti() {
  const confetti = document.createElement('div');
  confetti.innerHTML = ['⭐', '✨', '💖', '🎀', '🦄'][Math.floor(Math.random() * 5)];
  confetti.style.position = 'fixed';
  confetti.style.zIndex = '1000';
  confetti.style.fontSize = Math.random() * 20 + 10 + 'px';
  confetti.style.left = Math.random() * window.innerWidth + 'px';
  confetti.style.top = '-50px';
  confetti.style.pointerEvents = 'none';
  confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
  
  document.body.appendChild(confetti);
  
  // Remove confetti after animation completes
  setTimeout(() => {
    confetti.remove();
  }, 5000);
}

// Add falling animation to confetti
const style = document.createElement('style');
style.innerHTML = `
  @keyframes fall {
    to {
      transform: translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg);
    }
  }
`;
document.head.appendChild(style);

// Add scroll progress indicator
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.body.offsetHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  
  // Update scroll indicator opacity
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollPercent > 5) {
    scrollIndicator.style.opacity = 0;
  } else {
    scrollIndicator.style.opacity = 1;
  }
});