// ---------- Data ----------

const teams = [
  "Mowbray Branch",
  "Elsies River Branch",
  "Claremont Branch",
  "Mandalay Branch",
  "Milnerton Ward",
  "Langa Ward"
];

// Matches with homeGoals of null have not been played yet.
const matches = [
  { round: 1, date: "2026-10-31", time: "10:00", home: "Mowbray Branch", away: "Elsies River Branch", homeGoals: 2, awayGoals: 1 },
  { round: 1, date: "2026-10-31", time: "12:00", home: "Claremont Branch", away: "Langa Ward", homeGoals: 1, awayGoals: 1 },
  { round: 1, date: "2026-10-31", time: "14:00", home: "Mandalay Branch", away: "Milnerton Ward", homeGoals: 0, awayGoals: 2 },

  { round: 2, date: "2026-11-07", time: "10:00", home: "Mowbray Branch", away: "Langa Ward", homeGoals: 3, awayGoals: 0 },
  { round: 2, date: "2026-11-07", time: "12:00", home: "Elsies River Branch", away: "Milnerton Ward", homeGoals: 1, awayGoals: 1 },
  { round: 2, date: "2026-11-07", time: "14:00", home: "Claremont Branch", away: "Mandalay Branch", homeGoals: 2, awayGoals: 2 },

  { round: 3, date: "2026-11-14", time: "10:00", home: "Mowbray Branch", away: "Milnerton Ward", homeGoals: 1, awayGoals: 0 },
  { round: 3, date: "2026-11-14", time: "12:00", home: "Mandalay Branch", away: "Langa Ward", homeGoals: 2, awayGoals: 1 },
  { round: 3, date: "2026-11-14", time: "14:00", home: "Elsies River Branch", away: "Claremont Branch", homeGoals: 0, awayGoals: 3 },

  { round: 4, date: "2026-11-21", time: "10:00", home: "Mowbray Branch", away: "Mandalay Branch", homeGoals: 2, awayGoals: 2 },
  { round: 4, date: "2026-11-21", time: "12:00", home: "Claremont Branch", away: "Milnerton Ward", homeGoals: 1, awayGoals: 0 },
  { round: 4, date: "2026-11-21", time: "14:00", home: "Elsies River Branch", away: "Langa Ward", homeGoals: 2, awayGoals: 0 },

  { round: 5, date: "2026-11-28", time: "10:00", home: "Mowbray Branch", away: "Claremont Branch", homeGoals: 0, awayGoals: 1 },
  { round: 5, date: "2026-11-28", time: "12:00", home: "Elsies River Branch", away: "Mandalay Branch", homeGoals: 1, awayGoals: 0 },
  { round: 5, date: "2026-11-28", time: "14:00", home: "Milnerton Ward", away: "Langa Ward", homeGoals: 3, awayGoals: 1 },

  { round: 6, date: "2026-12-05", time: "10:00", home: "Elsies River Branch", away: "Mowbray Branch", homeGoals: 1, awayGoals: 2 },
  { round: 6, date: "2026-12-05", time: "12:00", home: "Langa Ward", away: "Claremont Branch", homeGoals: 0, awayGoals: 0 },
  { round: 6, date: "2026-12-05", time: "14:00", home: "Milnerton Ward", away: "Mandalay Branch", homeGoals: 2, awayGoals: 2 },

  { round: 7, date: "2026-12-12", time: "10:00", home: "Langa Ward", away: "Mowbray Branch", homeGoals: null, awayGoals: null },
  { round: 7, date: "2026-12-12", time: "12:00", home: "Milnerton Ward", away: "Elsies River Branch", homeGoals: null, awayGoals: null },
  { round: 7, date: "2026-12-12", time: "14:00", home: "Mandalay Branch", away: "Claremont Branch", homeGoals: null, awayGoals: null },

  { round: 8, date: "2026-12-19", time: "10:00", home: "Milnerton Ward", away: "Mowbray Branch", homeGoals: null, awayGoals: null },
  { round: 8, date: "2026-12-19", time: "12:00", home: "Langa Ward", away: "Mandalay Branch", homeGoals: null, awayGoals: null },
  { round: 8, date: "2026-12-19", time: "14:00", home: "Claremont Branch", away: "Elsies River Branch", homeGoals: null, awayGoals: null },

  { round: 9, date: "2026-12-26", time: "10:00", home: "Mandalay Branch", away: "Mowbray Branch", homeGoals: null, awayGoals: null },
  { round: 9, date: "2026-12-26", time: "12:00", home: "Milnerton Ward", away: "Claremont Branch", homeGoals: null, awayGoals: null },
  { round: 9, date: "2026-12-26", time: "14:00", home: "Langa Ward", away: "Elsies River Branch", homeGoals: null, awayGoals: null },

  { round: 10, date: "2027-01-02", time: "10:00", home: "Claremont Branch", away: "Mowbray Branch", homeGoals: null, awayGoals: null },
  { round: 10, date: "2027-01-02", time: "12:00", home: "Mandalay Branch", away: "Elsies River Branch", homeGoals: null, awayGoals: null },
  { round: 10, date: "2027-01-02", time: "14:00", home: "Langa Ward", away: "Milnerton Ward", homeGoals: null, awayGoals: null }
];

// ---------- localStorage helpers ----------

function getSetting(key, fallback) {
  const stored = localStorage.getItem(key);
  if (stored === null) {
    return fallback;
  }
  return JSON.parse(stored);
}

function saveSetting(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ---------- Helper functions ----------

function isPlayed(match) {
  return match.homeGoals !== null;
}

function formatDate(dateText) {
  const date = new Date(`${dateText}T00:00:00`);
  return date.toLocaleDateString("en-ZA", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function getOrdinal(number) {
  if (number === 1) {
    return `${number}st`;
  } else if (number === 2) {
    return `${number}nd`;
  } else if (number === 3) {
    return `${number}rd`;
  }
  return `${number}th`;
}

function fillTeamSelect(select, firstOption) {
  const options = teams.map(function (team) {
    return `<option value="${team}">${team}</option>`;
  });
  select.innerHTML = `${firstOption}${options.join("")}`;
}

function matchHtml(match, favorite) {
  let score = "vs";
  let status = `Kick-off ${match.time}`;
  let extraClass = "";

  if (isPlayed(match)) {
    score = `${match.homeGoals} – ${match.awayGoals}`;
    status = "Full time";
  }

  if (favorite !== "" && (match.home === favorite || match.away === favorite)) {
    extraClass = " match-favorite";
  }

  return `
    <li class="match${extraClass}">
      <p class="match-date">${formatDate(match.date)} · ${status}</p>
      <p class="match-teams"><span>${match.home}</span> <span class="match-score">${score}</span> <span>${match.away}</span></p>
      <p class="match-venue">Round ${match.round} · ${match.home} home ground</p>
    </li>`;
}

function showMatches(list, matchesToShow, favorite) {
  const items = matchesToShow.map(function (match) {
    return matchHtml(match, favorite);
  });
  list.innerHTML = items.join("");
}

// ---------- Standings ----------

function buildStandings() {
  const table = teams.map(function (team) {
    return { team: team, played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, points: 0 };
  });

  matches.forEach(function (match) {
    if (!isPlayed(match)) {
      return;
    }

    const home = table.find(function (row) {
      return row.team === match.home;
    });
    const away = table.find(function (row) {
      return row.team === match.away;
    });

    home.played += 1;
    away.played += 1;
    home.gf += match.homeGoals;
    home.ga += match.awayGoals;
    away.gf += match.awayGoals;
    away.ga += match.homeGoals;

    if (match.homeGoals > match.awayGoals) {
      home.won += 1;
      home.points += 3;
      away.lost += 1;
    } else if (match.homeGoals < match.awayGoals) {
      away.won += 1;
      away.points += 3;
      home.lost += 1;
    } else {
      home.drawn += 1;
      away.drawn += 1;
      home.points += 1;
      away.points += 1;
    }
  });

  table.forEach(function (row) {
    row.gd = row.gf - row.ga;
  });

  return table;
}

function sortStandings(rows, key, direction) {
  const sorted = rows.slice();

  sorted.sort(function (a, b) {
    let difference = 0;

    if (key === "team") {
      difference = a.team.localeCompare(b.team);
    } else {
      difference = a[key] - b[key];
    }

    if (direction === "desc") {
      difference = -difference;
    }

    if (difference === 0) {
      difference = b.points - a.points;
    }
    if (difference === 0) {
      difference = b.gd - a.gd;
    }
    return difference;
  });

  return sorted;
}

function getLeagueTable() {
  return sortStandings(buildStandings(), "points", "desc");
}

// ---------- Home page ----------

function showFavoriteSummary(team) {
  const summary = document.querySelector("#favorite-summary");

  if (team === "") {
    summary.textContent = `Choose a team to see its position and next match.`;
    return;
  }

  const table = getLeagueTable();
  let position = 0;
  table.forEach(function (row, index) {
    if (row.team === team) {
      position = index + 1;
    }
  });

  const nextMatch = matches.find(function (match) {
    return !isPlayed(match) && (match.home === team || match.away === team);
  });

  if (nextMatch) {
    summary.textContent = `${team} are ${getOrdinal(position)} in the table. Next match: ${nextMatch.home} vs ${nextMatch.away} on ${formatDate(nextMatch.date)} at ${nextMatch.time}.`;
  } else {
    summary.textContent = `${team} finished ${getOrdinal(position)} in the table and have no matches left.`;
  }
}

function setUpHomePage() {
  const nextList = document.querySelector("#next-matches");
  if (nextList === null) {
    return;
  }

  const resultsList = document.querySelector("#latest-results");
  const select = document.querySelector("#favorite-team");
  const favorite = getSetting("favoriteTeam", "");

  const upcoming = matches
    .filter(function (match) {
      return !isPlayed(match);
    })
    .slice(0, 3);

  const results = matches
    .filter(function (match) {
      return isPlayed(match);
    })
    .slice(-3)
    .reverse();

  const leader = getLeagueTable()[0];
  document.querySelector("#league-leader").textContent = `Current leaders: ${leader.team} with ${leader.points} points`;

  fillTeamSelect(select, `<option value="">No favorite team</option>`);
  select.value = favorite;
  showFavoriteSummary(favorite);
  showMatches(nextList, upcoming, favorite);
  showMatches(resultsList, results, favorite);

  select.addEventListener("change", function () {
    saveSetting("favoriteTeam", select.value);
    showFavoriteSummary(select.value);
    showMatches(nextList, upcoming, select.value);
    showMatches(resultsList, results, select.value);
  });
}

// ---------- Fixtures page ----------

function setUpFixturesPage() {
  const list = document.querySelector("#fixtures-list");
  if (list === null) {
    return;
  }

  const teamSelect = document.querySelector("#team-filter");
  const statusSelect = document.querySelector("#status-filter");
  const count = document.querySelector("#fixtures-count");
  const favorite = getSetting("favoriteTeam", "");
  const saved = getSetting("fixtureFilters", { team: "all", status: "all" });

  fillTeamSelect(teamSelect, `<option value="all">All teams</option>`);
  teamSelect.value = saved.team;
  statusSelect.value = saved.status;

  function updateFixtures() {
    const shown = matches.filter(function (match) {
      let teamOk = true;
      let statusOk = true;

      if (teamSelect.value !== "all") {
        teamOk = match.home === teamSelect.value || match.away === teamSelect.value;
      }

      if (statusSelect.value === "played") {
        statusOk = isPlayed(match);
      } else if (statusSelect.value === "upcoming") {
        statusOk = !isPlayed(match);
      }

      return teamOk && statusOk;
    });

    saveSetting("fixtureFilters", { team: teamSelect.value, status: statusSelect.value });
    showMatches(list, shown, favorite);

    if (shown.length === 0) {
      count.textContent = `No matches found for these filters.`;
    } else {
      count.textContent = `Showing ${shown.length} of ${matches.length} matches.`;
    }
  }

  teamSelect.addEventListener("change", updateFixtures);
  statusSelect.addEventListener("change", updateFixtures);
  updateFixtures();
}

// ---------- Standings page ----------

function setUpStandingsPage() {
  const body = document.querySelector("#standings-body");
  if (body === null) {
    return;
  }

  const rows = buildStandings();
  const leagueOrder = getLeagueTable();
  const headings = document.querySelectorAll("th[data-key]");
  const buttons = document.querySelectorAll("button[data-sort]");
  let sortKey = "points";
  let sortDirection = "desc";

  const savedSort = getSetting("standingsSort", null);
  if (savedSort !== null) {
    sortKey = savedSort.key;
    sortDirection = savedSort.direction;
  }

  const playedCount = matches.filter(function (match) {
    return isPlayed(match);
  }).length;
  document.querySelector("#rounds-played").textContent = playedCount;

  function showTable() {
    const sorted = sortStandings(rows, sortKey, sortDirection);

    const tableRows = sorted.map(function (row) {
      let position = 0;
      leagueOrder.forEach(function (leagueRow, index) {
        if (leagueRow.team === row.team) {
          position = index + 1;
        }
      });

      let goalDifference = `${row.gd}`;
      if (row.gd > 0) {
        goalDifference = `+${row.gd}`;
      }

      return `
        <tr>
          <td>${position}</td>
          <td>${row.team}</td>
          <td>${row.played}</td>
          <td>${row.won}</td>
          <td>${row.drawn}</td>
          <td>${row.lost}</td>
          <td>${row.gf}</td>
          <td>${row.ga}</td>
          <td>${goalDifference}</td>
          <td><strong>${row.points}</strong></td>
        </tr>`;
    });

    body.innerHTML = tableRows.join("");

    headings.forEach(function (heading) {
      if (heading.getAttribute("data-key") !== sortKey) {
        heading.setAttribute("aria-sort", "none");
      } else if (sortDirection === "asc") {
        heading.setAttribute("aria-sort", "ascending");
      } else {
        heading.setAttribute("aria-sort", "descending");
      }
    });
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      const key = button.getAttribute("data-sort");

      if (key === sortKey) {
        if (sortDirection === "asc") {
          sortDirection = "desc";
        } else {
          sortDirection = "asc";
        }
      } else {
        sortKey = key;
        if (key === "team") {
          sortDirection = "asc";
        } else {
          sortDirection = "desc";
        }
      }

      saveSetting("standingsSort", { key: sortKey, direction: sortDirection });
      showTable();
    });
  });

  showTable();
}

// ---------- Contact form ----------

function setUpContactForm() {
  const form = document.querySelector("#contact-form");
  if (form === null) {
    return;
  }

  const status = document.querySelector("#form-status");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.querySelector("#name").value;
    const topic = document.querySelector("input[name='topic']:checked").value;

    const message = {
      name: name,
      email: document.querySelector("#email").value,
      team: document.querySelector("#team").value,
      topic: topic,
      text: document.querySelector("#message").value
    };

    const savedMessages = getSetting("leagueMessages", []);
    savedMessages.push(message);
    saveSetting("leagueMessages", savedMessages);

    status.textContent = `Thank you, ${name}. Your ${topic} has been saved on this device. Messages saved so far: ${savedMessages.length}.`;
    form.reset();
  });
}

// ---------- Start ----------

setUpHomePage();
setUpFixturesPage();
setUpStandingsPage();
setUpContactForm();
