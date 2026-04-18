import React, { useState, useEffect } from 'react';

function ScrollToTop() {
    const [isVisible, setIsVisible] = useState(false);

    // Show button when page is scrolled down
    const toggleVisibility = () => {
        if (window.pageYOffset > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    useEffect(() => {
        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    return (
        <div className="scroll-to-top">
            {isVisible && (
                <button 
                    onClick={scrollToTop} 
                    className="btn btn-success rounded-circle shadow-lg d-flex align-items-center justify-content-center animate-bounce"
                    style={{ width: '50px', height: '50px', position: 'fixed', bottom: '40px', right: '30px', zIndex: '1000', border:'2px solid white' }}
                >
                    <i className="bi bi-arrow-up fs-4"></i>
                </button>
            )}
        </div>
    );
}

export default ScrollToTop;
