const allTeams = [
      "Australia", "China", "Indonesia", "Iran", "Iraq", "Japan", "Jordan", "Kuwait", "Lebanon", "Malaysia", "Palestine", "Qatar", "Saudi Arabia", "South Korea", "Syria", "Thailand", "UAE", "Uzbekistan", "Vietnam",
      "Algeria", "Burkina Faso", "Cameroon", "Côte d’Ivoire", "Egypt", "Gabon", "Ghana", "Guinea", "Mali", "Morocco", "Nigeria", "Senegal", "South Africa", "Tunisia",
      "Argentina", "Bolivia", "Brazil", "Chile", "Colombia", "Costa Rica", "Ecuador", "Honduras", "Jamaica", "Mexico", "Panama", "Paraguay", "Peru", "United States", "Uruguay", "Venezuela",
      "Albania", "Austria", "Belgium", "Bosnia and Herzegovina", "Bulgaria", "Croatia", "Czech Republic", "Denmark", "England", "France", "Germany", "Greece", "Hungary", "Iceland", "Ireland", "Israel", "Italy", "Netherlands", "Northern Ireland", "Norway", "Poland", "Portugal", "Romania", "Russia", "Scotland", "Serbia", "Slovakia", "Slovenia", "Spain", "Sweden", "Switzerland", "Turkey", "Ukraine", "Wales",
      "Olympique Lyon 05/06", "E-Football", "Inter Milan 05/06", "FC Barcelona 05/06", "European Classics", "World Classics", "FC Bayern Munich 05/06", "AC Milan 05/06", "Arsenal FC 05/06", "Juventus 05/06", "Chelsea 05/06", "Manchester United 05/06", "Liverpool FC 05/06", "Real Madrid 05/06",
      "Dewa United", "Madura United FC", "Malut United", "Persebaya Surabaya", "Persib Bandung", "Persija Jakarta", "Persip Jepara", "Persik Kediri", "Persis Solo", "Persita Tangerang", "PSBS Biak", "PSIM Yogyakarta", "PSM Makassar", "Semen Padang",
      "Melbourne Victory FC", "Sydney FC", "Pohang Steelers FC", "Buriram United FC", "FK Lokomotiv Tashkent", "FK Pakhtakor Tashkent", "Becamex Binh Duong FC", "Sepahan", "Tractor Sazi Tabriz FC", "Zob Ahan FC", "Gamba Osaka", "FC Tokyo", "Sanfrecce Hiroshima", "Urawa Red Diamonds", "Jiangsu Suning FC", "Guangzhou Evergrande", "Shandong Luneng", "Dalian Yifang", "Shanghai SIPG FC", "Jeonbuk Motors", "FC Seoul", "Al Ain SCC", "Al Jazira SCC", "Al Nasr SC (Dubai)", "Al Duhail SC", "Nasaf Qarshi FK", "Esteghlal FC", "Persepolis", "Al Nassr FC", "Al Hilal FC (Riyadh)", "Al Ittihad FC (Jeddah)", "Al Ahli SC (Jeddah)",
      "Deportivo Cali", "Deportes Tolima", "Junior FC", "Olimpia", "Independiente Medellín", "Cerro Porteño", "Once Caldas", "Atlético Nacional", "Millonarios FC", "FBC Melgar", "Club Nacional", "Club Libertad", "Barcelona SC", "Club San José", "Wilstermann", "Sporting Cristal", "Alianza Lima", "CS Emelec", "Independiente Santa Fe", "Deportivo Lara", "CA Peñarol", "LDU Quito",
      "Santiago Wanderers", "Unión Española", "Universidad Católica", "Universidad de Chile", "Universidad de Concepción", "Deportes Iquique", "Deportes Temuco", "Everton", "Huachipato", "O’Higgins", "Palestino", "San Luis", "Audax Italiano", "Cobresal", "Colo Colo", "Antofagasta",
      "CA Talleres de Córdoba", "CA Temperley", "CA Tigre", "Unión de Santa Fe", "Vélez Sarsfield", "Godoy Cruz", "CA Huracán", "CA Independiente", "Lanús", "Newell’s Old Boys", "Olimpo", "Patronato", "CA Banfield", "CA Belgrano de Córdoba", "CA Boca Juniors", "Colón de Santa Fe", "Defensa y Justicia", "Estudiantes de La Plata", "Gimnasia y Esgrima La Plata", "Arsenal de Sarandí", "Atlético de Rafaela", "Atlético Tucumán", "Argentinos Juniors", "Racing Club", "CA River Plate", "Rosario Central", "San Lorenzo", "San Martín San Juan", "CA San Martín",
      "Grêmio", "SC Internacional", "Palmeiras", "EC Bahia", "Vasco da Gama", "Santos FC", "São Paulo FC", "Fortaleza EC", "Avaí FC", "Atlético Mineiro", "Atlético Paranaense", "Botafogo", "Ceará Sporting Club", "C.R. Flamengo", "Fluminense FC", "Cruzeiro EC",
      "Puebla", "Pumas", "Querétaro", "Santos", "Tigres", "Toluca", "Atlético San Luis", "América", "Atlas", "Lobos", "Tijuana", "Cruz Azul", "Necaxa", "Guadalajara", "León", "Morelia", "Monterrey", "Pachuca",
      "Rangers FC", "Celtic FC", "Club Brugge", "RSC Anderlecht", "FC Red Bull Salzburg", "Trabzonspor", "FC Zenit St. Petersburg", "PFK CSKA Moskva", "FK Krasnodar", "Lokomotiv Moscow", "PFC Ludogorets Razgrad", "FC Dynamo Kyiv", "FK Shakhtar Donetsk", "Olympiacos SFP", "LASK Linz", "Panathinaikos FC", "CFR Cluj", "FK Crvena Zvezda", "FK Partizan", "SK Slavia Praha",
      "FC Augsburg", "Borussia M’Gladbach", "Eintracht Frankfurt", "RB Leipzig", "SC Paderborn 07", "Stuttgart", "Bayer 04 Leverkusen", "Borussia Dortmund", "FC Bayern München", "VfL Wolfsburg", "1. FC Köln", "1. FC Union Berlin", "1. FSV Mainz 05", "SV Werder Bremen", "TSG 1899 Hoffenheim",
      "Boavista FC", "CD Santa Clara", "CD Tondela", "CS Marítimo", "Deportivo Aves", "FC Famalicão", "Paços de Ferreira", "Portimonense SC", "Rio Ave FC", "Vitória FC", "Vitória SC", "SC Braga", "SL Benfica", "FC Porto", "Sporting CP",
      "Racing Santander", "RC Deportivo de La Coruña", "Real Sporting de Gijón", "Real Valladolid", "Real Zaragoza", "SD Eibar", "CD Leganés", "CD Mirandés", "CD Numancia", "CD Tenerife", "CF Fuenlabrada", "Extremadura UD", "Granada CF", "Albacete Balompié", "AD Alcorcón", "Cádiz CF", "CD Lugo", "SD Huesca", "SD Ponferradina", "UD Almería", "UD Las Palmas", "Villarreal CF", "Elche CF", "FC Barcelona", "Getafe CF", "Girona FC", "Levante UD", "Rayo Vallecano", "Athletic Club", "Atlético de Madrid", "CA Osasuna", "Celta de Vigo", "RCD Mallorca", "Real Betis", "Real Madrid CF", "Real Oviedo", "Real Sociedad", "Sevilla FC",
      "PSV Eindhoven", "RKC Waalwijk", "SC Heerenveen", "Sparta Rotterdam", "Vitesse", "VV Venlo", "Willem II", "FC Twente", "Feyenoord Rotterdam", "FC Emmen", "FC Utrecht", "Fortuna Sittard", "Heracles Almelo", "PEC Zwolle", "ADO Den Haag", "AFC Ajax", "AZ Alkmaar", "FC Groningen",
      "Venezia FC", "U.C. Sampdoria", "US Salernitana 1919", "U.S. Città di Palermo", "FC Crotone", "Cosenza Calcio", "Delfino Pescara 1936", "Empoli FC", "Frosinone Calcio", "Pordenone Calcio", "SPAL 1907", "A.C. ChievoVerona", "AC Monza", "AC Perugia Calcio", "Ascoli Calcio", "AC Milan", "AC Fiorentina", "AC Pisa 1909", "AS Roma", "Brescia Calcio", "US Sassuolo", "Udinese Calcio", "US Cremonese", "U.S. Lecce", "Inter", "Juventus FC", "S.S. Lazio", "SSC Napoli", "Torino Football Club", "Atalanta B.C.", "Bologna FC 1909", "Cagliari Calcio", "Como 1907", "Parma Calcio 1913", "Genoa CFC", "Hellas Verona",
      "Gazélec FC Ajaccio", "Girondins de Bordeaux", "Red Star FC", "SC Bastia", "Tours FC", "Stade Malherbe Caen", "Stade Lavallois", "AC Ajaccio", "Amiens SC", "AS Nancy Lorraine", "AS Saint-Étienne", "US Orléans", "Valenciennes FC", "RC Strasbourg Alsace", "Stade Brestois 29", "Stade de Reims", "Stade Rennais FC", "Toulouse FC", "FC Lorient", "FC Nantes", "Havre AC", "LOSC Lille", "Montpellier Hérault SC", "OGC Nice", "Olympique Lyonnais", "AJ Auxerre", "Angers SCO", "AS Monaco",
      "Watford FC", "Southampton FC", "Stoke City", "Swansea City", "West Bromwich Albion", "Wrexham AFC", "Queens Park Rangers", "Norwich City", "Oxford United", "Preston North End", "Reading FC", "Sheffield United", "Sheffield Wednesday", "Ipswich Town", "Coventry City", "Derby County", "Hull City", "Leicester City", "Middlesbrough FC", "Millwall FC", "Bournemouth", "Arsenal FC", "Aston Villa FC", "Brentford", "Brighton & Hove Albion", "Burnley FC", "Chelsea FC", "Crystal Palace", "Everton FC", "Fulham FC", "Birmingham City", "Blackburn Rovers", "Bristol City", "Cardiff City", "Liverpool FC", "Manchester City", "Manchester United", "Newcastle United", "Nottingham Forest", "Sunderland", "Tottenham Hotspur", "West Ham United", "Wolverhampton Wanderers"
    ];

    const teamGroups = new Map();
    const groupRanges = [
      ["Australia", "Vietnam", "Tim Nasional · Asia & Oseania"],
      ["Algeria", "Tunisia", "Tim Nasional · Afrika"],
      ["Argentina", "Venezuela", "Tim Nasional · Amerika"],
      ["Albania", "Wales", "Tim Nasional · Eropa"],
      ["Olympique Lyon 05/06", "Real Madrid 05/06", "Tim Klasik"],
      ["Dewa United", "Semen Padang", "BRI Super League · Indonesia"],
      ["Melbourne Victory FC", "Al Ahli SC (Jeddah)", "Klub Asia & Timur Tengah"],
      ["Deportivo Cali", "LDU Quito", "Klub Amerika Selatan"],
      ["Santiago Wanderers", "Antofagasta", "Campeonato Scotiabank · Chile"],
      ["CA Talleres de Córdoba", "CA San Martín", "Superliga Argentina"],
      ["Grêmio", "Cruzeiro EC", "Campeonato Brasileiro Série A"],
      ["Puebla", "Pachuca", "Liga MX · Meksiko"],
      ["Rangers FC", "SK Slavia Praha", "Klub Eropa lainnya"],
      ["FC Augsburg", "TSG 1899 Hoffenheim", "Bundesliga · Jerman"],
      ["Boavista FC", "Sporting CP", "Primeira Liga · Portugal"],
      ["Racing Santander", "Sevilla FC", "LaLiga / Liga 123 · Spanyol"],
      ["PSV Eindhoven", "FC Groningen", "Eredivisie · Belanda"],
      ["Venezia FC", "Hellas Verona", "Serie A / Serie B · Italia"],
      ["Gazélec FC Ajaccio", "AS Monaco", "Ligue 1 / Ligue 2 · Prancis"],
      ["Watford FC", "Millwall FC", "Sky Bet Championship"],
      ["Bournemouth", "Fulham FC", "Premier League · Inggris"],
      ["Birmingham City", "Cardiff City", "EFL Championship · Inggris"],
      ["Liverpool FC", "Wolverhampton Wanderers", "Premier League · Inggris"]
    ];

    groupRanges.forEach(([firstTeam, lastTeam, group]) => {
      const start = allTeams.indexOf(firstTeam);
      const end = allTeams.indexOf(lastTeam);
      if (start < 0 || end < start) {
        throw new Error(`Rentang grup tidak valid: ${group}`);
      }
      for (let index = start; index <= end; index += 1) {
        teamGroups.set(allTeams[index], group);
      }
    });

    function getTeamGroup(team) {
      return teamGroups.get(team) || "Klub internasional";
    }

    const available = [...allTeams];
    const wheel = document.getElementById("wheel");
    const wheelName = document.getElementById("wheelName");
    const ctx = wheel.getContext("2d");
    const spinButton = document.getElementById("spinButton");
    const resetButton = document.getElementById("resetButton");
    const soundButton = document.getElementById("soundButton");
    const resultName = document.getElementById("resultName");
    const resultGroup = document.getElementById("resultGroup");
    const resultLabel = document.getElementById("resultLabel");
    const teamCount = document.getElementById("teamCount");
    const selectedCount = document.getElementById("selectedCount");
    const selectedList = document.getElementById("selectedList");
    const resetSelectedButton = document.getElementById("resetSelectedButton");
    let rotation = 0;
    let spinning = false;
    let namePreviewTimeout = null;
    const selectedTeams = [];
    let soundEnabled = true;
    let audioContext = null;
    let spinTickTimeout = null;

    function getAudioContext() {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return null;
      if (!audioContext) audioContext = new AudioContextClass();
      return audioContext;
    }

    function playTone(frequency, startTime, duration, type, volume) {
      const audio = getAudioContext();
      if (!audio || !soundEnabled) return;
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, startTime);
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.start(startTime);
      oscillator.stop(startTime + duration + 0.02);
    }

    function playSpinTick(index) {
      const audio = getAudioContext();
      if (!audio || !soundEnabled) return;
      const now = audio.currentTime;
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.type = "square";
      oscillator.frequency.setValueAtTime(Math.max(520, 1320 - index * 24), now);
      gain.gain.setValueAtTime(0.075, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.start(now);
      oscillator.stop(now + 0.05);
    }

    async function startSpinSound() {
      if (!soundEnabled) return;
      const audio = getAudioContext();
      if (!audio) return;
      if (audio.state === "suspended") {
        try {
          await audio.resume();
        } catch (error) {
          console.warn("Audio playback could not start.", error);
          return;
        }
      }
      if (!spinning || !soundEnabled) return;
      let tick = 0;
      function scheduleTick() {
        if (!spinning || !soundEnabled) return;
        playSpinTick(tick);
        tick += 1;
        const slowdown = Math.min(tick / 27, 1);
        spinTickTimeout = setTimeout(scheduleTick, 48 + slowdown * slowdown * 190);
      }
      scheduleTick();
    }

    function stopSpinSound() {
      clearTimeout(spinTickTimeout);
      spinTickTimeout = null;
    }

    function playCelebration() {
      if (!soundEnabled) return;
      const audio = getAudioContext();
      if (!audio) return;
      const fanfare = () => {
        const now = audio.currentTime + 0.03;
        const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.51, 1567.98];
        notes.forEach((note, index) => {
          const at = now + index * 0.13;
          playTone(note, at, index === notes.length - 1 ? 0.65 : 0.2, "sawtooth", 0.12);
          playTone(note * 2, at, 0.16, "triangle", 0.035);
        });
        [523.25, 659.25, 783.99, 1046.5].forEach(note => {
          playTone(note, now + 1.08, 0.85, "triangle", 0.07);
        });
        [130.81, 196, 261.63].forEach(note => {
          playTone(note, now + 1.08, 0.65, "sine", 0.1);
        });
      };

      if (audio.state === "suspended") {
        audio.resume().then(fanfare).catch(error => console.warn("Audio playback could not start.", error));
      } else {
        fanfare();
      }
    }

    function randomIndex(max) {
      const values = new Uint32Array(1);
      const range = 0x100000000;
      const limit = range - (range % max);
      let value;
      do {
        crypto.getRandomValues(values);
        value = values[0];
      } while (value >= limit);
      return value % max;
    }

    function drawWheel() {
      const size = wheel.clientWidth;
      if (!size) return;
      const ratio = window.devicePixelRatio || 1;
      wheel.width = Math.round(size * ratio);
      wheel.height = Math.round(size * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, size, size);
      const radius = size / 2;
      const arc = (Math.PI * 2) / Math.max(available.length, 1);
      const colors = ["#845ef7", "#20b8a7", "#f29e4c", "#e76f91", "#4f8ef7", "#e5bf45", "#38a169", "#d56bd0"];

      available.forEach((team, index) => {
        const start = -Math.PI / 2 + index * arc;
        const end = start + arc;
        ctx.beginPath();
        ctx.moveTo(radius, radius);
        ctx.arc(radius, radius, radius - 5, start, end);
        ctx.closePath();
        ctx.fillStyle = colors[index % colors.length];
        ctx.fill();
        ctx.strokeStyle = "rgba(16,21,34,.72)";
        ctx.lineWidth = Math.max(1, Math.min(3, size / 150));
        ctx.stroke();

        if (available.length <= 18) {
          ctx.save();
          ctx.translate(radius, radius);
          ctx.rotate(start + arc / 2);
          ctx.textAlign = "right";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "#fff";
          ctx.font = `700 ${Math.max(9, Math.min(12, size / 34))}px system-ui, sans-serif`;
          const label = team.length > 19 ? `${team.slice(0, 17)}…` : team;
          ctx.fillText(label, radius - 18, 0, radius * .62);
          ctx.restore();
        }
      });

      if (available.length === 0) {
        ctx.beginPath();
        ctx.arc(radius, radius, radius - 5, 0, Math.PI * 2);
        ctx.fillStyle = "#30394c";
        ctx.fill();
      }
    }

    function renderWheel() {
      teamCount.textContent = `${available.length} tim tersisa`;
      spinButton.disabled = spinning || available.length === 0;
      resetButton.disabled = spinning;
      drawWheel();
      renderSelected();
    }

    function renderSelected() {
      selectedCount.textContent = `${selectedTeams.length} terpilih`;
      resetSelectedButton.disabled = spinning || selectedTeams.length === 0;
      selectedList.replaceChildren();

      if (selectedTeams.length === 0) {
        const empty = document.createElement("div");
        empty.className = "selected-empty";
        empty.textContent = "Tim yang terpilih akan muncul di sini setelah roda diputar.";
        selectedList.append(empty);
        return;
      }

      const fragment = document.createDocumentFragment();
      selectedTeams.forEach((selection, index) => {
        const entry = document.createElement("div");
        entry.className = "selected-entry";
        const number = document.createElement("span");
        number.className = "selected-number";
        number.textContent = String(selectedTeams.length - index);
        const details = document.createElement("span");
        details.className = "selected-details";
        const name = document.createElement("span");
        name.className = "selected-team-name";
        name.textContent = selection.name;
        const group = document.createElement("span");
        group.className = "selected-team-group";
        group.textContent = selection.group;
        details.append(name, group);
        entry.append(number, details);
        fragment.append(entry);
      });
      selectedList.append(fragment);
    }

    function previewTeamName(index) {
      if (!spinning || available.length === 0) return;
      const team = available[index % available.length];
      wheelName.textContent = team;
      resultName.textContent = team;
      resultGroup.textContent = getTeamGroup(team);
      const slowdown = Math.min(index / 25, 1);
      namePreviewTimeout = setTimeout(() => previewTeamName(index + 1), 45 + slowdown * slowdown * 190);
    }

    function spin() {
      if (spinning || available.length === 0) return;
      spinning = true;
      renderWheel();
      resultLabel.textContent = "Nama tim bergulir";
      previewTeamName(randomIndex(available.length));
      startSpinSound();

      const selectedIndex = randomIndex(available.length);
      const selectedTeam = available[selectedIndex];
      const arc = (Math.PI * 2) / available.length;
      const desired = ((-(selectedIndex + .5) * arc) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
      const current = ((rotation % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const fullTurn = Math.PI * 2;
      const extraTurns = 6 + randomIndex(9);
      const clockwise = randomIndex(2) === 0;
      const distance = clockwise
        ? (desired - current + fullTurn) % fullTurn
        : (current - desired + fullTurn) % fullTurn;
      const delta = (clockwise ? 1 : -1) * (extraTurns * fullTurn + distance);
      const easingCurves = [
        value => 1 - Math.pow(1 - value, 3),
        value => 1 - Math.pow(1 - value, 5),
        value => Math.sin((value * Math.PI) / 2)
      ];
      const ease = easingCurves[randomIndex(easingCurves.length)];
      const startRotation = rotation;
      const targetRotation = rotation + delta;
      const duration = 4200 + randomIndex(4001);
      const startedAt = performance.now();

      function animate(now) {
        const progress = Math.min((now - startedAt) / duration, 1);
        rotation = startRotation + delta * ease(progress);
        wheel.style.transform = `rotate(${rotation}rad)`;
        if (progress < 1) {
          requestAnimationFrame(animate);
          return;
        }

        rotation = targetRotation;
        wheel.style.transform = `rotate(${rotation}rad)`;
        stopSpinSound();
        clearTimeout(namePreviewTimeout);
        namePreviewTimeout = null;
        available.splice(selectedIndex, 1);
        selectedTeams.unshift({ name: selectedTeam, group: getTeamGroup(selectedTeam) });
        resultLabel.textContent = "Tim terpilih";
        wheelName.textContent = selectedTeam;
        resultName.textContent = selectedTeam;
        resultGroup.textContent = getTeamGroup(selectedTeam);
        spinning = false;
        renderWheel();
        playCelebration();
      }

      requestAnimationFrame(animate);
    }

    spinButton.addEventListener("click", spin);
    soundButton.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      soundButton.setAttribute("aria-pressed", String(soundEnabled));
      soundButton.textContent = soundEnabled ? "🔊 Suara aktif" : "🔇 Suara mati";
      if (!soundEnabled) stopSpinSound();
    });
    resetButton.addEventListener("click", () => {
      if (spinning) return;
      clearTimeout(namePreviewTimeout);
      namePreviewTimeout = null;
      available.splice(0, available.length, ...allTeams);
      selectedTeams.length = 0;
      rotation = 0;
      wheel.style.transform = "rotate(0rad)";
      wheelName.textContent = "⚽";
      resultLabel.textContent = "Hasil undian";
      resultName.textContent = "Siap menentukan tim?";
      resultGroup.textContent = "";
      renderWheel();
    });
    resetSelectedButton.addEventListener("click", () => {
      if (spinning || selectedTeams.length === 0) return;
      const selectedNames = new Set(selectedTeams.map(selection => selection.name));
      available.splice(0, available.length, ...allTeams.filter(team =>
        available.includes(team) || selectedNames.has(team)
      ));
      selectedTeams.length = 0;
      rotation = 0;
      wheel.style.transform = "rotate(0rad)";
      wheelName.textContent = "⚽";
      resultLabel.textContent = "Hasil undian";
      resultName.textContent = "Siap menentukan tim?";
      resultGroup.textContent = "";
      renderWheel();
    });
    new ResizeObserver(drawWheel).observe(wheel);
    renderWheel();