// Mock data + rendering logic
const data = {
  live: [
    {
      id: 1,
      team1: {name: "NOVA", country: "UA", logo: ""},
      team2: {name: "PHOENIX", country: "SE", logo: ""},
      map: "Anubis",
      time: "LIVE",
      score: "8:7",
      streams: [
        {platform: "Twitch", url: "https://twitch.tv/example", caster: "CasterOne", lang: "EN"},
        {platform: "YouTube", url: "https://youtube.com/example", caster: "UA Stream", lang: "UA"}
      ],
      stats: [
        {player: "s1mple", kills: 18, deaths: 12, assists: 4},
        {player: "b1t", kills: 12, deaths: 15, assists: 2}
      ]
    },
    {
      id: 2,
      team1: {name: "VIKING", country: "NO"},
      team2: {name: "MAGE", country: "PL"},
      map: "Mirage",
      time: "LIVE",
      score: "5:3",
      streams: [{platform:"Twitch", url:"#", caster:"ProCaster", lang:"EN"}],
      stats: []
    }
  ],
  upcoming: [
    {id:11, team1:{name:"REIGN"}, team2:{name:"STORM"}, map:"Dust2", time:"2025-11-04 18:00"},
    {id:12, team1:{name:"ALPHA"}, team2:{name:"BETA"}, map:"Inferno", time:"2025-11-05 20:30"}
  ],
  teams: [
    {name:"NOVA", rating: 1.23},
    {name:"PHOENIX", rating: 1.18},
    {name:"VIKING", rating: 1.12}
  ],
  players: [
    {name:"s1mple", kdr:2.3},
    {name:"zywoo", kdr:1.95},
    {name:"b1t", kdr:1.82}
  ]
}

function el(tag, cls, attrs){ const e = document.createElement(tag); if(cls) e.className = cls; if(attrs) Object.assign(e, attrs); return e; }

function renderMatchCard(m, live=false){
  const card = el('div','match-card');
  const t1 = el('div','team');
  const logo1 = el('div','logo-small'); t1.appendChild(logo1);
  const name1 = el('div',null,{innerText: m.team1.name}); t1.appendChild(name1);

  const vs = el('div','vs', {innerHTML:`<div>${m.map}</div><div style="font-size:14px;color:var(--muted);">${m.time}</div><div style="font-size:16px;margin-top:6px">${m.score || ''}</div>`});

  const t2 = el('div','team');
  const logo2 = el('div','logo-small'); t2.appendChild(logo2);
  const name2 = el('div',null,{innerText: m.team2.name}); t2.appendChild(name2);

  const meta = el('div','match-meta');
  const time = el('div','time', {innerText: m.time});
  const actions = el('div','actions');

  const btnView = el('button','action-btn',{innerText:'Деталі'});
  btnView.addEventListener('click',()=>openMatchModal(m));

  actions.appendChild(btnView);

  if(m.streams && m.streams.length){
    const btnStream = el('button','action-btn',{innerText:'Трансляції'});
    btnStream.addEventListener('click', ()=>openStreams(m));
    actions.appendChild(btnStream);
  }

  meta.appendChild(time);
  meta.appendChild(actions);

  card.appendChild(t1);
  card.appendChild(vs);
  card.appendChild(t2);
  card.appendChild(meta);

  return card;
}

function renderLists(){
  const liveList = document.getElementById('live-list');
  const upList = document.getElementById('upcoming-list');
  liveList.innerHTML=''; upList.innerHTML='';

  data.live.forEach(m=>{
    liveList.appendChild(renderMatchCard(m, true));
  });
  data.upcoming.forEach(m=>{
    upList.appendChild(renderMatchCard(m,false));
  });

  // teams
  const teamsEl = document.getElementById('teams-list');
  teamsEl.innerHTML='';
  data.teams.forEach(t=>{
    const li = document.createElement('li');
    li.innerHTML = `<img alt="${t.name}"> <div style="flex:1"><strong>${t.name}</strong><div style="font-size:13px;color:var(--muted)">Rating ${t.rating}</div></div>`;
    teamsEl.appendChild(li);
  });

  // players
  const playersEl = document.getElementById('players-list');
  playersEl.innerHTML='';
  data.players.forEach(p=>{
    const li = document.createElement('li');
    li.innerHTML = `<img alt="${p.name}"> <div style="flex:1"><strong>${p.name}</strong><div style="font-size:13px;color:var(--muted)">K/D ${p.kdr}</div></div>`;
    playersEl.appendChild(li);
  });
}

function openMatchModal(m){
  const modal = document.getElementById('match-modal');
  const container = document.getElementById('match-detail');
  container.innerHTML='';

  const hdr = document.createElement('div');
  hdr.innerHTML = `<h2 style="margin:0">${m.team1.name} vs ${m.team2.name}</h2><p style="color:var(--muted)">${m.map} • ${m.time} • ${m.score || ''}</p>`;
  container.appendChild(hdr);

  // streams
  if(m.streams && m.streams.length){
    const sBlock = document.createElement('div');
    sBlock.innerHTML = '<h3>Трансляції</h3>';
    m.streams.forEach(s=>{
      const a = document.createElement('a');
      a.href = s.url; a.target='_blank';
      a.className='action-btn';
      a.style.display='inline-block'; a.style.margin='6px';
      a.innerText = `${s.platform} — ${s.caster} (${s.lang})`;
      sBlock.appendChild(a);
    });
    container.appendChild(sBlock);
  }

  // stats
  if(m.stats && m.stats.length){
    const table = document.createElement('table');
    table.style.width='100%'; table.style.marginTop='12px'; table.style.borderCollapse='collapse';
    table.innerHTML = `<thead><tr style="text-align:left;color:var(--muted)"><th>Гравець</th><th>K</th><th>D</th><th>A</th></tr></thead>`;
    const tbody = document.createElement('tbody');
    m.stats.forEach(s=>{
      const tr = document.createElement('tr');
      tr.innerHTML = `<td style="padding:8px 6px">${s.player}</td><td>${s.kills}</td><td>${s.deaths}</td><td>${s.assists}</td>`;
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    container.appendChild(table);
  }

  modal.setAttribute('aria-hidden','false');
}

function openStreams(m){
  // quick modal showing streams — reuse modal content
  openMatchModal(m);
}

document.getElementById('modal-close').addEventListener('click', ()=>{
  document.getElementById('match-modal').setAttribute('aria-hidden','true');
});

document.getElementById('search').addEventListener('input', (e)=>{
  const q = e.target.value.toLowerCase();
  // simple filter: hide matches not matching team names
  const filterFn = (m)=> (m.team1.name + ' ' + (m.team2.name||'')).toLowerCase().includes(q);
  const liveList = document.getElementById('live-list'); liveList.innerHTML='';
  data.live.filter(filterFn).forEach(m=> liveList.appendChild(renderMatchCard(m,true)));
  const upList = document.getElementById('upcoming-list'); upList.innerHTML='';
  data.upcoming.filter(filterFn).forEach(m=> upList.appendChild(renderMatchCard(m,false)));
});

renderLists();
