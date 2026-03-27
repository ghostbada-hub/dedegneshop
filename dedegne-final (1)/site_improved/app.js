// ===== DONNÉES PARTAGÉES =====
const galleryItems = [
  {id:1, img:'Royal_African_Wedding_Gown___Gold___Black_African_Couture_Dress.jpg', title:'Robe de Mariée Royale', desc:'Or et Noir - Couture Africaine'},
  {id:2, img:'Royal_African_Wedding_Gown___Gold___Black_African_Couture_Dress__1_.jpg', title:'Collection Royale', desc:'Design Exclusif'},
  {id:3, img:'Stunning_Shweshwe_Design.jpg', title:'Design Shweshwe', desc:'Motifs Traditionnels'},
  {id:4, img:'téléchargement.jpg', title:'Ensemble Couple Rose', desc:'Harmonie Parfaite'},
  {id:5, img:'téléchargement__1_.jpg', title:'Ensemble Bleu Royal', desc:'Élégance Moderne'},
  {id:6, img:'téléchargement__2_.jpg', title:'Tenue Casual Chic', desc:'Confort et Style'},
  {id:7, img:'téléchargement__3_.jpg', title:'Ensemble 3 Pièces', desc:'Sophistication'},
  {id:8, img:'téléchargement__4_.jpg', title:'Robe Glamour', desc:'Rouge Passion'},
  {id:9, img:'téléchargement__5_.jpg', title:'Couple Élégant', desc:'Tenue Coordonnée'},
  {id:10, img:'__.jpg', title:'Tissus Traditionnels', desc:'Kente Premium'},
  {id:11, img:'Asante_kente_for_wedding.jpg', title:'Kente Asante Mariage', desc:'Tissu Kente Traditionnel'},
  {id:12, img:'elegant_African_party_dress__1_.jpg', title:'Robe de Soirée Élégante', desc:'Haute Couture Africaine'},
  {id:13, img:'Latest_Kente_cloth_for_wedding.jpg', title:'Kente Mariage 2026', desc:'Dernières Tendances'},
  {id:14, img:'Latest_Kente_cloth_for_wedding__1_.jpg', title:'Collection Kente Nuptiale', desc:'Tissus Premium'},
  {id:15, video:'Pinterest.mp4', title:'Défilé Couture', desc:'Collection 2026'},
  {id:16, video:'Épinglé_sur_AAAAAAAA.mp4', title:'Making Of', desc:'Processus de Création'}
];

const defaultProducts = [
  {id:1, name:'Robe de Mariée Royale', category:'robe', desc:'Robe de mariée en or et noir avec broderies complexes', price:450000, stock:2, img:'Royal_African_Wedding_Gown___Gold___Black_African_Couture_Dress.jpg'},
  {id:2, name:'Collection Royale Or & Noir', category:'robe', desc:'Design exclusif couture africaine haut de gamme', price:450000, stock:2, img:'Royal_African_Wedding_Gown___Gold___Black_African_Couture_Dress__1_.jpg'},
  {id:3, name:'Design Shweshwe Élégant', category:'robe', desc:'Robe bleue et blanche avec motifs géométriques et traîne', price:220000, stock:3, img:'Stunning_Shweshwe_Design.jpg'},
  {id:4, name:'Ensemble Couple Rose', category:'ensemble', desc:'Tenue coordonnée Yoruba rose pour mariages traditionnels', price:185000, stock:4, img:'téléchargement.jpg'},
  {id:5, name:'Ensemble Bleu Royal', category:'ensemble', desc:'Ensemble complet avec motifs géométriques', price:180000, stock:5, img:'téléchargement__1_.jpg'},
  {id:6, name:'Tenue Casual Chic', category:'ensemble', desc:'Pantalon et tunique assortis imprimé ankara', price:95000, stock:8, img:'téléchargement__2_.jpg'},
  {id:7, name:'Ensemble 3 Pièces Vert', category:'ensemble', desc:'Kimono, pantalon et top coordonnés bogolan vert', price:125000, stock:4, img:'téléchargement__3_.jpg'},
  {id:8, name:'Robe Glamour Rouge', category:'robe', desc:'Robe de soirée avec sequins et broderies', price:210000, stock:3, img:'téléchargement__4_.jpg'},
  {id:9, name:'Couple Élégant Vert Émeraude', category:'ensemble', desc:'Tenue coordonnée pour couple - Vert émeraude luxe', price:320000, stock:3, img:'téléchargement__5_.jpg'},
  {id:10, name:'Tissus Kente Premium', category:'pagne', desc:'Rouleau de 6 yards - Qualité supérieure multicolore', price:45000, stock:15, img:'__.jpg'},
  {id:11, name:'Kente Asante Mariage', category:'pagne', desc:'Tissu kente traditionnel Asante - Orange et multicolore', price:55000, stock:10, img:'Asante_kente_for_wedding.jpg'},
  {id:12, name:'Robe de Soirée Africaine', category:'robe', desc:'Robe de soirée haute couture africaine - Collection exclusive', price:175000, stock:5, img:'elegant_African_party_dress__1_.jpg'},
  {id:13, name:'Kente Mariage 2026', category:'pagne', desc:'Dernières tendances - Tissu kente pour mariage', price:50000, stock:12, img:'Latest_Kente_cloth_for_wedding.jpg'},
  {id:14, name:'Collection Kente Nuptiale', category:'pagne', desc:'Tissus kente premium pour cérémonies nuptiales', price:50000, stock:12, img:'Latest_Kente_cloth_for_wedding__1_.jpg'}
];

// Toujours forcer les produits par défaut (avec les nouvelles photos)
localStorage.setItem('products', JSON.stringify(defaultProducts));
let productsData = defaultProducts;

let servicesData = JSON.parse(localStorage.getItem('services')) || [
  {id:1, name:'Couture Sur Mesure', desc:'Création de vêtements uniques adaptés à vos mensurations et vos goûts', icon:'✂️'},
  {id:2, name:'Design Personnalisé', desc:'Conception de motifs et designs exclusifs pour vos événements spéciaux', icon:'🎨'},
  {id:3, name:'Retouches & Ajustements', desc:'Service de retouches professionnelles pour un ajustement parfait', icon:'📏'},
  {id:4, name:'Conseil en Style', desc:'Accompagnement personnalisé pour choisir les tissus, couleurs et coupes', icon:'💎'},
  {id:5, name:'Tenues de Mariage', desc:'Création complète de tenues de mariage traditionnelles et modernes', icon:'💍'},
  {id:6, name:'Livraison', desc:'Service de livraison dans tout Lomé et environs', icon:'🚚'}
];

let portfolioData = JSON.parse(localStorage.getItem('portfolio')) || [
  {id:1, title:'Mariage Royal', desc:'Collection complète pour un mariage traditionnel togolais', img:'Royal_African_Wedding_Gown___Gold___Black_African_Couture_Dress.jpg'},
  {id:2, title:'Défilé 2025', desc:'Présentation de notre nouvelle collection lors du défilé annuel', img:'téléchargement__1_.jpg'},
  {id:3, title:'Tenues de Cérémonie', desc:'Ensemble coordonnés pour cérémonies familiales', img:'téléchargement__4_.jpg'}
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let orders = JSON.parse(localStorage.getItem('orders')) || [];
let messages = JSON.parse(localStorage.getItem('messages')) || [];

// ===== STORAGE =====
function saveProductsToStorage(){localStorage.setItem('products', JSON.stringify(productsData));}
function saveServicesToStorage(){localStorage.setItem('services', JSON.stringify(servicesData));}
function savePortfolioToStorage(){localStorage.setItem('portfolio', JSON.stringify(portfolioData));}
function saveCartToStorage(){localStorage.setItem('cart', JSON.stringify(cart));}

// ===== PANIER =====
function addToCart(productId){
  const product = productsData.find(p=>p.id===productId);
  if(!product) return;
  const existing = cart.find(i=>i.id===productId);
  if(existing){existing.qty++;}else{cart.push({...product,qty:1});}
  saveCartToStorage();
  updateCartCount();
  showNotif('Produit ajouté au panier !');
}

function updateCartCount(){
  const count = cart.reduce((s,i)=>s+i.qty,0);
  document.querySelectorAll('.cart-count').forEach(el=>el.textContent=count);
}

function openCart(){
  displayCart();
  document.getElementById('cartModal').classList.add('active');
}
function closeCart(){document.getElementById('cartModal').classList.remove('active');}

function displayCart(){
  const container = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  if(cart.length===0){
    container.innerHTML='<p style="text-align:center;color:var(--gray);">Votre panier est vide</p>';
    totalEl.textContent='Total: 0 CFA';
    return;
  }
  container.innerHTML=cart.map((item,i)=>`
    <div class="cart-item">
      <img src="${item.img}" class="cart-item-img" alt="${item.name}">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${item.price.toLocaleString()} CFA</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="updateQty(${i},-1)">-</button>
          <span style="padding:0 1rem;color:var(--cream);">${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${i},1)">+</button>
          <button class="qty-btn" onclick="removeFromCart(${i})" style="margin-left:1rem;background:var(--accent-pink);">×</button>
        </div>
      </div>
    </div>
  `).join('');
  const total=cart.reduce((s,i)=>s+(i.price*i.qty),0);
  totalEl.textContent=`Total: ${total.toLocaleString()} CFA`;
}

function updateQty(i,d){
  cart[i].qty+=d;
  if(cart[i].qty<=0) cart.splice(i,1);
  saveCartToStorage();updateCartCount();displayCart();
}
function removeFromCart(i){
  cart.splice(i,1);saveCartToStorage();updateCartCount();displayCart();
  showNotif('Produit retiré du panier');
}

function checkout(){
  if(cart.length===0){showNotif('Votre panier est vide');return;}
  // Afficher le formulaire de commande
  openCheckoutForm();
}

function openCheckoutForm(){
  // Créer un modal de commande si pas encore présent
  let modal = document.getElementById('checkoutModal');
  if(!modal){
    modal = document.createElement('div');
    modal.id = 'checkoutModal';
    modal.style.cssText = 'position:fixed;inset:0;z-index:3000;background:rgba(0,0,0,0.95);display:flex;align-items:center;justify-content:center;padding:1rem;';
    modal.innerHTML = `
      <div style="background:#111;border:1px solid rgba(201,168,76,0.4);padding:2rem;max-width:420px;width:100%;max-height:90vh;overflow-y:auto;border-radius:2px;">
        <h3 style="color:var(--gold);font-family:'Cinzel',serif;text-align:center;margin-bottom:1.5rem;letter-spacing:0.2em;">FINALISER LA COMMANDE</h3>
        <div style="margin-bottom:1rem;">
          <label style="color:var(--cream);font-size:0.82rem;letter-spacing:0.1em;display:block;margin-bottom:0.4rem;">👤 NOM COMPLET *</label>
          <input id="co-name" type="text" placeholder="Votre nom et prénom" style="width:100%;background:#1a1a1a;border:1px solid rgba(201,168,76,0.3);color:var(--cream);padding:0.7rem;font-size:0.9rem;box-sizing:border-box;">
        </div>
        <div style="margin-bottom:1rem;">
          <label style="color:var(--cream);font-size:0.82rem;letter-spacing:0.1em;display:block;margin-bottom:0.4rem;">📞 TÉLÉPHONE *</label>
          <input id="co-phone" type="tel" placeholder="Ex: 93264411" style="width:100%;background:#1a1a1a;border:1px solid rgba(201,168,76,0.3);color:var(--cream);padding:0.7rem;font-size:0.9rem;box-sizing:border-box;">
        </div>
        <div style="margin-bottom:1rem;">
          <label style="color:var(--cream);font-size:0.82rem;letter-spacing:0.1em;display:block;margin-bottom:0.4rem;">📍 QUARTIER / ADRESSE DE LIVRAISON</label>
          <input id="co-address" type="text" placeholder="Ex: Bè, Adakpamé, Tokoin..." style="width:100%;background:#1a1a1a;border:1px solid rgba(201,168,76,0.3);color:var(--cream);padding:0.7rem;font-size:0.9rem;box-sizing:border-box;">
        </div>
        <div style="margin-bottom:1.5rem;">
          <label style="color:var(--cream);font-size:0.82rem;letter-spacing:0.1em;display:block;margin-bottom:0.4rem;">💬 MESSAGE / PRÉCISIONS</label>
          <textarea id="co-note" rows="3" placeholder="Taille, couleur préférée, date souhaitée..." style="width:100%;background:#1a1a1a;border:1px solid rgba(201,168,76,0.3);color:var(--cream);padding:0.7rem;font-size:0.9rem;resize:vertical;box-sizing:border-box;"></textarea>
        </div>
        <button onclick="submitCheckout()" style="width:100%;background:var(--gold);color:var(--black);border:none;padding:1rem;font-size:0.9rem;letter-spacing:0.2em;text-transform:uppercase;font-weight:700;cursor:pointer;margin-bottom:0.8rem;">📲 ENVOYER VIA WHATSAPP</button>
        <button onclick="document.getElementById('checkoutModal').style.display='none'" style="width:100%;background:transparent;color:var(--gray);border:1px solid rgba(201,168,76,0.2);padding:0.7rem;font-size:0.82rem;cursor:pointer;">Annuler</button>
      </div>`;
    document.body.appendChild(modal);
  } else {
    modal.style.display = 'flex';
  }
}

function submitCheckout(){
  const name = document.getElementById('co-name').value.trim();
  const phone = document.getElementById('co-phone').value.trim();
  const address = document.getElementById('co-address').value.trim();
  const note = document.getElementById('co-note').value.trim();
  if(!name){showNotif('⚠️ Veuillez entrer votre nom');return;}
  if(!phone){showNotif('⚠️ Veuillez entrer votre téléphone');return;}
  const total = cart.reduce((s,i)=>s+(i.price*i.qty),0);
  const orderId = 'CMD'+Date.now().toString().slice(-6);
  const itemsList = cart.map(i=>`  • ${i.name}${i.size?' (Taille: '+i.size+')':''} x${i.qty} — ${(i.price*i.qty).toLocaleString()} CFA`).join('\n');
  orders.push({id:orderId,customer:name,phone,items:[...cart],total,date:new Date().toLocaleDateString('fr-FR')});
  localStorage.setItem('orders',JSON.stringify(orders));
  const msg = `🌟 *Bonjour DéDégné !*\n\n━━━━━━━━━━━━━━━━━━\n🛒 *COMMANDE N° ${orderId}*\n━━━━━━━━━━━━━━━━━━\n\n👤 *Nom :* ${name}\n📞 *Tél :* ${phone}${address?'\n📍 *Adresse :* '+address:''}\n\n📦 *Articles commandés :*\n${itemsList}\n\n━━━━━━━━━━━━━━━━━━\n💰 *TOTAL : ${total.toLocaleString()} CFA*\n━━━━━━━━━━━━━━━━━━${note?'\n\n💬 *Note :* '+note:''}\n\nMerci de confirmer ma commande. 🙏`;
  cart=[];saveCartToStorage();updateCartCount();closeCart();
  document.getElementById('checkoutModal').style.display='none';
  window.open(`https://wa.me/93264411?text=${encodeURIComponent(msg)}`,'_blank');
  showNotif('✅ Commande envoyée via WhatsApp !');
}

// ===== ADMIN =====
function adminLogin(){
  const pwd=prompt('Mot de passe administrateur :');
  if(pwd==='GHOSTBADA'){window.location.href='admin.html';}
  else if(pwd!==null){alert('Mot de passe incorrect.');}
}

// ===== NOTIFICATION =====
function showNotif(msg){
  const el=document.getElementById('notification');
  el.textContent=msg;el.classList.add('show');
  setTimeout(()=>el.classList.remove('show'),3000);
}

// ===== NAV SCROLL =====
window.addEventListener('scroll',()=>{
  const nav=document.getElementById('navbar');
  if(window.scrollY>50) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

function toggleMobileMenu(){
  document.getElementById('navLinks').classList.toggle('mobile-active');
}

// ===== INIT PANIER =====
document.addEventListener('DOMContentLoaded',()=>{
  updateCartCount();
});

/* ── Mobile nav (global — works on all pages) ── */
(function() {
  var navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', function() {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
  }
  window.toggleMobileMenu = function() {
    var btn     = document.getElementById('menuBtn');
    var links   = document.getElementById('navLinks');
    var overlay = document.getElementById('navOverlay');
    if (!btn || !links) return;
    var open = !links.classList.contains('mobile-active');
    if (btn) btn.classList.toggle('open', open);
    links.classList.toggle('mobile-active', open);
    if (overlay) overlay.classList.toggle('active', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  window.closeMobileMenu = function() {
    var btn     = document.getElementById('menuBtn');
    var links   = document.getElementById('navLinks');
    var overlay = document.getElementById('navOverlay');
    if (btn) btn.classList.remove('open');
    if (links) links.classList.remove('mobile-active');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
  };
  document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.nav-links a').forEach(function(link) {
      link.addEventListener('click', closeMobileMenu);
    });
  });
})();
