const closeBtn = document.getElementById("closeBtn");
const showGuideBtn = document.getElementById("showGuideBtn");
const card = document.getElementById("watchGuideCard");
const clearInput2 = document.getElementById("clearInput2");
const iframe = document.getElementById("videoFrame");
const linkLogsDisplay = document.getElementById("linkLogsDisplay");
const showLogsBtn = document.getElementById("showLogsBtn");

const linkInput = document.getElementById("linkInput");
const linkInput2 = document.getElementById("linkInput2");
const seasonInput = document.getElementById("seasonInput");
const episodeInput = document.getElementById("episodeInput");

const messageTv = document.getElementById("messageTv");
const messageMovie = document.getElementById("messageMovie");
const linkLogs = JSON.parse(localStorage.getItem("linkLogs")) || [];
const themes = document.getElementById("themes");
const themeColors = document.getElementById("themeColors");
const skins = [ "cinematic", "disney", "netflix", "prime", "vidzilla"];
const colors = ["ff0000", "ffc107", "2eff1b", "be1bff", "ff1b5f", "1b72ff", "ab4614"];
localStorage.setItem("colors", JSON.stringify(colors));
localStorage.setItem("skins", JSON.stringify(skins));

linkInput.value = localStorage.getItem("tvLink");
linkInput2.value = localStorage.getItem("movieLink");



if(!linkInput2.value){ 
    clearInput2.style.display = "none"; 
} else {
    clearInput2.onclick = () => {
        clearInput2.style.display = "none";
        localStorage.removeItem("movieLink");
        linkInput2.value = "";
    };
};
showGuideBtn.style.display = "none";
showLogsBtn.textContent = "Show Logs";

skins.forEach((elemet, index) => {
    const skin = document.createElement("button");
    skin.className = "selectable";
    skin.textContent = elemet;
    skin.type = "button";
    if(index === 0) { 
        skin.innerHTML =`${elemet} <span class="text-warning">★</span>`;
    }
    if(localStorage.getItem("skin") === elemet){
        skin.classList.add("active__state");
    }
    skin.addEventListener("click", () => {
        localStorage.setItem("skin", elemet );
        themes.querySelectorAll(".selectable").forEach(btn => {
            btn.classList.remove("active__state");
        });
        skin.classList.add("active__state");
    });
    themes.appendChild(skin);
});
colors.forEach((elemet, index) => {
    const color = document.createElement("button");
    color.className = "selectable p-3";
    color.type = "button";
    color.style.backgroundColor = "#" + elemet;
    if(localStorage.getItem("color") === elemet){
        color.classList.add("active__state__color");
    }
    color.addEventListener("click", () => {
        localStorage.setItem("color", elemet );
        themeColors.querySelectorAll(".selectable").forEach(btn => {
            btn.classList.remove("active__state__color");
        });
        color.classList.add("active__state__color");
    });
    themeColors.appendChild(color);
});

function resetTheme(){
    localStorage.setItem("skin", "cinematic");
    localStorage.setItem("color", "ff0000");
    themes.querySelectorAll(".selectable").forEach(btn => {
        btn.classList.remove("active__state");
    });
    themeColors.querySelectorAll(".selectable").forEach(btn => {
        btn.classList.remove("active__state__color");
    });
    themes.querySelectorAll(".selectable")[0].classList.add("active__state");
    themeColors.querySelectorAll(".selectable")[0].classList.add("active__state__color");
};


function closeCard(){
    card.style.display = "none";
    showGuideBtn.style.display = "block"
};
function showGuide(){
    card.style.display = "block"
    showGuideBtn.style.display = "none";
};



linkInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") seasonInput.focus();
});
linkInput2.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        getIdFromLinkMovie()
    };
});
seasonInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") episodeInput.focus();
});
episodeInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        getIdFromTvShow();
    }
});
linkInput2.addEventListener("input", (e) => {
    if(linkInput2.value) {
        clearInput2.style.display = "block";
        clearInput2.onclick = () => {
            clearInput2.style.display = "none";
            localStorage.removeItem("movieLink");
            linkInput2.value = "";
        };
    } else clearInput2.style.display = "none";
});



function getIdFromTvShow(){
    if(!linkInput.value || !seasonInput.value || !episodeInput.value) {

        messageTv.textContent = "⚠ Please fill in all fields first";
        messageTv.className = "text-danger alert alert-danger";
        setTimeout(() => {
          messageTv.textContent = "";
          messageTv.className = "";
        }, 8000);
        return console.log("Empty");
    }
    else if(isNaN(seasonInput.value) || isNaN(episodeInput.value)) {
        messageTv.textContent = "⚠ Season and Episode must be numbers";
        messageTv.className = "text-danger alert alert-danger";
        setTimeout(() => {
          messageTv.textContent = "";
          messageTv.className = "";
        }, 8000);
        return console.log("Season and Episode must be numbers");
    };

    const inputValue = linkInput.value || linkInput.textContent;
    const start = 27;
    const end = inputValue.indexOf("/", start);
    result = inputValue.slice(start, end);

    messageTv.textContent = "Submitted successfully!";
    messageTv.className = "text-success alert alert-success";
    setTimeout(() => {
        messageTv.textContent = "";
        messageTv.className = "";
    }, 8000);
    localStorage.setItem("tvLink", inputValue);

    const doLinkExists = linkLogs.some(link => link.value === inputValue);
    if(!doLinkExists){
        linkLogs.push({
            id:linkLogs.length + 1,
            value: inputValue,
            creationDate: new Date().toLocaleString(),
            type: "tv"
        });
        localStorage.setItem("linkLogs", JSON.stringify(linkLogs));
    }

    return {
        id: result,
        season: seasonInput.value,
        episode: episodeInput.value
    };
};
function getIdFromLinkMovie(){
 
    if(!linkInput2.value) {
        messageMovie.textContent = "⚠ Please fill in field first";
        messageMovie.className = "text-danger alert alert-danger";
        setTimeout(() => {
          messageMovie.textContent = "";
          messageMovie.className = "";
        }, 8000);
        return console.log("Empty");
    };

    const inputValue = linkInput2.value || linkInput2.textContent;
    const start = 27;
    const end = inputValue.indexOf("/", start);

    result = inputValue.slice(start, end);
    messageMovie.textContent = "Submitted successfully!";
    messageMovie.className = "text-success alert alert-success";
    setTimeout(() => {
        messageMovie.textContent = "";
        messageMovie.className = "";
    }, 8000);
    localStorage.setItem("movieLink", inputValue);

    const doLinkExists = linkLogs.some(link => link.value === inputValue);
    if(!doLinkExists){
        linkLogs.push({
            id: linkLogs.length + 1,
            value: inputValue,
            creationDate: new Date().toLocaleString(),
            type: "movie"
        });
        localStorage.setItem("linkLogs", JSON.stringify(linkLogs));
    };
    return result;
};



function loadVideo() {
    const ID = getIdFromTvShow().id;
    const season = getIdFromTvShow().season;
    const episode = getIdFromTvShow().episode; 
    const skin = localStorage.getItem("skin");
    const color = localStorage.getItem("color");
    iframe.src = ` https://vaplayer.ru/embed/tv/${ID}/S${season}E${episode}?${skin ?? "cinematic"}&color=${color ?? "ff0000"}&autoplay=0`;
};
function loadVideoMovie() {
    const ID = getIdFromLinkMovie();
    const skin = localStorage.getItem("skin");
    const color = localStorage.getItem("color");
    iframe.src = ` https://vaplayer.ru/embed/movie/${ID}?skin=${skin ?? "cinematic"}&color=${color ?? "ff0000"}&autoplay=0`;
};

function copyLink(link){
    navigator.clipboard.writeText(link);
};
// Show Link Logs Button
showLogsBtn.addEventListener("click", () => {
    showLogsBtn.disabled = true;
    if(linkLogs.length <= 0){
        const noLogMsg = document.createElement("div");
        noLogMsg.className = "color__light__grey";
        noLogMsg.textContent = "No logs were found...try refreshing the page";
        linkLogsDisplay.appendChild(noLogMsg);
    } else {
        linkLogs.forEach((link, index )=> {
            const log = document.createElement("span");
            log.className = "d-block rounded-0 my-2 shadow shadow-1";
            log.style.color = "white"
            log.innerHTML = `[${link.id}] 
            <span class="${link.type === "tv" ? "chip__yellow" : "chip__purple"}">
            ${link.type === "tv" ? "Tv Show" : "Movie"}</span> ${link.value}`;

            const copyBtn = document.createElement("button");
            copyBtn.title = "Copy";
            copyBtn.className = "copy__btn";
            copyBtn.innerHTML = '<i class="bi bi-clipboard"></i>';

            const date = document.createElement("div");
            date.title = "Creattion Date";
            date.className = "txt__date";
            date.textContent = link.creationDate;

            copyBtn.addEventListener("click", () => {
                copyLink(link.value);
                copyBtn.innerHTML = '<i class="bi bi-clipboard-check"></i>';
                copyBtn.classList.add("grow-up-anim");
                setTimeout(() => {
                    copyBtn.innerHTML = '<i class="bi bi-clipboard"></i>';
                    copyBtn.classList.remove("grow-up-anim");
                }, 2000);
            });

            log.appendChild(copyBtn)
            log.appendChild(date);
            linkLogsDisplay.appendChild(log);
        });
    };
});
function clearLogs(){
    linkLogsDisplay.replaceChildren();
    linkLogsDisplay.innerHTML = "";
    localStorage.removeItem("linkLogs");
};
