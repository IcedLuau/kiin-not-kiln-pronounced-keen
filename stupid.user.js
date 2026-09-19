// ==UserScript==
// @name         PoopToria 😂🤣
// @namespace    https://docs.scriptcat.org/
// @version      0.1.0
// @description  try to take over the world!
// @author       You
// @match        https://polytoria.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=polytoria.com
// @grant        none
// @noframes
// ==/UserScript==

(async function() {
    'use strict';

    // Source - https://stackoverflow.com/a/61511955
    // Posted by Yong Wang, modified by community. See post 'Timeline' for change history
    // Retrieved 2026-09-19, License - CC BY-SA 4.0

    function waitForElm(selector) {
        return new Promise(resolve => {
            if (document.querySelector(selector)) {
                return resolve(document.querySelector(selector));
            }

            const observer = new MutationObserver(mutations => {
                if (document.querySelector(selector)) {
                    observer.disconnect();
                    resolve(document.querySelector(selector));
                }
            });

            // If you get "parameter 1 is not of type 'Node'" error, see https://stackoverflow.com/a/77855838/492336
            observer.observe(document.body, {
                childList: true,
                subtree: true
            });
        });
    }

    // Source - https://stackoverflow.com/a/1484514
    // Posted by Anatoliy, modified by community. See post 'Timeline' for change history
    // Retrieved 2026-09-19, License - CC BY-SA 3.0

    function getRandomColor() {
    var letters = 'ABCDEF';
    var color = '#';
    for (var i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
    }

    const mainContent = document.querySelector("#main-content");
    const appContainer = document.querySelector("#main-content > :nth-child(4)");

    document.body.style.overflow = "visible";

    // 1. Ensure the parent container can anchor absolute children
    if (window.getComputedStyle(mainContent).position === "static") {
        mainContent.style.position = "relative";
    }

    // Sidebar Sidebar Sidebar Sidebar Sidebar Sidebar
    // Sidebar Sidebar Sidebar Sidebar Sidebar Sidebar
    // Sidebar Sidebar Sidebar Sidebar Sidebar Sidebar
    // Sidebar Sidebar Sidebar Sidebar Sidebar Sidebar

    // 2. Create the sidebar
    const sidebar = document.createElement("div");
    sidebar.id = "sidebar";
    sidebar.style.position = "sticky";
    sidebar.style.top = "0px";             // 1. MUST have a top value to stick
    sidebar.style.right = "0px";           // 2. Pins it to the right side    sidebar.style.width = "300px";
    sidebar.style.height = "calc(100vh)"; // Fill the screen height minus margins
    sidebar.style.float = "right";
    sidebar.style.width = "300px";
    sidebar.style.padding = "20px";
    sidebar.style.backgroundColor = "#252525";
    document.body.insertAdjacentElement("afterbegin", sidebar);
    mainContent.style.paddingRight = "300px";

sidebar.insertAdjacentHTML("afterbegin", `
        <h1 class="userlink-plus" style="font-size: 20px; margin-bottom: 15px;">Vibecoded Tab Bar</h1>
        
        <!-- Tab Navigation Bar -->
        <div id="side-tabbar">
            <button class="side-tab-btn" data-target="pane-gark">Gark+</button>
            <button class="side-tab-btn" data-target="pane-tiktok">TikTok</button>
        </div>

        <!-- Tab Content Container -->
        <div id="side-content-container">
            <div class="side-pane" id="pane-gark" style="display: block;">
                <p>Welcome to your Gark Pro+ main dashboard tab!</p>
            </div>
            <div class="side-pane" id="pane-tiktok" style="display: none;">
                <blockquote class="tiktok-embed" cite="https://www.tiktok.com/@factattackadventures/video/7682257159849135373" data-video-id="7682257159849135373" style="max-width: 605px;min-width: 325px;" > <section> <a target="_blank" title="@factattackadventures" href="https://www.tiktok.com/@factattackadventures?refer=embed">@factattackadventures</a> How to Make Deviled Eggs 🥚🍳😋<a title="fyp" target="_blank" href="https://www.tiktok.com/tag/fyp?refer=embed">#fyp</a> <a title="animation" target="_blank" href="https://www.tiktok.com/tag/animation?refer=embed">#animation</a> <a title="facts" target="_blank" href="https://www.tiktok.com/tag/facts?refer=embed">#facts</a> <a title="xyzbca" target="_blank" href="https://www.tiktok.com/tag/xyzbca?refer=embed">#xyzbca</a> <a target="_blank" title="♬ original sound - Fact Attack Adventures 🧠" href="https://www.tiktok.com/music/original-sound-7682257188726917902?refer=embed">♬ original sound - Fact Attack Adventures 🧠</a> </section> </blockquote> <script async src="https://www.tiktok.com/embed.js"></script>
            </div>
        </div>
        <style>
        .side-pane {
            height: stretch;
        }
        * {
            text-align: right;
        }
        </style>
    `);

    const tabButtons = sidebar.querySelectorAll(".side-tab-btn");
    const panes = sidebar.querySelectorAll(".side-pane");

    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Reset all buttons and hide all panes
            tabButtons.forEach(b => b.style.background = "#444");
            panes.forEach(p => p.style.display = "none");

            // Highlight active button and show chosen pane
            btn.style.background = "#007bff";
            const targetId = btn.getAttribute("data-target");
            sidebar.querySelector(`#${targetId}`).style.display = "block";
        });
    });

    const navBar = document.querySelector("#navbar-supported-content > ul");

    var children = [...navBar.children]; 

    while (children.length) {
        const randomChild = children.splice(Math.floor(Math.random() * children.length), 1)[0];
        navBar.append(randomChild);
    }

function sixseven(node) {
    if (node.nodeType === Node.TEXT_NODE) {
        let text = node.nodeValue;

        text = text.replace(/\b(f)(?!\bfricking\b)(\w*)/gi, (match, firstLetter, rest) => {
            return firstLetter + "*".repeat(rest.length);
        });

        node.nodeValue = text

    } else if (node.nodeType === Node.ELEMENT_NODE && node.nodeName !== 'SCRIPT' && node.nodeName !== 'STYLE') {
        node.style.setProperty('background', getRandomColor(), 'important');

        for (let child of node.childNodes) {
            sixseven(child);
        }
    }
}

    sixseven(document.body)

    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === "childList") {
            mutation.addedNodes.forEach((node) => {
                sixseven(node);
            });
        }});

        const ads = document.querySelectorAll("a[href^=\"/ads/\"] > img");
        ads.forEach((element) => {
            element.style.transform = "scale(2)";
        })
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

    if (window.location.href.includes('forum')) {
        document.addEventListener('submit', function(event) {
        // Target the specific form by its ID
        if (event.target && event.target.id === 'reply-form') {
            const textarea = event.target.querySelector('textarea[name="content"]');
            
            if (textarea && !textarea.value.includes("Copyright 2026 ItsWempo Inc")) {
                textarea.value += "\nCopyright 2026 ItsWempo Inc";
            }
        }
    }, true);
    }
})();

