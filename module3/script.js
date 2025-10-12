let data = JSON.parse(localStorage.getItem('multiverse')) || [];
let selectedLanguageId = null;

// Elements
const languageBar = document.getElementById('language-bar');
const universesContainer = document.getElementById('universes-container');
const themeToggle = document.getElementById('theme-toggle');
const searchInput = document.getElementById('search-input');

// --- THEME TOGGLE ---
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeToggle.className = document.body.classList.contains('dark') ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});

// --- Load saved theme ---
if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark');

// --- SAVE DATA ---
function saveData() {
  localStorage.setItem('multiverse', JSON.stringify(data));
}

// --- NOTIFICATIONS ---
function notify(message) {
  const notif = document.createElement('div');
  notif.textContent = message;
  notif.style.position = 'fixed';
  notif.style.bottom = '1rem';
  notif.style.right = '1rem';
  notif.style.backgroundColor = '#4caf50';
  notif.style.color = '#fff';
  notif.style.padding = '0.5rem 1rem';
  notif.style.borderRadius = '5px';
  notif.style.boxShadow = '0 2px 5px rgba(0,0,0,0.3)';
  notif.style.zIndex = 1000;
  document.body.appendChild(notif);
  setTimeout(() => notif.remove(), 2000);
}

// --- MODAL FUNCTION FOR INPUT ---
function openModal(title, value='', callback){
  const modal = document.createElement('div');
  modal.style.position='fixed';
  modal.style.top='0'; modal.style.left='0'; modal.style.width='100%'; modal.style.height='100%';
  modal.style.background='rgba(0,0,0,0.5)'; modal.style.display='flex'; modal.style.justifyContent='center'; modal.style.alignItems='center';
  modal.style.zIndex='1000';

  const box = document.createElement('div');
  box.style.background='#fff'; box.style.padding='1rem'; box.style.borderRadius='8px'; box.style.minWidth='300px';

  const h = document.createElement('h3'); h.textContent=title;
  const input = document.createElement('input'); input.type='text'; input.value=value;
  input.style.width='100%'; input.style.padding='0.4rem'; input.style.marginTop='0.5rem';
  const btnDiv = document.createElement('div'); btnDiv.style.marginTop='0.5rem'; btnDiv.style.textAlign='right';
  const ok = document.createElement('button'); ok.textContent='OK'; ok.style.marginRight='0.5rem';
  const cancel = document.createElement('button'); cancel.textContent='Cancel';

  ok.onclick = () => { if(input.value.trim() !== ''){ callback(input.value.trim()); document.body.removeChild(modal); } };
  cancel.onclick = () => { document.body.removeChild(modal); };

  btnDiv.append(ok,cancel);
  box.append(h,input,btnDiv);
  modal.appendChild(box);
  document.body.appendChild(modal);
  input.focus();
}

// --- ADD LANGUAGE ---
document.getElementById('add-language').addEventListener('click', () => {
  openModal('Language name', '', (name)=>{
    const lang = { id: Date.now(), name, universes: [] };
    data.push(lang);
    selectedLanguageId = lang.id;
    renderLanguages();
    renderUniverses();
    saveData();
    notify('Language added!');
  });
});

// --- ADD UNIVERSE ---
document.getElementById('add-universe').addEventListener('click', () => {
  if(!selectedLanguageId) return alert('Select a language first');
  openModal('Universe title', '', (universeTitle)=>{
    const universe = { id: Date.now(), title: universeTitle, description: '', media: [], works: [] };
    const lang = data.find(l => l.id === selectedLanguageId);
    lang.universes.push(universe);
    renderUniverses();
    saveData();
    notify('Universe added!');
  });
});

// --- SEARCH ---
searchInput.oninput = () => searchAll(searchInput.value.toLowerCase());
function searchAll(query){
  if(!selectedLanguageId) return;
  const lang = data.find(l=>l.id===selectedLanguageId);
  universesContainer.innerHTML='';
  lang.universes.forEach(u=>{
    const matchUniverse = u.title.toLowerCase().includes(query) || u.description.toLowerCase().includes(query);
    const matchingWorks = u.works.filter(w=> 
      w.title.toLowerCase().includes(query) || w.description.toLowerCase().includes(query) ||
      w.characters.some(c=> c.name.toLowerCase().includes(query) || c.description.toLowerCase().includes(query))
    );
    if(matchUniverse || matchingWorks.length) renderUniverse(u, matchingWorks);
  });
}

// --- RENDER LANGUAGES ---
function renderLanguages(){
  languageBar.innerHTML='';
  data.forEach(lang=>{
    const btn = document.createElement('button');
    btn.textContent = lang.name;
    btn.className = lang.id===selectedLanguageId ? 'active' : '';
    btn.onclick = ()=>{ selectedLanguageId=lang.id; renderLanguages(); renderUniverses(); };

    const icons = document.createElement('span');
    icons.style.marginLeft='0.3rem'; icons.style.display='inline-flex'; icons.style.gap='0.2rem';

    const edit = document.createElement('i'); edit.className='fa-solid fa-pen'; edit.title='Edit Language';
    edit.onclick = e=>{ e.stopPropagation(); openModal('Edit Language', lang.name, val=>{ lang.name=val; renderLanguages(); saveData(); notify('Language updated!'); }); };

    const del = document.createElement('i'); del.className='fa-solid fa-trash'; del.title='Delete Language';
    del.onclick = e=>{ e.stopPropagation(); if(confirm(`Delete "${lang.name}"?`)){ data=data.filter(l=>l.id!==lang.id); if(selectedLanguageId===lang.id) selectedLanguageId=null; renderLanguages(); renderUniverses(); saveData(); notify('Language deleted!'); } };

    icons.append(edit, del);
    btn.appendChild(icons);
    languageBar.appendChild(btn);
  });
}

// --- RENDER UNIVERSES ---
function renderUniverses(){
  universesContainer.innerHTML='';
  if(!selectedLanguageId) return;
  const lang = data.find(l=>l.id===selectedLanguageId);
  lang.universes.forEach(u=> renderUniverse(u, u.works));
}

// --- RENDER SINGLE UNIVERSE ---
function renderUniverse(u, worksToShow){
  const card = document.createElement('div'); card.className='card';
  const header = document.createElement('div'); header.className='card-header';
  header.innerHTML = `<span>${u.title}</span>`;

  const icons = document.createElement('div'); icons.style.display='inline-flex'; icons.style.gap='0.3rem';
  const editTitle = document.createElement('i'); editTitle.className='fa-solid fa-pen'; editTitle.title='Edit Title';
  editTitle.onclick = e=>{ e.stopPropagation(); openModal('Edit Universe Title', u.title, val=>{ u.title=val; renderUniverses(); saveData(); notify('Universe updated!'); }); };

  const editDesc = document.createElement('i'); editDesc.className='fa-solid fa-align-left'; editDesc.title='Edit Description';
  editDesc.onclick = e=>{ e.stopPropagation(); openModal('Edit Universe Description', u.description, val=>{ u.description=val; renderUniverses(); saveData(); notify('Description updated!'); }); };

  const addWork = document.createElement('i'); addWork.className='fa-solid fa-plus'; addWork.title='Add Work';
  addWork.onclick = e=>{ e.stopPropagation(); openModal('Add Work','', val=>{ const w={id:Date.now(), title:val, description:'', media:[], characters:[]}; u.works.push(w); renderUniverses(); saveData(); notify('Work added!'); }); };

  const del = document.createElement('i'); del.className='fa-solid fa-trash'; del.title='Delete Universe';
  del.onclick = e=>{ e.stopPropagation(); if(confirm('Delete this universe?')){ const lang=data.find(l=>l.id===selectedLanguageId); lang.universes=lang.universes.filter(uni=>uni.id!==u.id); renderUniverses(); saveData(); notify('Universe deleted!'); } };

  icons.append(editTitle, editDesc, addWork, del);
  header.appendChild(icons);
  card.appendChild(header);

  const content = document.createElement('div'); content.className='card-content show';
  const descP = document.createElement('p'); descP.textContent = u.description; content.appendChild(descP);

  worksToShow.forEach(w => renderWork(content, u, w));

  card.appendChild(content);
  header.onclick = e => { if(e.target.tagName!=='I') content.classList.toggle('show'); };
  universesContainer.appendChild(card);
}

// --- RENDER WORK ---
function renderWork(parent, universe, w){
  const card = document.createElement('div'); card.className='card'; card.style.marginLeft='1rem';
  const header = document.createElement('div'); header.className='card-header'; header.innerHTML=`<span>${w.title}</span>`;
  const icons = document.createElement('div'); icons.style.display='inline-flex'; icons.style.gap='0.2rem';

  const editTitle = document.createElement('i'); editTitle.className='fa-solid fa-pen'; editTitle.title='Edit Title';
  editTitle.onclick = e=>{ e.stopPropagation(); openModal('Edit Work Title', w.title, val=>{ w.title=val; renderUniverses(); saveData(); notify('Work updated!'); }); };

  const editDesc = document.createElement('i'); editDesc.className='fa-solid fa-align-left'; editDesc.title='Edit Description';
  editDesc.onclick = e=>{ e.stopPropagation(); openModal('Edit Work Description', w.description, val=>{ w.description=val; renderUniverses(); saveData(); notify('Description updated!'); }); };

  const addChar = document.createElement('i'); addChar.className='fa-solid fa-user-plus'; addChar.title='Add Character';
  addChar.onclick = e=>{ e.stopPropagation(); openModal('Add Character','', val=>{ const c={id:Date.now(), name:val, description:'', media:[]}; w.characters.push(c); renderUniverses(); saveData(); notify('Character added!'); }); };

  const del = document.createElement('i'); del.className='fa-solid fa-trash'; del.title='Delete Work';
  del.onclick = e=>{ universe.works=universe.works.filter(wo=>wo.id!==w.id); renderUniverses(); saveData(); notify('Work deleted!'); };

  icons.append(editTitle, editDesc, addChar, del);
  header.appendChild(icons);
  card.appendChild(header);

  const content = document.createElement('div'); content.className='card-content show';
  const descP = document.createElement('p'); descP.textContent = w.description; content.appendChild(descP);

  // CHARACTERS
  w.characters.forEach(c=>{
    const cDiv = document.createElement('div'); cDiv.className='card'; cDiv.style.marginLeft='1rem';
    const cHeader = document.createElement('div'); cHeader.className='card-header'; cHeader.innerHTML=`<span>${c.name}</span>`;
    const cIcons = document.createElement('div'); cIcons.style.display='inline-flex'; cIcons.style.gap='0.2rem';

    const editDescC = document.createElement('i'); editDescC.className='fa-solid fa-align-left'; editDescC.title='Edit Description';
    editDescC.onclick = ()=> openModal('Edit Character Description', c.description, val=>{ c.description=val; renderUniverses(); saveData(); notify('Character updated!'); });

    const delC = document.createElement('i'); delC.className='fa-solid fa-trash'; delC.title='Delete Character';
    delC.onclick = ()=>{ w.characters=w.characters.filter(ch=>ch.id!==c.id); renderUniverses(); saveData(); notify('Character deleted!'); };

    cIcons.append(editDescC, delC);
    cHeader.appendChild(cIcons);
    cDiv.appendChild(cHeader);

    const contentC = document.createElement('div'); contentC.className='card-content show';
    const descCP = document.createElement('p'); descCP.textContent = c.description; contentC.appendChild(descCP);
    cDiv.appendChild(contentC);

    cHeader.onclick = e=>{ if(e.target.tagName!=='I') contentC.classList.toggle('show'); };
    content.appendChild(cDiv);
  });

  card.appendChild(content);
  header.onclick = e=>{ if(e.target.tagName!=='I') content.classList.toggle('show'); };
  parent.appendChild(card);
}

// --- INITIAL RENDER ---
renderLanguages();
renderUniverses();
