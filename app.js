const rooms = [
['Grand Deluxe','deluxe','Keng xona · King bed · 42 m²','1 250 000','https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=85','ENG KO‘P TANLANADI'],
['Classic Standard','standard','Shinam xona · Queen bed · 28 m²','780 000','https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=85','QULAY TANLOV'],
['Executive Suite','suite','Alohida mehmonxona · 65 m²','2 100 000','https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=85','PREMIUM'],
['Superior Double','standard','Ikki kishilik · 32 m²','920 000','https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=85','YANGI'],
['Deluxe Twin','deluxe','Ikki alohida karavot · 40 m²','1 180 000','https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=900&q=85','OILA UCHUN'],
['Royal Suite','suite','Hashamatli apartament · 85 m²','3 400 000','https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=85','SIGNATURE'],
['Economy Single','standard','Yakka mehmon · 22 m²','590 000','https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85','IXCHAM'],
['Premium Deluxe','deluxe','Panoramali ko‘rinish · 48 m²','1 450 000','https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=85','PANORAMA'],
['Family Residence','suite','Oilaviy xona · 75 m²','2 650 000','https://images.unsplash.com/photo-1564078516393-cf04bd966897?auto=format&fit=crop&w=900&q=85','OILA UCHUN'],
['Business Room','standard','Ish stoli · 30 m²','850 000','https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=900&q=85','BIZNES'],
['Luxe Corner','deluxe','Burchak xona · 46 m²','1 390 000','https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=900&q=85','MAXSUS'],
['Presidential Suite','suite','Ikki xona · 110 m²','4 900 000','https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=85','ULTRA LUXE']
];
const grid=document.getElementById('roomGrid');
function renderRooms(filter='all'){grid.innerHTML=rooms.filter(r=>filter==='all'||r[1]===filter).map((r,i)=>`<article class="room-card"><div class="room-image"><img loading="lazy" src="${r[4]}" alt="${r[0]}"><span class="room-tag">${r[5]}</span></div><div class="room-info"><h3>${r[0]}</h3><div class="room-meta"><span>♧ ${r[2].split('·')[0]}</span><span>⌂ ${r[2].split('·').slice(-1)[0]}</span></div><div class="room-foot"><div class="price">${r[3]} <small>so‘m / tun</small></div><a class="room-book" href="#booking" data-room="${r[0]}">Band qilish ↗</a></div></div></article>`).join('')}
renderRooms();
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelector('.filter.active').classList.remove('active');b.classList.add('active');renderRooms(b.dataset.filter)}));
const modal=document.getElementById('bookingModal');
function openModal(room){modal.classList.add('open');modal.setAttribute('aria-hidden','false');if(room)document.getElementById('roomChoice').value=room;}
document.addEventListener('click',e=>{const a=e.target.closest('[data-room]');if(a){e.preventDefault();openModal(a.dataset.room)}});
document.getElementById('closeModal').onclick=()=>{modal.classList.remove('open');modal.setAttribute('aria-hidden','true')};
modal.addEventListener('click',e=>{if(e.target===modal)document.getElementById('closeModal').click()});
document.querySelector('.menu-toggle').onclick=()=>document.getElementById('nav').classList.toggle('open');
document.querySelectorAll('#nav a').forEach(a=>a.onclick=()=>document.getElementById('nav').classList.remove('open'));
const today=new Date().toISOString().split('T')[0];document.getElementById('checkin').min=today;document.getElementById('checkout').min=today;
document.getElementById('checkin').addEventListener('change',e=>{document.getElementById('checkout').min=e.target.value;if(document.getElementById('checkout').value<=e.target.value)document.getElementById('checkout').value=''});
function showToast(t){const el=document.getElementById('toast');el.textContent=t;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),3200)}
document.getElementById('bookingForm').addEventListener('submit',e=>{e.preventDefault();const ci=document.getElementById('checkin').value,co=document.getElementById('checkout').value;if(!ci||!co||co<=ci){showToast('Ketish sanasi kelish sanasidan keyin bo‘lishi kerak.');return}openModal();document.getElementById('guestNote').value=`Kelish: ${ci}; Ketish: ${co}; Mehmonlar: ${document.getElementById('guests').value}`});
document.getElementById('fullBooking').addEventListener('submit',e=>{e.preventDefault();const item={id:'LX'+Date.now().toString().slice(-7),name:document.getElementById('guestName').value,phone:document.getElementById('guestPhone').value,room:document.getElementById('roomChoice').value,note:document.getElementById('guestNote').value,created:new Date().toLocaleString('uz-UZ'),status:'Yangi so‘rov'};const all=JSON.parse(localStorage.getItem('luxstayBookings')||'[]');all.push(item);localStorage.setItem('luxstayBookings',JSON.stringify(all));document.getElementById('bookingSuccess').hidden=false;document.getElementById('bookingSuccess').innerHTML=`✓ So‘rovingiz saqlandi!<br>So‘rov raqami: <b>${item.id}</b><br>Telefon raqamingiz orqali siz bilan bog‘lanish uchun ma’lumotlar saqlandi.`;e.target.reset();showToast('Bron so‘rovi muvaffaqiyatli saqlandi.')});
document.getElementById('contactForm').addEventListener('submit',e=>{e.preventDefault();const m={name:contactName.value,phone:contactPhone.value,message:contactMessage.value,created:new Date().toLocaleString('uz-UZ')};const all=JSON.parse(localStorage.getItem('luxstayMessages')||'[]');all.push(m);localStorage.setItem('luxstayMessages',JSON.stringify(all));document.getElementById('contactHint').textContent='✓ Xabaringiz ushbu qurilmada saqlandi. Rahmat!';e.target.reset()});
