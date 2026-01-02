/* ============================== typing animation ============================ */
document.addEventListener('DOMContentLoaded', function() {
    // Typed.js animation
    if (typeof Typed !== 'undefined') {
        var typed = new Typed(".typing", {
            strings: ["Full-Stack Software Developer", "Web Developer", "Game Developer", "YouTuber"],
            typeSpeed: 100,
            backSpeed: 60,
            loop: true,
            startDelay: 1000,
            showCursor: true,
            cursorChar: '|'
        });
        console.log("Typed.js initialized");
    }

    /* ============================== Smooth Scrolling ============================ */
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                    this.classList.add('active');
                }
            }
        });
    });
    
    /* ============================== CV Download ============================ */
    const downloadBtn = document.querySelector('.hire-me');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            showDownloadNotification();
        });
    }
});

/*===== Navbar Sticky Effect =====*/
var navbar = document.querySelector(".navbar");
if (navbar) {
    window.addEventListener('scroll', function() {
        if (window.scrollY > 20) {
            navbar.classList.add("sticky");
        } else {
            navbar.classList.remove("sticky");
        }
    });
}

/* ============================== Scroll Section Active Link ============================ */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function scrollActive() {
    const scrollY = window.pageYOffset;
    let currentSectionId = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollY >= (sectionTop - 150) && scrollY < (sectionTop + sectionHeight - 150)) {
            currentSectionId = sectionId;
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
            link.classList.add('active');
        }
    });
    
    if (scrollY < 50 && !currentSectionId) {
        const homeLink = document.querySelector('.nav-link[href="#home"]');
        if (homeLink) homeLink.classList.add('active');
    }
}

window.addEventListener('scroll', scrollActive);
window.addEventListener('load', scrollActive);

/* ============================== Download Notification Functions ============================ */
function showDownloadNotification() {
    const notification = document.getElementById('downloadNotification');
    
    // Reset notification
    notification.querySelector('.progress-fill').style.width = '0%';
    notification.querySelector('.progress-text').textContent = 'Preparing download...';
    notification.querySelector('.cancel-download').innerHTML = '<i class="fas fa-times"></i>';
    notification.querySelector('.cancel-download').onclick = null;
    notification.querySelector('.download-header i').className = 'fas fa-file-download';
    notification.querySelector('.file-info').innerHTML = '<i class="fas fa-file-pdf"></i> Armend-Sulaj_CV.pdf • 1.2MB';
    
    // Show notification
    notification.style.display = 'block';
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
        notification.style.opacity = '1';
    }, 10);
    
    // Start progress animation
    simulateDownloadProgress(notification);
    
    // Cancel button functionality
    const cancelBtn = notification.querySelector('.cancel-download');
    cancelBtn.onclick = function() {
        cancelDownload(notification);
    };
}

function simulateDownloadProgress(notification) {
    const progressFill = notification.querySelector('.progress-fill');
    const progressText = notification.querySelector('.progress-text');
    
    let progress = 0;
    const steps = ['Preparing download...', 'Connecting...', 'Downloading...', 'Finalizing...'];
    let stepIndex = 0;
    
    const interval = setInterval(() => {
        if (progress >= 100) {
            clearInterval(interval);
            completeDownload(notification);
            return;
        }
        
        progress += Math.random() * 15 + 5;
        progress = Math.min(progress, 100);
        
        progressFill.style.width = `${progress}%`;
        
        if (progress > 25 && stepIndex === 0) stepIndex = 1;
        if (progress > 50 && stepIndex === 1) stepIndex = 2;
        if (progress > 75 && stepIndex === 2) stepIndex = 3;
        
        progressText.textContent = `${steps[stepIndex]} ${Math.round(progress)}%`;
        
    }, 200);
    
    notification.dataset.intervalId = interval;
}

function completeDownload(notification) {
    const progressFill = notification.querySelector('.progress-fill');
    const progressText = notification.querySelector('.progress-text');
    const cancelBtn = notification.querySelector('.cancel-download');
    const fileInfo = notification.querySelector('.file-info');
    const headerIcon = notification.querySelector('.download-header i');
    
    progressFill.style.background = 'var(--cool-red)';
    progressText.textContent = 'Download Complete!';
    cancelBtn.innerHTML = '<i class="fas fa-check"></i>';
    cancelBtn.style.background = 'var(--cool-red)';
    cancelBtn.style.color = 'white';
    headerIcon.className = 'fas fa-check-circle';
    headerIcon.style.color = 'var(--cool-red)';
    fileInfo.innerHTML = '<i class="fas fa-file-pdf"></i> Download successful!';
    
    cancelBtn.onclick = () => {
        hideNotification(notification);
    };
    
    // Trigger actual download
    const link = document.createElement('a');
    link.href = 'images/Armend-Sulaj_CV.pdf';
    link.download = 'Armend_Sulaj_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setTimeout(() => {
        hideNotification(notification);
    }, 50000);
}

function cancelDownload(notification) {
    const intervalId = notification.dataset.intervalId;
    if (intervalId) {
        clearInterval(intervalId);
    }
    
    const progressFill = notification.querySelector('.progress-fill');
    const progressText = notification.querySelector('.progress-text');
    const cancelBtn = notification.querySelector('.cancel-download');
    const headerIcon = notification.querySelector('.download-header i');
    
    progressFill.style.width = '0%';
    progressFill.style.background = 'var(--cool-red)';
    progressText.textContent = 'Download Cancelled';
    cancelBtn.innerHTML = '<i class="fas fa-times"></i>';
    cancelBtn.style.background = 'var(--cool-red)';
    headerIcon.className = 'fas fa-times-circle';
    headerIcon.style.color = 'var(--cool-red)';
    
    setTimeout(() => {
        hideNotification(notification);
    }, 500);
}

function hideNotification(notification) {
    notification.style.transform = 'translateX(100%)';
    notification.style.opacity = '0';
    setTimeout(() => {
        notification.style.display = 'none';
    }, 400);
}

// 🔹 Header Background Change on Scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");
  header.style.backgroundColor = window.scrollY > 50 ? "rgba(0, 0, 0, 0.95)" : "rgba(0, 0, 0, 0.8)";
});

// 🔹 Play / Pause video on hover
const projectBoxes = document.querySelectorAll(".project-vidbox");
projectBoxes.forEach(box => {
  const video = box.querySelector("video");
  const hoverSign = box.querySelector(".hover-sign");

  box.addEventListener("mouseenter", () => {
    video.play();
    hoverSign.classList.add("active");
  });

  box.addEventListener("mouseleave", () => {
    video.pause();
    hoverSign.classList.remove("active");
  });
});
