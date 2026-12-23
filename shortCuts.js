document.addEventListener("keydown", function(event) {

    let keys = ["h", "n", "j", "m", "o", "p"];

    let pages = [
        "linkedin_home.html",
        "linkedin_network.html",
        "linkedin_job.html",
        "linkedin_message.html",
        "linkedin_notification.html",
        "index.html"
    ];

    if (event.ctrlKey) {
        for (let i = 0; i < keys.length; i++) {

            if (event.key.toLowerCase() == keys[i]) {
                window.open(pages[i]);
                break;
            }

        }
    }

});