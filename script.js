function sendMessage() {

    let input = document.getElementById("userInput");
    let text = input.value.trim();

    if (text === "") return;

    let messages = document.getElementById("chatMessages");

    // User Message
    messages.innerHTML += `
    <div class="user-message">
        ${text}
    </div>
    `;

    let reply = "";

    if (text.toLowerCase().includes("scholarship")) {

        reply =
        "🎓 We recommend exploring government scholarships, private scholarships and educational funding opportunities.";

    }

    else if (text.toLowerCase().includes("career")) {

        reply =
        "💼 AI Suggestion: Explore Web Development, AI/ML, Data Analytics, Cyber Security and Mobile App Development careers.";

    }

    else if (text.toLowerCase().includes("course")) {

        reply =
        "📚 Recommended courses: Python, Web Development, Artificial Intelligence, Data Analytics and Communication Skills.";

    }

    else if (text.toLowerCase().includes("internship")) {

        reply =
        "🚀 NayePankh Foundation helps students discover internships, skill-building programs and career opportunities.";

    }

    else {

        reply =
        "🤖 Thank you for your question. Our AI Assistant is here to guide students regarding careers, scholarships, internships and learning resources.";

    }

    setTimeout(() => {

        messages.innerHTML += `
        <div class="bot-message">
            ${reply}
        </div>
        `;

        messages.scrollTop = messages.scrollHeight;

    }, 600);
    messages.innerHTML += `
<div class="bot-message">
🤖 Thanks for your question! We will help you with scholarships and career guidance.
</div>
`;

messages.scrollTop = messages.scrollHeight;

    input.value = "";
}

// Enter key support
document.addEventListener("DOMContentLoaded", () => {

    const input = document.getElementById("userInput");

    input.addEventListener("keypress", function(event) {

        if (event.key === "Enter") {

            event.preventDefault();
            sendMessage();

        }

    });

});
const counters = document.querySelectorAll('.stat-box h2');

counters.forEach(counter => {
    const updateCount = () => {
        const target = parseInt(counter.innerText);
        const count = +counter.innerText.replace('+','');

        const increment = target / 50;

        if(count < target){
            counter.innerText =
            `${Math.ceil(count + increment)}+`;

            setTimeout(updateCount,40);
        }
    };

    updateCount();
});