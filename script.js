// TREE PLANTATION CHART

const plantationCanvas = document.getElementById("plantationChart");

new Chart(plantationCanvas, {
    type: "bar",

    data: {
        labels: [
            "Jan", "Feb", "Mar", "Apr",
            "May", "Jun", "Jul", "Aug",
            "Sep", "Oct", "Nov", "Dec"
        ],

        datasets: [{
            label: "Trees Planted",
            data: [65, 80, 95, 120, 150, 110, 180, 160, 200, 175, 220, 250],

            backgroundColor: "#174d35",
            borderRadius: 5,
            barThickness: 15
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                display: false
            }
        },

        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: "#edf1eb"
                }
            },

            x: {
                grid: {
                    display: false
                }
            }
        }
    }
});


// ACTIVITY DISTRIBUTION CHART

const activityCanvas = document.getElementById("activityChart");

new Chart(activityCanvas, {
    type: "doughnut",

    data: {
        labels: [
            "Plantation",
            "Clean-up",
            "Recycling",
            "Awareness"
        ],

        datasets: [{
            data: [40, 25, 20, 15],

            backgroundColor: [
                "#174d35",
                "#6caa7b",
                "#b1cba7",
                "#e3bd75"
            ],

            borderWidth: 0,
            hoverOffset: 8
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                position: "bottom",

                labels: {
                    usePointStyle: true,
                    padding: 18
                }
            }
        },

        cutout: "65%"
    }
});
// LIVE DATE

const dateElement = document.getElementById("liveDate");

const today = new Date();

dateElement.textContent = today.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
});


// SIDEBAR NAVIGATION

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});