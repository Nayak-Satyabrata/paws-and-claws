const ALL_PETS = [
  { id:1, name:"Bruno", type:"dog", age:"young", emoji:"🐶", breed:"Golden Retriever", ageLabel:"2 yrs", location:"Panvel, Navi Mumbai", source:"shelter", desc:"Playful and gentle, great with kids. Loves morning walks and learning new tricks.", tags:["Vaccinated","Kid-friendly","House-trained"] },
  { id:2, name:"Luna", type:"cat", age:"adult", emoji:"🐱", breed:"Persian Mix", ageLabel:"4 yrs", location:"Thane", source:"owner", desc:"Calm and affectionate. Loves sitting by the window and quiet evenings indoors.", tags:["Vaccinated","Indoor","Neutered"] },
  { id:3, name:"Rocky", type:"dog", age:"adult", emoji:"🐕", breed:"Indie / Stray-rescued", ageLabel:"3 yrs", location:"Vashi, Navi Mumbai", source:"shelter", desc:"Street-rescued and fully rehabilitated. Loyal, alert, and surprisingly cuddly.", tags:["Vaccinated","Neutered","Good with dogs"] },
  { id:4, name:"Mochi", type:"cat", age:"young", emoji:"😸", breed:"Tabby", ageLabel:"8 months", location:"Belapur", source:"owner", desc:"Tiny ball of energy. Loves to play, chase string, and nap in sunbeams.", tags:["Vaccinated","Playful","Spayed"] },
  { id:5, name:"Max", type:"dog", age:"senior", emoji:"🦮", breed:"Labrador Mix", ageLabel:"8 yrs", location:"Kharghar", source:"shelter", desc:"Gentle senior who deserves a warm home to retire in. Very well-behaved.", tags:["Vaccinated","Senior","Calm"] },
  { id:6, name:"Coco", type:"other", age:"young", emoji:"🐰", breed:"Rabbit", ageLabel:"1 yr", location:"Nerul", source:"owner", desc:"Friendly lop-eared rabbit, litter-trained. Perfect for apartment living.", tags:["Healthy","Litter-trained","Friendly"] },
  { id:7, name:"Simba", type:"cat", age:"young", emoji:"🐈", breed:"Maine Coon Mix", ageLabel:"1.5 yrs", location:"Pune", source:"shelter", desc:"Fluffy, friendly, and absolutely majestic. Gets along with other cats.", tags:["Vaccinated","Good with cats","Neutered"] },
  { id:8, name:"Buddy", type:"dog", age:"young", emoji:"🐩", breed:"Beagle", ageLabel:"1 yr", location:"Dadar, Mumbai", source:"owner", desc:"High energy and loves the outdoors. Perfect for an active family.", tags:["Vaccinated","Energetic","Leash-trained"] },
  { id:9, name:"Nala", type:"cat", age:"adult", emoji:"🐾", breed:"Siamese Mix", ageLabel:"5 yrs", location:"Bandra, Mumbai", source:"shelter", desc:"Talkative and social — she will always let you know how she feels!", tags:["Vaccinated","Spayed","Social"] },
];

let visibleCount = 6;
let currentPets = [...ALL_PETS];

function renderPets(pets) {
  const grid = document.getElementById('petGrid');
  if (!grid) return;
  grid.innerHTML = '';
  const toShow = pets.slice(0, visibleCount);
  toShow.forEach((pet, i) => {
    const card = document.createElement('div');
    card.className = 'pet-card';
    card.style.animationDelay = `${i * 0.07}s`;
    const badgeClass = pet.source === 'shelter' ? 'badge-shelter' : 'badge-owner';
    const badgeLabel = pet.source === 'shelter' ? 'Shelter' : 'Owner';
    card.innerHTML = `
      <div class="pet-card-img ${pet.type}">
        <span>${pet.emoji}</span>
        <span class="pet-badge ${badgeClass}">${badgeLabel}</span>
      </div>
      <div class="pet-card-body">
        <h3>${pet.name}</h3>
        <div class="pet-meta">${pet.breed} · ${pet.ageLabel} · ${pet.location}</div>
        <p class="pet-desc">${pet.desc}</p>
        <div class="pet-tags">${pet.tags.map(t => `<span class="pet-tag">${t}</span>`).join('')}</div>
        <button class="adopt-btn" onclick="showAdoptModal('${pet.name}')">Adopt ${pet.name}</button>
      </div>
    `;
    grid.appendChild(card);
  });

  const loadBtn = document.querySelector('.load-more');
  if (loadBtn) {
    loadBtn.style.display = visibleCount >= pets.length ? 'none' : 'inline-block';
  }
}

function filterPets() {
  const type = document.getElementById('filter-type').value;
  const age  = document.getElementById('filter-age').value;
  visibleCount = 6;
  currentPets = ALL_PETS.filter(p => {
    return (!type || p.type === type) && (!age || p.age === age);
  });
  renderPets(currentPets);
}

function loadMore() {
  visibleCount += 3;
  renderPets(currentPets);
}

function showAdoptModal(name) {
  alert(`Thanks for your interest in adopting ${name}! 🐾\n\nIn the full app, this would open a contact form to connect you with the shelter or owner. Check back soon!`);
}

document.addEventListener('DOMContentLoaded', () => {
  renderPets(currentPets);
});
