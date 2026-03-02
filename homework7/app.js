// send message Hello World! in console
console.log("Hello World!");

// variable to store owner name
let ownerName = "Victor";

// bool to tell if resume was downloaded
let hasDownloadedResume = false;

// call once page loads
document.addEventListener("DOMContentLoaded", function ()
{
    // grab greeting
    const greetingElement = document.getElementById("greeting");
    // call function
    const message = showGreeting(ownerName);
    // send message
    greetingElement.textContent = message;


    // store project deadline
    const projectDeadline = "2026-04-15";
    // call function to get days left
    const daysLeft = daysUntilDeadline(projectDeadline);
    // create message saying days until deadline
    console.log("Days until project deadline:", daysLeft);
    // grab remaining days element
    const daysElement = document.getElementById("days-remaining");
    // create text
    daysElement.textContent = daysLeft + " days";



    // create const for resume button and grab button with getElementById
    const resumeButton = document.getElementById("resumeBtn");

    // send alert to user when button is clicked using event listener click
    resumeButton.addEventListener("click", function () 
    {
        // if resume hasnt been downloaded
        if (!hasDownloadedResume)
        {
            // alert that it was downloaded
            alert(ownerName + "'s resume has been downloaded successfully!");
            // update to true so it doesnt go again
            hasDownloadedResume = true;
        }
    });
});

// created function to return greeting message
function showGreeting(name)
{
    return "Hello, my name is " + name + "! Welcome to my portfolio!";
}

// function to calculate deadline
function daysUntilDeadline(deadline)
{
    // variable to store current date
    let currentDate = new Date();
    // variable to store deadline
    let end = new Date(deadline);
    // calculate time difference
    let timeDifference = end - currentDate;
    // calculate days difference
    let daysDifference = Math.ceil(timeDifference / (1000 * 3600 * 24));

    // return difference
    return daysDifference;
}

