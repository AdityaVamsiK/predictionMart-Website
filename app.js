// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Payoff Calculator Functionality
function calculatePayoff() {
    const purchasePrice = parseFloat(document.getElementById('purchasePrice').value) || 0;
    const numShares = parseFloat(document.getElementById('numShares').value) || 0;
    const outcome = document.getElementById('outcome').value;

    // Calculate total cost
    const totalCost = purchasePrice * numShares;
    
    // Calculate payout based on outcome
    let payout = 0;
    if (outcome === 'win') {
        payout = 1 * numShares; // $1 per share if Yes wins
    } else {
        payout = 0; // $0 if No wins
    }

    // Calculate net profit/loss
    const netProfit = payout - totalCost;

    // Update display
    document.getElementById('totalCost').textContent = `$${totalCost.toFixed(2)}`;
    document.getElementById('payout').textContent = `$${payout.toFixed(2)}`;
    
    // Color code the profit/loss
    const profitElement = document.getElementById('netProfit');
    profitElement.textContent = `$${netProfit.toFixed(2)}`;
    
    if (netProfit >= 0) {
        profitElement.className = 'text-2xl font-bold text-green-400';
    } else {
        profitElement.className = 'text-2xl font-bold text-red-400';
    }
}

// Event listeners for calculator
document.getElementById('recalculateBtn').addEventListener('click', calculatePayoff);
document.getElementById('purchasePrice').addEventListener('input', calculatePayoff);
document.getElementById('numShares').addEventListener('input', calculatePayoff);
document.getElementById('outcome').addEventListener('change', calculatePayoff);

// Initial calculation on page load
calculatePayoff();

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('nav');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('shadow-xl');
    } else {
        navbar.classList.remove('shadow-xl');
    }
    
    lastScroll = currentScroll;
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section > div').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});
