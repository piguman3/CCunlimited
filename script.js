let params = new URLSearchParams(document.location.search);
let pagenum = parseInt(params.get("page"), 10);

// TODO: 
//  [X] make buttons (on panel and on navegation bar)  
//  [X] add support for absolute page switching 
//  [X] make minpage and maxpage cases redirect rather than display
//  [ ] design the characters
//  [ ] redo page 4
//  [ ] start work on the rest of the pages (do a todo list for it)

const panel = document.getElementById("panel");
const text = document.getElementById("text");
const pageLink = "/?page=";

let config = {
    "minpage": 1,
    "maxpage": 1
};


function gotoPage(num) {
    window.location.href = pageLink + num;
}

function gotoPageInput() {
    gotoPage(document.getElementById("pagenumber").value);
}

document.onkeyup = function (e) {
  if(e.key == "ArrowLeft") {
    gotoPage(Math.max(pagenum-1, config.minpage));
  } else if(e.key == "ArrowRight") {
    gotoPage(Math.min(pagenum+1, config.maxpage));
  }
}


function main() {
    const basepanelurl = "gif/pageNUMBER.gif";
    const basetexturl = "txt/pageNUMBER.txt";

    if (!isFinite(pagenum) || pagenum<config.minpage)
        gotoPage(config.minpage);

    if (pagenum>config.maxpage)
        gotoPage(config.maxpage);

    let panelurl = basepanelurl.replace("NUMBER", pagenum);
    let texturl = basetexturl.replace("NUMBER", pagenum);

    // Panel
    panel.src = panelurl;

    // Links
    document.getElementById("firstpage").href = pageLink + config.minpage;
    document.getElementById("prevpage").href = pageLink + Math.max(pagenum-1, config.minpage);

    const nextPageUrl = pageLink + Math.min(pagenum+1, config.maxpage);
    document.getElementById("nextpage").href = nextPageUrl;
    document.getElementById("panellink").href = nextPageUrl;

    document.getElementById("lastpage").href = pageLink + config.maxpage;

    // Page number
    document.getElementById("pagenumber").value = pagenum;
    
    // Text box
    fetch(texturl)
        .then((res) => {
            if (!res.ok)
                throw res.status;
            return res.text();
        })
        .then((text) => {
            const textelem = document.getElementById("text");
            textelem.innerText = ""; // Remove "Unknown Page"

            for (let line of text.split("\n")) {
                const colonindex = line.indexOf(":");
                const firstHalf = line.substring(0, colonindex+1);
                const secondHalf = line.substring(colonindex+1);

                const para = document.createElement("p");

                if (colonindex>0) {
                    const bold = document.createElement("b");
                    bold.appendChild(document.createTextNode(firstHalf));

                    para.appendChild(bold);
                }
                para.appendChild(document.createTextNode(secondHalf));

                textelem.appendChild(para);
            }
        })
        .catch((e) => console.error("Failed to load text box, status " + e));

    // Navegation buttons


}

fetch("config.txt")
    .then((res) => {
        if (!res.ok)
            throw res.status;
        return res.text();
    })
    .then((text) => {
        for (let line of text.split("\n")) {
            let lineSplit = line.split("=");
            let value = lineSplit[1];

            if (parseInt(value)) 
                value = parseInt(value);

            config[lineSplit[0]] = value;
        }

        main();
    })
    .catch((e) => console.error("Failed to load config, status " + e));