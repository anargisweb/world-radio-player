/*
 * ==========================================================
 * PLAYER
 * ==========================================================
 */

const audio = document.getElementById("audio");

const stationsContainer =
    document.getElementById("stations");

const playButton =
    document.getElementById("playButton");

const previousButton =
    document.getElementById("prevButton");

const nextButton =
    document.getElementById("nextButton");

const nowName =
    document.getElementById("nowName");

const nowCover =
    document.getElementById("nowCover");

const volume =
    document.getElementById("volume");

const search =
    document.getElementById("search");

const stationCount =
    document.getElementById("stationCount");


let currentStation = -1;

let isPlaying = false;


/*
 * Render stations
 */

function renderStations(filter = "") {

    stationsContainer.innerHTML = "";

    const filtered = stations.filter(station => {

        const searchable =
            `${station.name} ${station.country}`.toLowerCase();

        return searchable.includes(filter.toLowerCase());

    });


    stationCount.textContent =
        `${filtered.length} stations`;


    if (!filtered.length) {

        stationsContainer.innerHTML = `
            <div class="empty">
                No radio stations found.
            </div>
        `;

        return;
    }


    filtered.forEach(station => {

        const originalIndex =
            stations.indexOf(station);


        const card =
            document.createElement("div");


        card.className =
            "station" +
            (originalIndex === currentStation
                ? " active"
                : "");


        card.innerHTML = `

            <div class="station-cover">
                ${station.flag}
            </div>

            <div class="station-info">

                <div class="station-name">
                    ${station.name}
                </div>

                <div class="station-location">
                    ${station.country}
                </div>

            </div>

            <div class="station-play">
                ${
                    originalIndex === currentStation &&
                    isPlaying
                        ? "❚❚"
                        : "▶"
                }
            </div>

        `;


        card.addEventListener("click", () => {

            if (
                originalIndex === currentStation &&
                isPlaying
            ) {

                pauseRadio();

            } else if (
                originalIndex === currentStation
            ) {

                playRadio();

            } else {

                selectStation(originalIndex);

            }

        });


        stationsContainer.appendChild(card);

    });

}


/*
 * Select station
 */

function selectStation(index) {

    currentStation = index;

    const station =
        stations[currentStation];


    audio.src = station.stream;

    nowName.textContent =
        station.name;

    nowCover.textContent =
        station.flag;


    playRadio();

}


/*
 * Play
 */

async function playRadio() {

    if (currentStation === -1) {

        selectStation(0);

        return;
    }


    try {

        await audio.play();

        isPlaying = true;

        playButton.textContent = "❚❚";

        renderStations(search.value);

    } catch (error) {

        console.error(
            "Could not play station:",
            error
        );

    }

}


/*
 * Pause
 */

function pauseRadio() {

    audio.pause();

    isPlaying = false;

    playButton.textContent = "▶";

    renderStations(search.value);

}


/*
 * Main play button
 */

playButton.addEventListener(
    "click",
    () => {

        if (isPlaying) {

            pauseRadio();

        } else {

            playRadio();

        }

    }
);


/*
 * Previous station
 */

previousButton.addEventListener(
    "click",
    () => {

        if (currentStation === -1) {

            selectStation(0);

            return;
        }


        const previous =
            (
                currentStation - 1 +
                stations.length
            ) % stations.length;


        selectStation(previous);

    }
);


/*
 * Next station
 */

nextButton.addEventListener(
    "click",
    () => {

        if (currentStation === -1) {

            selectStation(0);

            return;
        }


        const next =
            (currentStation + 1)
            % stations.length;


        selectStation(next);

    }
);


/*
 * Volume
 */

volume.addEventListener(
    "input",
    event => {

        audio.volume =
            event.target.value;

    }
);


audio.volume = volume.value;


/*
 * Search
 */

search.addEventListener(
    "input",
    event => {

        renderStations(
            event.target.value
        );

    }
);


/*
 * Stream error
 */

audio.addEventListener(
    "error",
    () => {

        isPlaying = false;

        playButton.textContent = "▶";

        console.error(
            "Radio stream unavailable:",
            audio.src
        );

    }
);


/*
 * Initial render
 */

renderStations();
