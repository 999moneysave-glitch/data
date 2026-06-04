
// Array of university data
const universities = [
    {
        name: 'Monad University',
        state: 'Uttar Pradesh',
        year: '2010',
        mode: 'Offline',
        image: 'image/monad.jpg',
        link: './University/Monad-University-Highlights.html'
    },
     {
        name: 'Techno Main Salt Lake (TMSL), Kolkata',
        state: 'West Bengal',
        year: '2001',
        mode: 'Offline',
        image: 'image/TMSL.jpeg',
        link: './University/Techno-Main-Salt-Lake-University-Highlights.html'
    },
     {
        name: 'Techno India University (TIU), Kolkata',
        state: 'West Bengal',
        year: '2012',
        mode: 'Offline',
        image: 'image/TIU.jpeg',
        link: './University/Techno-India-University-Highlights.html'
    },
    {
        name: 'Glocal University',
        state: 'Uttar Pradesh',
        year: '2014',
        mode: 'Online',
        image: 'image/glocal.jpg',
        link: './University/Glocal-University-Highlights.html'
    },
    {
        name: 'Subharti University',
        state: 'Uttar Pradesh',
        year: 'Current',
        mode: 'Online',
        image: './image/Subharti-University-Meerut.jpg',
        link: './University/Subharti -University-Highlights.html'
    },
    {
        name: 'Himalayan Garhwal University',
        state: 'Uttarakhand',
        year: '2017',
        mode: 'Offline',
        image: './image/Himalayan.jpg',
        link: './University/Himalayan Garhwal-University-Highlights.html'
    },
    {
        name: 'Mansarovar Global University',
        state: 'Madhya Pradesh',
        year: '2018',
        mode: 'Online',
        image: './image/Mansarovar.jpg',
        link: './University/Mansarovar Global-University-Highlights .html'
    },
    {
        name: 'Sanghai University',
        state: 'Manipur',
        year: '2014',
        mode: 'Online',
        image: './image/Sanghai.jpg',
        link: './University/Sanghai-University-Highlights.html'
    },
    {
        name: 'Assam University',
        state: 'Assam',
        year: '2014',
        mode: 'Online',
        image: './image/Sanghai.jpg',
        link: './University/Assam-University-Highlights.html'
    },
    {
        name: 'Asian International University',
        state: 'Manipur',
        year: '2021',
        mode: 'Online',
        image: './image/Asian.jpg',
        link: './University/Asian-International-University-Highlights.html'
    },
    {
        name: 'Kalinga University',
        state: 'Chhattisgarh',
        year: '2015',
        mode: 'Offline',
        image: './image/Kalinga.jpg',
        link: './University/Kalinga-University-Highlights.html'
    },

    {
        name: 'PUNJAB UNIVERSITY',
        state: 'Punjab',
        year: '1882',
        mode: 'Offline',
        image: './image/PUNJAB.jpg',
        link: './University/Punjab-University-Highlights.html'
    },
    {
        name: 'GUJRAT AYURVED UNIVERSITY',
        state: 'Gujarat',
        year: '1965',
        mode: 'Offline',
        image: './image/GUJRAT.jpg',
        link: './University/Gujrat-Ayurved-University-Highlights.html'
    },
    {
        name: 'UNIVERSITY OF JAMMU',
        state: 'Jammu Kashmir',
        year: '1969',
        mode: 'Offline',
        image: './image/UNIVERSITY-OF-JAMMU.jpg',
        link: './University/University-of-Jammu-Highlights.html'
    },

    {
        name: 'ARUNACHAL UNIVERSITY',
        state: 'Arunachal Pradesh',
        year: '2000',
        mode: 'Offline',
        image: './image/ARUNACHAL.jpg',
        link: './University/Arunachal-University-Highlights.html'
    },


    {
        name: 'Sikkim Skill University',
        state: 'Sikkim',
        year: '2022',
        mode: 'Online',
        image: './image/Sikkim_Skill.jpg',
        link: './University/Sikkim-Skill-University-Highlights.html'
    },
    {
        name: 'Radha Govind University',
        state: 'Jharkhand',
        year: '2019',
        mode: 'Online',
        image: './image/Radha.jpg',
        link: './University/Radha-Govind-University-Highlights.html'
    },
    {
        name: 'NECU',
        state: 'Nagaland',
        year: '2013',
        mode: 'Online',
        image: './image/NECU.jpg',
        link: './University/NECU-Highlights.html'
    },
    {
        name: 'Tamilnadu MGR University',
        state: 'Tamil Nadu',
        year: '1988',
        mode: 'Offline',
        image: './image/Tamilnadu_MGR.jpg',
        link: './University/Tamilnadu-MGR-University-Highlights.html'
    },
    {
        name: 'DCRUST UNIVERSITY',
        state: 'Haryana',
        year: '2006',
        mode: 'Offline',
        image: './image/DCRUST.jpg',
        link: './University/DCRUST-University-Highlights.html'
    },
    {
        name: 'JIWAJI UNIVERSITY',
        state: 'Madhya Pradesh',
        year: '1964',
        mode: 'Offline',
        image: './image/JIWAJI.jpg',
        link: './University/Jiwaji-University-Highlights.html'
    },
    {
        name: 'PK UNIVERSITY MP',
        state: 'Madhya Pradesh',
        year: '2013',
        mode: 'Offline',
        image: './image/PK.jpg',
        link: './University/PK-University-MP-Highlights.html'
    },
    {
        name: 'MAHAMAYA TECHNICAL UNIVERSITY',
        state: 'Uttar Pradesh',
        year: '2010',
        mode: 'Offline',
        image: './image/MAHAMAYA.jpg',
        link: './University/Mahmaya-Technical-University-Highlights.html'
    },
    {
        name: 'CCS UNIVERSITY',
        state: 'Uttar Pradesh',
        year: '1965',
        mode: 'Offline',
        image: './image/CCS.jpg',
        link: './University/CCS-University-Highlights.html'
    },
    {
        name: 'KANPUR UNIVERSITY',
        state: 'Uttar Pradesh',
        year: '1966',
        mode: 'Offline',
        image: './image/KANPUR.jpg',
        link: './University/Kanpur-University-Highlights.html'
    },
    {
        name: 'BU JHANSI',
        state: 'Uttar Pradesh',
        year: '2010',
        mode: 'Offline',
        image: './image/BU.jpg',
        link: './University/BU-Jhansi-Highlights.html'
    },
    {
        name: 'SRKU BHOPAL',
        state: 'Uttar Pradesh',
        year: '2011',
        mode: 'Offline',
        image: './image/SRKU.jpg',
        link: './University/SRKU-Bhopal-Highlights.html'
    },
    {
        name: 'VEER BAHADUR SINGH PURVANCHAL UNIVERSITY',
        state: 'Uttar Pradesh',
        year: '1987',
        mode: 'Offline',
        image: './image/VEER.jpg',
        link: './University/Veer-Bahadur-Singh-Purvanchal-University-Highlights.html'
    },
    {
        name: 'KSOU',
        state: 'Karnataka',
        year: '1996',
        mode: 'Offline',
        image: './image/KSOU.jpg',
        link: './University/KSOU-Highlights.html'
    },
    {
        name: 'RVD',
        state: 'Karnataka',
        year: '2009',
        mode: 'Offline',
        image: './image/RVD.jpg',
        link: './University/RVD-Highlights.html'
    },
    {
        name: 'ISBM UNIVERSITY',
        state: 'Maharashtra',
        year: '2017',
        mode: 'Offline',
        image: './image/ISBM.jpg',
        link: './University/ISBM-University-Highlights.html'
    },
    {
        name: 'SYMBOSIS UNIVERSITY',
        state: 'Maharashtra',
        year: '2002',
        mode: 'Offline',
        image: './image/SYMBOSIS.jpg',
        link: './University/Symbiosis-University-Highlights.html'
    },
    {
        name: 'NILAMBER PEETAMBER UNIVERSITY',
        state: 'Jharkhand',
        year: '2010',
        mode: 'Offline',
        image: './image/NILAMBER.jpg',
        link: './University/Nilamber-Peetamber-University-Highlights.html'
    },
    {
        name: 'AYUSH AND HEALTH SCIENCE UNIVERSITY CG',
        state: 'Jharkhand',
        year: '2015',
        mode: 'Offline',
        image: './image/AYUSH.jpg',
        link: './University/Ayush-Health-Science-University-CG-Highlights.html'
    },

    {
        name: 'TECHNO GLOBAL UNIVERSITY',
        state: 'Odisha',
        year: '2011',
        mode: 'Offline',
        image: './image/TECHNO.jpg',
        link: './University/Techno-Global-University-Highlights.html'
    },
    {
        name: 'UTKAL UNIVERSITY',
        state: 'Odisha',
        year: '1943',
        mode: 'Offline',
        image: './image/UTKAL.jpg',
        link: './University/Utkal-University-Highlights.html'
    },
    {
        name: 'RAJASTHAN HEALTH SCIENCE UNIVERSITY',
        state: 'Rajasthan',
        year: '2010',
        mode: 'Offline',
        image: './image/RAJASTHAN.jpg',
        link: './University/Rajasthan-Health-Science-University-Highlights.html'
    },
    {
        name: 'BHAGWANT UNIVERSITY',
        state: 'Rajasthan',
        year: '2003',
        mode: 'Offline',
        image: './image/BHAGWANT.jpg',
        link: './University/Bhagwant-University-Highlights.html'
    },
    {
        name: 'SHARDA UNIVERSITY',
        state: 'Uttar Pradesh',
        year: '2009',
        mode: 'Offline',
        image: './image/SHARDA.jpg',
        link: './University/Sharda-University-Highlights.html'
    },
    {
        name: 'VINDHYA INSTITUTE OF TECHNOLOGY AND SCIENCE',
        state: 'Madhya Pradesh',
        year: '2006',
        mode: 'Offline',
        image: './image/VINDHYA.jpg',
        link: './University/Vindhya-Institute-of-Technology-and-Science-Highlights.html'
    },
    {
        name: 'MAHARISHI MARKANDESHWAR UNIVERSITY',
        state: 'Haryana',
        year: '2010',
        mode: 'Offline',
        image: './image/MAHARISHI.jpg',
        link: './University/Maharishi-Markandeshwar-University-Highlights.html'
    },
    {
        name: 'U.P. RAJARSHI TANSEN UNIVERSITY',
        state: 'Madhya Pradesh',
        year: '2012',
        mode: 'Offline',
        image: './image/UP.jpg',
        link: './University/UP-Rajarsi-Tansen-University-Highlights.html'
    },
];

// Function to generate the university grid data
function generateUniversityGrid() {
    const grid = document.getElementById('university-grid');
    universities.forEach(uni => {
        const universityCardHTML = `
            <div class="col-lg-3 col-md-4 col-sm-6 mb-4 ${uni.state.toLowerCase().replace(/\s+/g, '-')}" data-state="${uni.state}">
                <div class="university-card">
                    <img src="${uni.image}" alt="${uni.name}">
                    <a href="${uni.link}">
                        <h5>${uni.name}</h5>
                    </a>
                    <p>${uni.state}</p>
                    <p>${uni.year}, ${uni.mode}</p>
                </div>
            </div>
        `;
        grid.innerHTML += universityCardHTML;
    });
}

// Call the function to generate the grid
generateUniversityGrid();


// isotop js code to do the filtering
$(document).ready(function () {
    // Initialize Isotope
    var $grid = $('#university-grid').isotope({
        itemSelector: '.col-lg-3',
        layoutMode: 'fitRows'
    });

    // Filter by state buttons
    $('.filter-buttons').on('click', 'button', function () {
        var filterValue = $(this).attr('data-filter');
        $grid.isotope({ filter: filterValue });
    });

    // Search functionality
    $('#search-input').on('keyup', function () {
        var searchValue = $(this).val().toLowerCase();
        $grid.isotope({
            filter: function () {
                var state = $(this).find('.university-card').text().toLowerCase();
                return state.includes(searchValue);
            }
        });
    });
});



// Disable right-click (context menu)
document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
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

// Here is how you can achieve the same URL conversion in JavaScript:

// function convertUrl(url) {
//     // Create a URL object
//     const parsedUrl = new URL(url);

//     // Check if the path ends with ".html"
//     if (parsedUrl.pathname.endsWith('.html')) {
//         // Remove the ".html" extension
//         parsedUrl.pathname = parsedUrl.pathname.slice(0, -5);
//     }

//     // Return the updated URL as a string
//     return parsedUrl.toString();
// }

// // Example usage
// const url = "https://999moneysave.com/admission.html";
// const newUrl = convertUrl(url);
// console.log(newUrl);



// function convertUrl1(url1) {
//     // Create a URL object
//     const parsedUrl = new URL(url1);

//     // Check if the path ends with a "/"
//     if (parsedUrl.pathname.endsWith('/')) {
//         // Remove the trailing slash
//         parsedUrl.pathname = parsedUrl.pathname.slice(0, -1);
//     }

//     // Return the updated URL as a string
//     return parsedUrl.toString();
// }

// // Example usage
// const url1 = "https://999moneysave.com/admission/";
// const newUrl1 = convertUrl1(url1);
// console.log(newUrl1);


function showPDF() {
    var pdfUrl = "pdf/Diploma University Details.pdf"; // Path to the PDF
    window.open(pdfUrl, '_blank'); // Open PDF in a new tab
}

