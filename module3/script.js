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
});

// --- SAVE DATA ---
function saveData() {
  localStorage.setItem('multiverse', JSON.stringify(data));
}

// --- ADD LANGUAGE ---
document.getElementById('add-language').addEventListener('click', () => {
  const name = prompt('Language name:');
  if (!name) return;
  const lang = { id: Date.now(), name, universes: [] };
  data.push(lang);
  selectedLanguageId = lang.id;
  renderLanguages();
  renderUniverses();
  saveData();
});

// --- ADD UNIVERSE ---
document.getElementById('add-universe').addEventListener('click', () => {
  if (!selectedLanguageId) return alert('Select a language first');
  const universeTitle = prompt('Universe title:');
  if (!universeTitle) return;
  const universe = { id: Date.now(), title: universeTitle, description: '', media: [], works: [] };
  const lang = data.find(l => l.id === selectedLanguageId);
  lang.universes.push(universe);
  renderUniverses();
  saveData();
});

// --- SEARCH ---
searchInput.oninput = () => searchAll(searchInput.value.toLowerCase());

function searchAll(query) {
  if (!selectedLanguageId) return;
  const lang = data.find(l => l.id === selectedLanguageId);
  universesContainer.innerHTML = '';
  lang.universes.forEach(u => {
    const matchUniverse = u.title.toLowerCase().includes(query) || u.description.toLowerCase().includes(query);
    const matchingWorks = u.works.filter(w =>
      w.title.toLowerCase().includes(query) || w.description.toLowerCase().includes(query) ||
      w.characters.some(c => c.name.toLowerCase().includes(query) || c.description.toLowerCase().includes(query))
    );
    if (matchUniverse || matchingWorks.length) renderUniverse(u, matchingWorks);
  });
}

// --- RENDER LANGUAGES WITH EDIT & DELETE ---
function renderLanguages() {
  languageBar.innerHTML = '';
  data.forEach(lang => {
    const btn = document.createElement('button');
    btn.textContent = lang.name;
    btn.className = lang.id === selectedLanguageId ? 'active' : '';

    btn.onclick = () => {
      selectedLanguageId = lang.id;
      renderLanguages();
      renderUniverses();
    };

    const iconsDiv = document.createElement('span');
    iconsDiv.style.marginLeft = '0.3rem';
    iconsDiv.style.display = 'inline-flex';
    iconsDiv.style.gap = '0.2rem';

    const editIcon = document.createElement('i');
    editIcon.className = 'fa-solid fa-pen';
    editIcon.title = 'Edit Language';
    editIcon.style.cursor = 'pointer';
    editIcon.onclick = e => {
      e.stopPropagation();
      const newName = prompt('Language name:', lang.name);
      if (newName && newName.trim() !== '') {
        lang.name = newName.trim();
        renderLanguages();
        saveData();
      }
    };

    const deleteIcon = document.createElement('i');
    deleteIcon.className = 'fa-solid fa-trash';
    deleteIcon.title = 'Delete Language';
    deleteIcon.style.cursor = 'pointer';
    deleteIcon.onclick = e => {
      e.stopPropagation();
      if (confirm(`Are you sure you want to delete "${lang.name}"?`)) {
        data = data.filter(l => l.id !== lang.id);
        if (selectedLanguageId === lang.id) selectedLanguageId = null;
        renderLanguages();
        renderUniverses();
        saveData();
      }
    };

    iconsDiv.append(editIcon, deleteIcon);
    btn.appendChild(iconsDiv);
    languageBar.appendChild(btn);
  });
}

// --- RENDER UNIVERSES ---
function renderUniverses() {
  universesContainer.innerHTML = '';
  if (!selectedLanguageId) return;
  const lang = data.find(l => l.id === selectedLanguageId);
  lang.universes.forEach(u => renderUniverse(u, u.works));
}

// --- RENDER SINGLE UNIVERSE ---
function renderUniverse(u, worksToShow) {
  const card = document.createElement('div');
  card.className = 'card';

  const header = document.createElement('div');
  header.className = 'card-header';
  header.innerHTML = `<span>${u.title}</span>`;

  const iconsDiv = document.createElement('div');
  iconsDiv.style.display = 'inline-flex';
  iconsDiv.style.gap = '0.3rem';

  const editTitle = document.createElement('i');
  editTitle.className = 'fa-solid fa-pen';
  editTitle.title = 'Edit Title';
  editTitle.onclick = e => { e.stopPropagation(); const t = prompt('Universe title:', u.title); if(t) u.title=t; renderUniverses(); saveData(); };

  const editDesc = document.createElement('i');
  editDesc.className = 'fa-solid fa-align-left';
  editDesc.title = 'Edit Description';
  editDesc.onclick = e => { e.stopPropagation(); const d = prompt('Description:', u.description); if(d!==null) u.description=d; renderUniverses(); saveData(); };

  const addMedia = document.createElement('i');
  addMedia.className = 'fa-solid fa-image';
  addMedia.title = 'Add Media';
  addMedia.style.cursor = 'pointer';
  addMedia.onclick = e => {
    e.stopPropagation();
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    input.onchange = ev => {
      Array.from(input.files).forEach(file => {
        const reader = new FileReader();
        reader.onload = event => {
          u.media.push({ name:file.name, url:event.target.result });
          renderUniverses();
          saveData();
        };
        reader.readAsDataURL(file);
      });
      input.value = '';
    };
    input.click();
  };

  const addWork = document.createElement('i');
  addWork.className='fa-solid fa-plus';
  addWork.title='Add Work';
  addWork.onclick = e => { e.stopPropagation(); const wt = prompt('Work title:'); if(!wt) return; const w = { id:Date.now(), title:wt, description:'', media:[], characters:[] }; u.works.push(w); renderUniverses(); saveData(); };

  const deleteUni = document.createElement('i');
  deleteUni.className='fa-solid fa-trash';
  deleteUni.title='Delete Universe';
  deleteUni.onclick = e => { e.stopPropagation(); const lang=data.find(l=>l.id===selectedLanguageId); lang.universes=lang.universes.filter(uni=>uni.id!==u.id); renderUniverses(); saveData(); };

  iconsDiv.append(editTitle, editDesc, addMedia, addWork, deleteUni);
  header.appendChild(iconsDiv);
  card.appendChild(header);

  const content = document.createElement('div');
  content.className='card-content show';

  // Description
  const descP = document.createElement('p'); descP.textContent = u.description; content.appendChild(descP);

  // Media display
  const mediaDiv = document.createElement('div');
  mediaDiv.className = 'media-preview';
  u.media.forEach(file => {
    if(file.name.match(/\.(jpeg|jpg|png|gif)$/)) {
      const img = document.createElement('img');
      img.src = file.url;
      mediaDiv.appendChild(img);
    } else {
      const a = document.createElement('a');
      a.href = file.url;
      a.textContent = file.name;
      a.target = '_blank';
      mediaDiv.appendChild(a);
    }
  });
  content.appendChild(mediaDiv);

  // Render Works
  worksToShow.forEach(w => renderWork(content, u, w));

  card.appendChild(content);
  header.onclick = e => { if(e.target.tagName!=='I') content.classList.toggle('show'); };
  universesContainer.appendChild(card);
}

// --- RENDER WORK ---
function renderWork(parent, universe, w){
  const card = document.createElement('div'); 
  card.className='card'; card.style.marginLeft='1rem';

  const header = document.createElement('div'); header.className='card-header'; header.innerHTML=`<span>${w.title}</span>`;
  const iconsDiv = document.createElement('div'); iconsDiv.style.display='inline-flex'; iconsDiv.style.gap='0.2rem';

  const editTitle = document.createElement('i'); editTitle.className='fa-solid fa-pen'; editTitle.title='Edit Title';
  editTitle.onclick = e => { e.stopPropagation(); const t=prompt('Work title:',w.title); if(t) w.title=t; renderUniverses(); saveData(); };

  const editDesc = document.createElement('i'); editDesc.className='fa-solid fa-align-left'; editDesc.title='Edit Description';
  editDesc.onclick = e => { e.stopPropagation(); const d=prompt('Description:',w.description); if(d!==null) w.description=d; renderUniverses(); saveData(); };

  const addChar = document.createElement('i'); addChar.className='fa-solid fa-user-plus'; addChar.title='Add Character';
  addChar.onclick = e => { e.stopPropagation(); const cn=prompt('Character name:'); if(!cn) return; const char={id:Date.now(),name:cn,description:'',media:[]}; w.characters.push(char); renderUniverses(); saveData(); };

  const addMedia = document.createElement('i'); addMedia.className='fa-solid fa-image'; addMedia.title='Add Media';
  addMedia.style.cursor = 'pointer';
  addMedia.onclick = e => {
    e.stopPropagation();
    const input = document.createElement('input');
    input.type='file'; input.multiple = true;
    input.onchange = ev => { Array.from(input.files).forEach(file => { const reader=new FileReader(); reader.onload=event => { w.media.push({name:file.name,url:event.target.result}); renderUniverses(); saveData(); }; reader.readAsDataURL(file); }); input.value=''; };
    input.click();
  };

  const deleteWork = document.createElement('i'); deleteWork.className='fa-solid fa-trash'; deleteWork.title='Delete Work';
  deleteWork.onclick = e => { universe.works = universe.works.filter(wo => wo.id!==w.id); renderUniverses(); saveData(); };

  iconsDiv.append(editTitle, editDesc, addMedia, addChar, deleteWork);
  header.appendChild(iconsDiv);
  card.appendChild(header);

  const content = document.createElement('div'); content.className='card-content show';
  const descP = document.createElement('p'); descP.textContent=w.description; content.appendChild(descP);

  const mediaDiv = document.createElement('div'); mediaDiv.className='media-preview';
  w.media.forEach(file => {
    if(file.name.match(/\.(jpeg|jpg|png|gif)$/)){ const img=document.createElement('img'); img.src=file.url; mediaDiv.appendChild(img); }
    else{ const a=document.createElement('a'); a.href=file.url; a.textContent=file.name; a.target='_blank'; mediaDiv.appendChild(a); }
  });
  content.appendChild(mediaDiv);

  // Characters
  w.characters.forEach(c=>{
    const cDiv=document.createElement('div'); cDiv.className='card'; cDiv.style.marginLeft='1rem';
    const cHeader=document.createElement('div'); cHeader.className='card-header'; cHeader.innerHTML=`<span>${c.name}</span>`;
    const cIcons=document.createElement('div'); cIcons.style.display='inline-flex'; cIcons.style.gap='0.2rem';

    const editDescC = document.createElement('i'); editDescC.className='fa-solid fa-align-left'; editDescC.title='Edit Description';
    editDescC.onclick = ()=>{ const d=prompt('Description:',c.description); if(d!==null) c.description=d; renderUniverses(); saveData(); };

    const addMediaC = document.createElement('i'); addMediaC.className='fa-solid fa-image'; addMediaC.title='Add Media';
    addMediaC.onclick = ()=>{ const input=document.createElement('input'); input.type='file'; input.multiple=true; input.onchange=e=>{ Array.from(input.files).forEach(file=>{ const reader=new FileReader(); reader.onload=ev=>{ c.media.push({name:file.name,url:ev.target.result}); renderUniverses(); saveData(); }; reader.readAsDataURL(file); }); input.value=''; }; input.click(); };

    const deleteChar = document.createElement('i'); deleteChar.className='fa-solid fa-trash'; deleteChar.title='Delete Character';
    deleteChar.onclick = ()=>{ w.characters=w.characters.filter(ch=>ch.id!==c.id); renderUniverses(); saveData(); };

    cIcons.append(editDescC, addMediaC, deleteChar);
    cHeader.appendChild(cIcons);
    cDiv.appendChild(cHeader);

    const contentC=document.createElement('div'); contentC.className='card-content show';
    const descCP=document.createElement('p'); descCP.textContent=c.description; contentC.appendChild(descCP);

    if(c.media.length>0){
      const mediaDivC=document.createElement('div'); mediaDivC.className='media-preview';
      c.media.forEach(file=>{
        if(file.name.match(/\.(jpeg|jpg|png|gif)$/)){ const img=document.createElement('img'); img.src=file.url; mediaDivC.appendChild(img); }
        else{ const a=document.createElement('a'); a.href=file.url; a.textContent=file.name; a.target='_blank'; mediaDivC.appendChild(a); }
      });
      contentC.appendChild(mediaDivC);
    }

    cDiv.appendChild(contentC);

    // Toggle character content
    cHeader.onclick = e => { if(e.target.tagName !== 'I') contentC.classList.toggle('show'); };
    content.appendChild(cDiv);
  });

  card.appendChild(content);
  header.onclick=e=>{ if(e.target.tagName!=='I') content.classList.toggle('show'); };
  parent.appendChild(card);
}

// --- INITIAL RENDER ---
renderLanguages();
renderUniverses();

