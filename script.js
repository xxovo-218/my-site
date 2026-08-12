async function loadData() {
    const res = await fetch("./data.json");
    const list = await res.json();
    const timelineDom = document.getElementById("timeline");
    // 新的内容放上面，倒序
    list.reverse().forEach(item => {
        const card = document.createElement("div");
        card.className = "card";
        let html = `<div class="card-date">${item.date}</div>`;
        if(item.text) html += `<div class="card-text">${item.text}</div>`;
        if(item.mediaType === "image"){
            html += `<div class="media-wrap">< img src="${item.src}" loading="lazy"></div>`
        }
        if(item.mediaType === "video"){
            html += `<div class="media-wrap"><video src="${item.src}" controls preload="none"></video></div>`
        }
        card.innerHTML = html;
        timelineDom.appendChild(card);
    })
}
loadData();