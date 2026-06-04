
// Disable right-click (context menu)
document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
    // alert('Right-click is disabled on this page.');
});

// Disable copy (Ctrl+C or right-click copy)
document.addEventListener('copy', function (e) {
    e.preventDefault();
});

// Disable double-click
document.addEventListener('dblclick', function (e) {
    e.preventDefault();
});

// Disable Dragging Images
document.addEventListener('dragstart', function (e) {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
    }
});

// Disable Ctrl + U and other key combinations to view source
document.addEventListener('keydown', function (e) {
    // Block Ctrl+U and other common shortcuts (like Ctrl+Shift+I)
    if ((e.ctrlKey && e.key === 'u') || (e.ctrlKey && e.shiftKey && e.key === 'I')) {
        e.preventDefault();
    }

    // Disable F12 (Dev Tools) and Ctrl+Shift+I
    if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key === 'I')) {
        e.preventDefault();
    }
});

// Warn if the page is opened in an iframe (cloning via iframe)
if (window.self !== window.top) {
}