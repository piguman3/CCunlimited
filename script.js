let params = new URLSearchParams(document.location.search);
let pagenum = parseInt(params.get("page"), 10);

const panel = document.getElementById("panel");
const text = document.getElementById("text");
const pageLink = "/CCunlimited/?page=";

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

            let isCode = false;
            let codeBlock;
            
            const lines = text.split("\n");

            for (const [index, line] of lines.entries()) {
                const colonindex = line.indexOf(":");
                const firstHalf = line.substring(0, colonindex+1);
                const secondHalf = line.substring(colonindex+1);

                if (secondHalf=="(No text)") {
                    return;
                } else if (secondHalf=="```") {
                    isCode = !isCode;

                    if (isCode) {
                        const preblock = document.createElement("pre");
                        codeBlock = document.createElement("code");
                        preblock.appendChild(codeBlock);
                        
                        textelem.appendChild(preblock);
                    }
                    continue;
                }

                if (isCode) {
                    codeBlock.appendChild(document.createTextNode(line+"\n"));
                    continue;
                }

                const para = document.createElement("p");

                if (colonindex>0) {
                    const bold = document.createElement("b");
                    bold.appendChild(document.createTextNode(firstHalf));

                    para.appendChild(bold);
                }
                para.appendChild(document.createTextNode(secondHalf));

                textelem.appendChild(para);
            }

            hljs.highlightAll();
        })
        .catch((e) => console.error("Failed to load text box, status " + e));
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