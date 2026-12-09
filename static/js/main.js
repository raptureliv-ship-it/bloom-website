
const enterButton = document.getElementById("enterButton");
const gardenFlowers = document.getElementById("gardenFlowers");
const gardenStars = document.getElementById("gardenStars");

/* =========================================
   FLOWER POSITIONS AND COLOURS
========================================= */

const flowerBeds = [
    // Main flower field
    { x: 1, bottom: -5, size: 250, delay: 0.1, type: "rose", colors: ["#651027", "#a9234b", "#ed789c"] },
    { x: 9, bottom: 1, size: 165, delay: 0.55, type: "cosmos", colors: ["#a52b68", "#e66ca5", "#f5a8c5"] },
    { x: 19, bottom: -7, size: 205, delay: 0.35, type: "peony", colors: ["#7c1c3e", "#b83b62", "#e982a0"] },
    { x: 29, bottom: -4, size: 125, delay: 0.9, type: "wild", colors: ["#a83d71", "#e58ab2", "#f8bfd3"] },
    { x: 39, bottom: -9, size: 175, delay: 0.7, type: "rose", colors: ["#74172f", "#ad3154", "#e77b98"] },
    { x: 57, bottom: -8, size: 150, delay: 1.05, type: "cosmos", colors: ["#8d2860", "#cf5792", "#f1a2c4"] },
    { x: 68, bottom: -5, size: 205, delay: 0.45, type: "peony", colors: ["#771a38", "#b52f59", "#ed829d"] },
    { x: 79, bottom: -6, size: 145, delay: 0.8, type: "wild", colors: ["#963c72", "#d66e9d", "#f6b5cf"] },
    { x: 89, bottom: -7, size: 220, delay: 0.2, type: "rose", colors: ["#821936", "#c13d61", "#f08da6"] },
    { x: 95, bottom: 0, size: 155, delay: 1.2, type: "cosmos", colors: ["#9d2868", "#dc6da7", "#f6b1cc"] },

    // Smaller flowers behind the main field
    { x: 5, bottom: 19, size: 105, delay: 1.35, type: "wild", colors: ["#9b315f", "#d86d98", "#f2adc5"] },
    { x: 25, bottom: 12, size: 112, delay: 1.5, type: "cosmos", colors: ["#8e2b61", "#cf6095", "#f0a8c4"] },
    { x: 75, bottom: 15, size: 118, delay: 1.25, type: "wild", colors: ["#9a315d", "#d46a8d", "#f4b0c2"] },
    { x: 98, bottom: 20, size: 108, delay: 1.65, type: "cosmos", colors: ["#8b2457", "#cf5792", "#f1a2c4"] },

    // Extra flowers filling the bottom middle
    { x: 14, bottom: -12, size: 145, delay: 1.0, type: "peony", colors: ["#7e1a43", "#c03972", "#f08ab3"] },
    { x: 33, bottom: -15, size: 155, delay: 1.3, type: "cosmos", colors: ["#a12b65", "#df639b", "#f6a9c8"] },
    { x: 47, bottom: -13, size: 180, delay: 0.85, type: "rose", colors: ["#78172f", "#b82d55", "#eb7595"] },
    { x: 61, bottom: -14, size: 150, delay: 1.4, type: "peony", colors: ["#832047", "#c34772", "#f08eac"] },
    { x: 84, bottom: -12, size: 155, delay: 1.1, type: "cosmos", colors: ["#9d285d", "#d9578c", "#f39fbe"] },

    // Standout dark maroon and burgundy flowers
    { x: 7, bottom: -9, size: 175, delay: 1.7, type: "rose", colors: ["#390817", "#710e2e", "#b72d55"] },
    { x: 27, bottom: -10, size: 125, delay: 1.9, type: "peony", colors: ["#450b25", "#83143e", "#c02c64"] },
    { x: 53, bottom: -10, size: 135, delay: 1.6, type: "rose", colors: ["#350719", "#771238", "#c02c64"] },
    { x: 73, bottom: -11, size: 165, delay: 1.8, type: "peony", colors: ["#40091f", "#80143c", "#c13c70"] },
    { x: 93, bottom: -10, size: 140, delay: 2.0, type: "rose", colors: ["#3b071b", "#76102e", "#b82b56"] }
];


/* =========================================
   PETAL CREATION
========================================= */

function petal(cx, cy, rx, ry, angle, fill, opacity = 1) {
    return `
        <ellipse
            cx="${cx}"
            cy="${cy}"
            rx="${rx}"
            ry="${ry}"
            transform="rotate(${angle} 120 82)"
            fill="${fill}"
            opacity="${opacity}"
        />
    `;
}


/* =========================================
   FLOWER HEADS
========================================= */

function flowerHead(type, colors) {
    const [deep, mid, light] = colors;
    let petals = "";

    if (type === "cosmos") {

        // Long, delicate outer petals
        for (let i = 0; i < 10; i++) {
            petals += petal(
                120, 53, 8, 29,
                i * 36,
                i % 2 ? light : mid
            );
        }

        // Smaller inner petals
        for (let i = 0; i < 5; i++) {
            petals += petal(
                120, 62, 5, 17,
                i * 72 + 18,
                light,
                0.85
            );
        }

    } else if (type === "peony") {

        // Outer peony petals
        for (let i = 0; i < 12; i++) {
            petals += petal(
                120, 59, 12, 28,
                i * 30,
                i % 3 === 0 ? light : mid,
                0.92
            );
        }

        // Middle petals
        for (let i = 0; i < 10; i++) {
            petals += petal(
                120, 65, 9, 21,
                i * 36 + 15,
                i % 2 ? mid : light
            );
        }

        // Inner petals
        for (let i = 0; i < 7; i++) {
            petals += petal(
                120, 69, 6, 13,
                i * 51,
                light
            );
        }

    } else if (type === "wild") {

        // Simple, elegant wildflowers
        for (let i = 0; i < 7; i++) {
            petals += petal(
                120, 54, 8, 25,
                i * 51.4,
                i % 2 ? light : mid
            );
        }

    } else {

        // Layered rose petals
        for (let i = 0; i < 9; i++) {
            petals += petal(
                120, 57, 11, 27,
                i * 40,
                mid,
                0.94
            );
        }

        for (let i = 0; i < 7; i++) {
            petals += petal(
                120, 65, 8, 20,
                i * 51.4 + 18,
                light
            );
        }

        petals += `
            <path
                d="M120 55
                   C145 58 148 82 127 95
                   C145 92 145 112 120 117
                   C95 112 95 92 113 95
                   C92 82 95 58 120 55Z"
                fill="${deep}"
                opacity=".92"
            />

            <path
                d="M120 64
                   C135 69 137 85 120 95
                   C103 85 105 69 120 64Z"
                fill="${light}"
            />
        `;
    }

    return `
        <g class="bloom">
            ${petals}

            <circle cx="120" cy="82" r="10" fill="#d99a55"/>
            <circle cx="120" cy="82" r="6" fill="#f4d28b"/>

            <g fill="#fff0c4" opacity=".8">
                <circle cx="116" cy="79" r="1.5"/>
                <circle cx="124" cy="84" r="1.3"/>
                <circle cx="120" cy="88" r="1.2"/>
                <circle cx="126" cy="77" r="1"/>
            </g>
        </g>
    `;
}


/* =========================================
   COMPLETE FLOWER SVG
========================================= */

function flowerSVG(type, colors, index) {
    const flip = index % 2 ? -1 : 1;

    return `
    <svg class="botanical-svg"
         viewBox="0 0 240 360"
         role="presentation"
         aria-hidden="true">

        <defs>
            <linearGradient id="stem-${index}" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stop-color="#8fa56a"/>
                <stop offset="1" stop-color="#354d38"/>
            </linearGradient>

            <linearGradient id="leaf-${index}" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#9eae72"/>
                <stop offset=".45" stop-color="#536f4c"/>
                <stop offset="1" stop-color="#263d31"/>
            </linearGradient>
        </defs>

        <g class="plant-stem">

            <path
                d="M120 345
                   C${120 + 12 * flip} 285
                   ${120 - 10 * flip} 220
                   120 115"
                fill="none"
                stroke="url(#stem-${index})"
                stroke-width="5"
                stroke-linecap="round"
            />

            <path
                d="M119 280
                   C${80 * flip + 120} 260
                   ${80 * flip + 120} 235
                   ${62 * flip + 120} 224
                   C${95 * flip + 120} 222
                   113 245 119 280Z"
                fill="url(#leaf-${index})"
                stroke="#a0ad78"
                stroke-opacity=".28"
                stroke-width="1"
            />

            <path
                d="M120 228 Q${80 * flip + 120} 225 ${62 * flip + 120} 224"
                fill="none"
                stroke="#b2bd88"
                stroke-opacity=".45"
                stroke-width="1.2"
            />

            <path
                d="M120 190
                   C${120 - 70 * flip} 176
                   ${120 - 75 * flip} 153
                   ${120 - 91 * flip} 145
                   C${120 - 52 * flip} 137
                   ${120 - 28 * flip} 158
                   120 190Z"
                fill="url(#leaf-${index})"
                stroke="#a0ad78"
                stroke-opacity=".28"
                stroke-width="1"
            />

            <path
                d="M120 190 Q${120 - 57 * flip} 157 ${120 - 91 * flip} 145"
                fill="none"
                stroke="#b2bd88"
                stroke-opacity=".42"
                stroke-width="1.2"
            />

            <path
                d="M120 145
                   C${120 + 25 * flip} 133
                   ${120 + 37 * flip} 119
                   ${120 + 34 * flip} 103
                   C${120 + 5 * flip} 111
                   ${120 - 5 * flip} 126
                   120 145Z"
                fill="url(#leaf-${index})"
                stroke="#a0ad78"
                stroke-opacity=".25"
                stroke-width="1"
            />

        </g>

        <path
            d="M120 118
               C105 111 101 99 108 91
               C112 103 117 106 120 108
               C123 99 130 94 135 92
               C137 105 131 114 120 118Z"
            fill="#627b4b"
        />

        ${flowerHead(type, colors)}

    </svg>`;
}


/* =========================================
   CLIMBING VINES
========================================= */

function createVine(index, side) {
    const isLeft = side === "left";
    const startX = isLeft ? 0 : 100;
    const endX = isLeft ? 31 : 69;
    const direction = isLeft ? 1 : -1;

    return `
    <svg class="garden-vine garden-vine-${side}"
         viewBox="0 0 100 420"
         preserveAspectRatio="none"
         aria-hidden="true">

        <path
            class="vine-main"
            d="M${startX} 420
               C${startX + 25 * direction} 330
               ${startX - 8 * direction} 240
               ${endX} 0"
            fill="none"
            stroke="#536b48"
            stroke-width="2.4"
            stroke-linecap="round"
        />

        ${[55, 115, 185, 255, 325].map((y, i) => {
            const x = isLeft ? 18 + (i % 2) * 5 : 82 - (i % 2) * 5;
            const leafSide = i % 2 ? -1 : 1;

            return `
                <path
                    class="vine-leaf"
                    style="--leaf-delay:${0.7 + i * 0.18}s"
                    d="M${x} ${y}
                       q${18 * leafSide} -20
                       ${27 * leafSide} -5
                       q-10 18 -27 5Z"
                    fill="#71865a"
                    opacity=".88"
                />
            `;
        }).join("")}

    </svg>`;
}


/* =========================================
   CREATE ALL GARDEN FLOWERS
========================================= */

function createGardenFlowers() {
    if (!gardenFlowers) return;

    gardenFlowers.innerHTML = "";

    gardenFlowers.insertAdjacentHTML("beforeend", createVine(0, "left"));
    gardenFlowers.insertAdjacentHTML("beforeend", createVine(1, "right"));

    flowerBeds.forEach((flower, index) => {
        const wrapper = document.createElement("div");

        wrapper.className = "garden-flower";

        wrapper.style.setProperty("--flower-x", `${flower.x}%`);
        wrapper.style.setProperty("--flower-bottom", `${flower.bottom}%`);
        wrapper.style.setProperty("--flower-size", `${flower.size}px`);
        wrapper.style.setProperty("--flower-delay", `${flower.delay}s`);
        wrapper.style.setProperty("--flower-sway", `${5.5 + (index % 4) * 0.8}s`);

        wrapper.innerHTML = flowerSVG(flower.type, flower.colors, index);

        gardenFlowers.appendChild(wrapper);
    });
}


/* =========================================
   CREATE GLOWING STARS
========================================= */

function createGardenStars() {
    if (!gardenStars) return;

    gardenStars.innerHTML = "";

    for (let i = 0; i < 34; i++) {
        const star = document.createElement("span");

        star.className = "garden-star";

        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;

        star.style.setProperty("--star-delay", `${Math.random() * 5}s`);
        star.style.setProperty("--star-duration", `${2.5 + Math.random() * 3}s`);

        gardenStars.appendChild(star);
    }
}


/* =========================================
   START THE GARDEN
========================================= */

createGardenFlowers();
createGardenStars();


/* =========================================
   ENTER BUTTON
========================================= */

if (enterButton) {
    enterButton.addEventListener("click", () => {
        document.body.classList.add("garden-entered");

        enterButton.textContent = "WELCOME TO THE GARDEN";
        enterButton.disabled = true;
    });
}
